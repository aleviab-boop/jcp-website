/**
 * mcpClient.ts
 *
 * Lightweight gRPC client for the local manus-mcp-cli RPC server (localhost:8350).
 * Allows server-side code to call any MCP tool (e.g. Slack) without needing
 * a bot token — the manus-mcp-cli daemon already holds the OAuth session.
 *
 * Protocol reverse-engineered from the manus-mcp-cli binary:
 *   Service: mcp.v1.MCPService
 *   RPC:     CallTool(CallToolRequest) → CallToolResponse
 *
 * CallToolRequest proto (inferred):
 *   string server_name = 1;
 *   string tool_name   = 2;
 *   google.protobuf.Struct arguments = 3;
 *
 * CallToolResponse proto (inferred):
 *   string result = 1;  (JSON string)
 */

import http from "http";

// ─── Protobuf helpers ──────────────────────────────────────────────────────────

function encodeVarint(val: number): Buffer {
  const bytes: number[] = [];
  do {
    bytes.push((val & 0x7f) | (val > 0x7f ? 0x80 : 0));
    val >>>= 7;
  } while (val > 0);
  return Buffer.from(bytes);
}

function encodeString(fieldNum: number, str: string): Buffer {
  const strBuf = Buffer.from(str, "utf8");
  const tag = (fieldNum << 3) | 2;
  return Buffer.concat([encodeVarint(tag), encodeVarint(strBuf.length), strBuf]);
}

function encodeNested(fieldNum: number, body: Buffer): Buffer {
  const tag = (fieldNum << 3) | 2;
  return Buffer.concat([encodeVarint(tag), encodeVarint(body.length), body]);
}

/**
 * Encode a plain JS object as google.protobuf.Struct.
 * Struct.fields is a map<string, Value>.
 * Value.string_value = field 3 (we only need strings for Slack tool args).
 * Value.number_value = field 2 (double).
 * Value.bool_value   = field 4 (bool).
 * Value.null_value   = field 1 (NullValue enum = 0).
 */
function encodeStructValue(val: unknown): Buffer {
  if (val === null || val === undefined) {
    // null_value = field 1, varint 0
    return Buffer.concat([encodeVarint((1 << 3) | 0), encodeVarint(0)]);
  }
  if (typeof val === "boolean") {
    return Buffer.concat([encodeVarint((4 << 3) | 0), encodeVarint(val ? 1 : 0)]);
  }
  if (typeof val === "number") {
    // number_value = field 2, wire type 1 (64-bit fixed)
    const tag = (2 << 3) | 1;
    const buf = Buffer.alloc(8);
    buf.writeDoubleBE(val, 0);
    return Buffer.concat([encodeVarint(tag), buf]);
  }
  if (typeof val === "string") {
    return encodeString(3, val);
  }
  if (Array.isArray(val)) {
    // list_value = field 6, nested ListValue
    const items = val.map((v) => encodeNested(1, encodeStructValue(v)));
    return encodeNested(6, Buffer.concat(items));
  }
  if (typeof val === "object") {
    // struct_value = field 5, nested Struct
    return encodeNested(5, encodeStruct(val as Record<string, unknown>));
  }
  return encodeString(3, String(val));
}

function encodeStruct(obj: Record<string, unknown>): Buffer {
  const entries = Object.entries(obj).map(([k, v]) => {
    const keyBuf = encodeString(1, k);
    const valBuf = encodeNested(2, encodeStructValue(v));
    return encodeNested(1, Buffer.concat([keyBuf, valBuf]));
  });
  return Buffer.concat(entries);
}

function makeGrpcFrame(body: Buffer): Buffer {
  const buf = Buffer.alloc(5 + body.length);
  buf[0] = 0; // no compression
  buf.writeUInt32BE(body.length, 1);
  body.copy(buf, 5);
  return buf;
}

// ─── Response decoder ──────────────────────────────────────────────────────────

function readVarint(buf: Buffer, offset: number): [number, number] {
  let val = 0;
  let shift = 0;
  while (offset < buf.length) {
    const b = buf[offset++];
    val |= (b & 0x7f) << shift;
    shift += 7;
    if (!(b & 0x80)) break;
  }
  return [val, offset];
}

function decodeResponse(data: Buffer): string {
  if (data.length < 5) return "";
  const msgLen = data.readUInt32BE(1);
  const msg = data.slice(5, 5 + msgLen);

  /**
   * CallToolResponse proto layout (reverse-engineered):
   *   field 1 (varint)  = content type / status (value = 1)
   *   field 2 (string)  = JSON result string  ← this is what we want
   *
   * The JSON result is a stringified object, e.g.:
   *   {"messages": "..."} or {"results": "..."}
   * We unwrap the inner string value.
   */
  let offset = 0;
  let resultJson = "";

  while (offset < msg.length) {
    let tag: number;
    [tag, offset] = readVarint(msg, offset);
    const fieldNum = tag >> 3;
    const wireType = tag & 0x07;

    if (wireType === 0) {
      // varint — skip
      let _val: number;
      [_val, offset] = readVarint(msg, offset);
    } else if (wireType === 2) {
      // length-delimited
      let len: number;
      [len, offset] = readVarint(msg, offset);
      const value = msg.slice(offset, offset + len).toString("utf8");
      offset += len;
      if (fieldNum === 2) {
        resultJson = value;
        break;
      }
    } else if (wireType === 1) {
      offset += 8; // 64-bit
    } else if (wireType === 5) {
      offset += 4; // 32-bit
    } else {
      break; // unknown
    }
  }

  if (!resultJson) return msg.toString("utf8");

  // The result is a JSON object with a single key ("messages", "results", etc.)
  // whose value is the actual text content. Unwrap it.
  try {
    const parsed = JSON.parse(resultJson) as Record<string, string>;
    // Return the first string value found
    for (const v of Object.values(parsed)) {
      if (typeof v === "string") return v;
    }
    return resultJson;
  } catch {
    return resultJson;
  }
}

// ─── Main caller ──────────────────────────────────────────────────────────────

const MCP_RPC_HOST = "127.0.0.1";
const MCP_RPC_PORT = 8350;

export async function callMcpTool(
  serverName: string,
  toolName: string,
  args: Record<string, unknown>
): Promise<string> {
  return new Promise((resolve, reject) => {
    const structBody = encodeStruct(args);
    const body = Buffer.concat([
      encodeString(1, serverName),
      encodeString(2, toolName),
      encodeNested(3, structBody),
    ]);
    const frame = makeGrpcFrame(body);

    const req = http.request(
      {
        hostname: MCP_RPC_HOST,
        port: MCP_RPC_PORT,
        path: "/mcp.v1.MCPService/CallTool",
        method: "POST",
        headers: {
          "Content-Type": "application/grpc",
          TE: "trailers",
          "Content-Length": frame.length,
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (d: Buffer) => chunks.push(d));
        res.on("end", () => {
          const grpcStatus = res.trailers?.["grpc-status"];
          const grpcMessage = res.trailers?.["grpc-message"];

          if (grpcStatus && grpcStatus !== "0") {
            reject(new Error(`MCP gRPC error (${grpcStatus}): ${grpcMessage}`));
            return;
          }

          const data = Buffer.concat(chunks);
          resolve(decodeResponse(data));
        });
      }
    );

    req.on("error", reject);
    req.setTimeout(30000, () => {
      req.destroy(new Error("MCP gRPC request timed out"));
    });
    req.write(frame);
    req.end();
  });
}

/**
 * Call a Slack MCP tool and return the parsed result.
 */
export async function callSlackTool(
  toolName: string,
  args: Record<string, unknown>
): Promise<string> {
  return callMcpTool("slack", toolName, args);
}
