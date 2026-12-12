/**
 * @helms-ai/mcp-kit — a TypeScript kit for building MCP servers and MCP Apps views.
 *
 * Subpath exports are the canonical surface:
 *   @helms-ai/mcp-kit/transport  — stateless Streamable HTTP + stdio
 *   @helms-ai/mcp-kit/auth       — TokenSource, TokenStore (app-dir
 *                                   parameterised), OAuth token POST
 *   @helms-ai/mcp-kit/client     — fetchWithPolicy (capped Retry-After,
 *                                   timeout, bearer-mode no-429-retry),
 *                                   rate-limit readers
 *   @helms-ai/mcp-kit/util       — errors, logger, env parsing, TtlCache,
 *                                   audit writer, dotenv
 *
 * Catalog engine, compaction, learning, the primitives factory, the server
 * bootstrap and MCP Apps have their own subpaths (see package.json `exports`).
 */
export const KIT_NAME = "@helms-ai/mcp-kit";
export * from "./util/errors.js";
