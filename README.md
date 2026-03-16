# SecureFlow MCP — Model Context Protocol Tools Server

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT%2FApache--2.0-green.svg)](./LICENSE)
[![CI](https://github.com/BarakMozesPro/secureflow-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BarakMozesPro/secureflow-mcp/actions/workflows/ci.yml)

A full-featured implementation of the **Model Context Protocol (MCP)** in TypeScript — enabling AI agents to discover and invoke tools, access resources, and use prompt templates through a type-safe, multi-transport server framework.

---

## Architecture

```mermaid
graph TD
    A[AI Agent] --> B[MCP Client]
    B --> C[Transport Layer]
    C --> D[MCP Server]
    D --> E[Tool Registry]
    E --> F[Security Tools]
    E --> G[Resource Providers]
    E --> H[Prompt Templates]
    C --> I[SSE]
    C --> J[HTTP / Streamable]
    C --> K[stdio]
    C --> L[WebSocket]
```

---

## Features

- **Full MCP protocol implementation** — type-safe message handling with Zod-validated spec types
- **Multi-transport client** — SSE, stdio, Streamable HTTP, and WebSocket transports
- **Server framework** — `McpServer` with declarative tool, resource, and prompt registration
- **OAuth2 authentication** — complete client-side OAuth2 flow with PKCE support
- **Middleware adapters** — Express, Hono, and Node.js HTTP middleware out of the box
- **Session management** — stateful HTTP transport with per-session event streams
- **Comprehensive test suite** — 23K+ LOC covering unit and integration scenarios

---

## Quick Start

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build:all

# Run tests
pnpm test:all
```

---

## Usage Example

```typescript
import { McpServer } from "@secureflow/mcp-server";
import { z } from "zod";

const server = new McpServer({
  name: "secureflow-tools",
  version: "1.0.0",
});

// Register a security scan tool
server.registerTool(
  "port-scan",
  {
    description: "Scan open ports on a target host",
    inputSchema: {
      host: z.string().describe("Target hostname or IP"),
      ports: z.array(z.number()).optional().describe("Port range to scan"),
    },
  },
  async ({ host, ports }) => {
    // Tool implementation here
    return {
      content: [{ type: "text", text: `Scanning ${host}...` }],
    };
  }
);

// Start with stdio transport
const { StdioServerTransport } = await import("@secureflow/mcp-node");
const transport = new StdioServerTransport();
await server.connect(transport);
```

---

## Project Structure

```
secureflow-mcp/
├── packages/
│   ├── core/                  # Protocol types, base classes, auth
│   │   └── src/
│   │       ├── types/         # MCP spec types (spec.types.ts, types.ts)
│   │       ├── shared/        # Protocol, transport, auth, URI templates
│   │       ├── validators/    # Zod/AJV/CFWorker validators
│   │       └── experimental/  # Task management APIs
│   ├── client/                # MCP client with OAuth2 and all transports
│   │   └── src/client/
│   │       ├── client.ts      # Main MCP client
│   │       ├── auth.ts        # OAuth2 authentication
│   │       ├── sse.ts         # SSE transport
│   │       ├── stdio.ts       # stdio transport
│   │       ├── streamableHttp.ts  # Streamable HTTP transport
│   │       └── websocket.ts   # WebSocket transport
│   ├── server/                # MCP server framework
│   │   └── src/server/
│   │       ├── mcp.ts         # McpServer with tool/resource/prompt registration
│   │       ├── server.ts      # Base server class
│   │       └── streamableHttp.ts  # HTTP session management
│   └── middleware/
│       ├── express/           # Express.js middleware adapter
│       ├── hono/              # Hono middleware adapter
│       └── node/              # Node.js HTTP middleware adapter
├── examples/
│   ├── client/                # Client usage examples
│   └── server/                # Server usage examples
└── .github/workflows/ci.yml   # GitHub Actions CI
```

---

## What I Learned

**Model Context Protocol** — building type-safe tool servers for AI agents with multi-transport support. The MCP pattern enables AI systems to safely discover and invoke external tools through a standardized protocol, with proper authentication, session management, and streaming support across multiple transport layers (SSE, HTTP, stdio, WebSocket).

Key concepts:
- Protocol-level request/response/notification handling with `Protocol` base class
- URI template expansion for dynamic resource addressing
- OAuth2 PKCE flow for secure client authentication
- Session-based HTTP transport with resumable event streams
- Middleware adapters for popular Node.js frameworks

---

## Credit

Built upon **MCP TypeScript SDK** by Anthropic (MIT/Apache 2.0 License).

Original repository: [https://github.com/modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk)

The Model Context Protocol is an open standard developed by Anthropic to enable AI systems to securely connect with external data sources and tools.

---

## License

This project is licensed under the MIT License and Apache 2.0 License — see the [LICENSE](./LICENSE) file for details.
