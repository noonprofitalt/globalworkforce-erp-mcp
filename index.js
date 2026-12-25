const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");
const { registerTools } = require("./tools");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

const server = new McpServer({
  name: "globalworkforce-erp",
  version: "1.0.0"
});

registerTools(server, db);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Firebase ERP MCP Server running on stdio");
}
main().catch(console.error);
