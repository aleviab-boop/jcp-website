/**
 * Quick test script to verify the MCP gRPC client works correctly.
 * Run: node test-mcp.mjs
 */

import http from "http";

function encodeVarint(val) {
  const bytes = [];
  do {
    bytes.push((val & 0x7f) | (val > 0x7f ? 0x80 : 0));
    val >>>= 7;
  } while (val > 0);
  return Buffer.from(bytes);
}

function encodeString(fieldNum, str) {
  const strBuf = Buffer.from(str, "utf8");
  const tag = (fieldNum << 3) | 2;
  return Buffer.concat([encodeVarint(tag), encodeVarint(strBuf.length), strBuf]);
}

function encodeNested(fieldNum, body) {
  const tag = (fieldNum << 3) | 2;
  return Buffer.concat([encodeVarint(tag), encodeVarint(body.length), body]);
}

function encodeStructValue(val) {
  if (val === null || val === undefined) {
    return Buffer.concat([encodeVarint((1 << 3) | 0), encodeVarint(0)]);
  }
  if (typeof val === "boolean") {
    return Buffer.concat([encodeVarint((4 << 3) | 0), encodeVarint(val ? 1 : 0)]);
  }
  if (typeof val === "number") {
    const tag = (2 << 3) | 1;
    const buf = Buffer.alloc(8);
    buf.writeDoubleBE(val, 0);
    return Buffer.concat([encodeVarint(tag), buf]);
  }
  if (typeof val === "string") {
    return encodeString(3, val);
  }
  if (Array.isArray(val)) {
    const items = val.map((v) => encodeNested(1, encodeStructValue(v)));
    return encodeNested(6, Buffer.concat(items));
  }
  if (typeof val === "object") {
    return encodeNested(5, encodeStruct(val));
  }
  return encodeString(3, String(val));
}

function encodeStruct(obj) {
  const entries = Object.entries(obj).map(([k, v]) => {
    const keyBuf = encodeString(1, k);
    const valBuf = encodeNested(2, encodeStructValue(v));
    return encodeNested(1, Buffer.concat([keyBuf, valBuf]));
  });
  return Buffer.concat(entries);
}

function makeGrpcFrame(body) {
  const buf = Buffer.alloc(5 + body.length);
  buf[0] = 0;
  buf.writeUInt32BE(body.length, 1);
  body.copy(buf, 5);
  return buf;
}

function decodeResponse(data) {
  if (data.length < 5) return "";
  const msgLen = data.readUInt32BE(1);
  const msg = data.slice(5, 5 + msgLen);
  let offset = 0;
  while (offset < msg.length) {
    const tagByte = msg[offset++];
    const fieldNum = tagByte >> 3;
    const wireType = tagByte & 0x07;
    if (wireType === 2) {
      let len = 0, shift = 0;
      while (offset < msg.length) {
        const b = msg[offset++];
        len |= (b & 0x7f) << shift;
        shift += 7;
        if (!(b & 0x80)) break;
      }
      const value = msg.slice(offset, offset + len).toString("utf8");
      offset += len;
      if (fieldNum === 1) return value;
    } else break;
  }
  return msg.toString("utf8");
}

async function callMcpTool(serverName, toolName, args) {
  return new Promise((resolve, reject) => {
    const structBody = encodeStruct(args);
    const body = Buffer.concat([
      encodeString(1, serverName),
      encodeString(2, toolName),
      encodeNested(3, structBody),
    ]);
    const frame = makeGrpcFrame(body);

    const req = http.request({
      hostname: "127.0.0.1", port: 8350,
      path: "/mcp.v1.MCPService/CallTool", method: "POST",
      headers: { "Content-Type": "application/grpc", TE: "trailers", "Content-Length": frame.length }
    }, (res) => {
      const chunks = [];
      res.on("data", (d) => chunks.push(d));
      res.on("end", () => {
        const grpcStatus = res.trailers?.["grpc-status"];
        const grpcMessage = res.trailers?.["grpc-message"];
        if (grpcStatus && grpcStatus !== "0") {
          reject(new Error(`gRPC error (${grpcStatus}): ${grpcMessage}`));
          return;
        }
        resolve(decodeResponse(Buffer.concat(chunks)));
      });
    });
    req.on("error", reject);
    req.write(frame);
    req.end();
  });
}

console.log("Testing MCP gRPC client...\n");

// Test 1: Read channel
console.log("Test 1: Reading #for-jcpnewsletter channel...");
const channelResult = await callMcpTool("slack", "slack_read_channel", {
  channel_id: "C0AMP1K4W3T",
  limit: 5,
});
console.log("Channel result preview:", channelResult.slice(0, 400));
console.log("\n---\n");

// Count CSV messages
const csvMessages = (channelResult.match(/Files:.*\.csv/gi) || []).length;
console.log(`Found ${csvMessages} messages with CSV files`);

// Test 2: Search for files
console.log("\nTest 2: Searching for CSV files...");
const searchResult = await callMcpTool("slack", "slack_search_public_and_private", {
  query: "in:for-jcpnewsletter type:spreadsheets",
  content_types: "files",
  limit: 5,
  sort: "timestamp",
  sort_dir: "desc",
});
console.log("Search result preview:", searchResult.slice(0, 600));

console.log("\n✅ MCP gRPC client is working correctly!");
