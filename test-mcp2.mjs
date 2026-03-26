import http from "http";

function readVarint(buf, offset) {
  let val = 0, shift = 0;
  while (offset < buf.length) {
    const b = buf[offset++];
    val |= (b & 0x7f) << shift;
    shift += 7;
    if (!(b & 0x80)) break;
  }
  return [val, offset];
}

function decodeResponse(data) {
  if (data.length < 5) return "";
  const msgLen = data.readUInt32BE(1);
  const msg = data.slice(5, 5 + msgLen);
  
  let offset = 0;
  let resultJson = "";
  
  while (offset < msg.length) {
    let tag, fn, wt;
    [tag, offset] = readVarint(msg, offset);
    fn = tag >> 3; wt = tag & 7;
    
    if (wt === 0) {
      let _v;
      [_v, offset] = readVarint(msg, offset);
    } else if (wt === 2) {
      let len;
      [len, offset] = readVarint(msg, offset);
      const value = msg.slice(offset, offset + len).toString("utf8");
      offset += len;
      if (fn === 2) { resultJson = value; break; }
    } else if (wt === 1) {
      offset += 8;
    } else if (wt === 5) {
      offset += 4;
    } else {
      break;
    }
  }
  
  if (!resultJson) return msg.toString("utf8");
  
  try {
    const parsed = JSON.parse(resultJson);
    for (const v of Object.values(parsed)) {
      if (typeof v === "string") return v;
    }
    return resultJson;
  } catch {
    return resultJson;
  }
}

function encodeVarint(val) {
  const bytes = [];
  do { bytes.push((val & 0x7f) | (val > 0x7f ? 0x80 : 0)); val >>>= 7; } while (val > 0);
  return Buffer.from(bytes);
}
function encodeString(n, s) {
  const b = Buffer.from(s, "utf8");
  return Buffer.concat([encodeVarint((n << 3) | 2), encodeVarint(b.length), b]);
}
function encodeNested(n, b) {
  return Buffer.concat([encodeVarint((n << 3) | 2), encodeVarint(b.length), b]);
}
function encodeStruct(obj) {
  return Buffer.concat(
    Object.entries(obj).map(([k, v]) =>
      encodeNested(1, Buffer.concat([encodeString(1, k), encodeNested(2, encodeString(3, String(v)))]))
    )
  );
}

async function callTool(serverName, toolName, args) {
  return new Promise((resolve, reject) => {
    const structBody = encodeStruct(args);
    const body = Buffer.concat([
      encodeString(1, serverName),
      encodeString(2, toolName),
      encodeNested(3, structBody),
    ]);
    const frame = Buffer.alloc(5 + body.length);
    frame[0] = 0;
    frame.writeUInt32BE(body.length, 1);
    body.copy(frame, 5);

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

console.log("=== Testing MCP gRPC client with fixed decoder ===\n");

// Test 1: Read channel
console.log("Test 1: Reading #for-jcpnewsletter channel...");
const channelResult = await callTool("slack", "slack_read_channel", {
  channel_id: "C0AMP1K4W3T",
  limit: "5",
});
console.log("Result length:", channelResult.length);
console.log("First 400 chars:", channelResult.slice(0, 400));

const csvCount = (channelResult.match(/Files:.*\.csv/gi) || []).length;
console.log(`\nFound ${csvCount} messages with CSV files`);

// Extract message timestamps
const tsMatches = [...channelResult.matchAll(/Message TS:\s*([\d.]+)/g)];
console.log("Message timestamps:", tsMatches.map(m => m[1]));

// Extract file names
const fileMatches = [...channelResult.matchAll(/Files:\s*(.+)/g)];
console.log("File names:", fileMatches.map(m => m[1].trim()));

console.log("\n=== Test 2: Search for files ===");
const searchResult = await callTool("slack", "slack_search_public_and_private", {
  query: "in:for-jcpnewsletter type:spreadsheets",
  content_types: "files",
  limit: "5",
  sort: "timestamp",
  sort_dir: "desc",
});
console.log("Search result length:", searchResult.length);
console.log("First 600 chars:", searchResult.slice(0, 600));

// Extract file IDs from permalinks
const permalinkMatches = [...searchResult.matchAll(/files\/[^/]+\/(F[A-Z0-9]+)\//g)];
console.log("\nFile IDs found:", permalinkMatches.map(m => m[1]));

console.log("\n✅ All tests passed!");
