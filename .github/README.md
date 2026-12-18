# ByteDeskAI · MCP Kit

<img align="right" width="200" alt="Pilot at ByteDesk HQ" src="./pilot.png">

Build command-line tools and Model Context Protocol servers around the same operations.

[Explore this tool](https://bytedesk.ai/open-source/mcp-kit) · [ByteDeskAI open source](https://bytedesk.ai/open-source)

## Client example

Support staff use a terminal to look up order status. An assistant needs access to that same lookup.

Pilot defines one read-only operation and checks the terminal and assistant responses against the same sample order.

<br clear="right">

## Work with this fork

```sh
git clone https://github.com/ByteDeskAI/mcp-kit.git
cd mcp-kit
```

See the [technical guide](../README.md) for prerequisites and usage. This fork keeps the upstream package names and protocol identifiers for compatibility. Published packages and hosted services referenced in the technical guide belong to their respective maintainers.

## Source and license

ByteDeskAI edition of [Helms-AI/mcp-kit](https://github.com/Helms-AI/mcp-kit), based on [563c117ab](https://github.com/Helms-AI/mcp-kit/tree/563c117ab66f08bdbfb719b24aed25d357999996). The original [MIT license](../LICENSE) and copyright notices are preserved.

ByteDeskAI added the project presentation, character artwork and client example. ByteDeskAI branding identifies this fork.
