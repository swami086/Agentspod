```json
{
  "mcpServers": {
    "framer-mcp": {
      "type": "sse",
      "alwaysAllow": [
        "getSelectedNodesXml",
        "zoomIntoView",
        "getNodeXml",
        "updateXmlForNode",
        "manageColorStyle",
        "searchFonts",
        "deleteNode",
        "duplicateNode",
        "exportReactComponents",
        "createCodeFile",
        "readCodeFile",
        "updateCodeFile",
        "getComponentInsertUrlAndTypes",
        "getProjectWebsiteUrl",
        "getCMSCollections",
        "deleteCMSItem",
        "upsertCMSItem",
        "getCMSItems",
        "manageTextStyle",
        "getProjectXml"
      ],
      "disabled": false,
      "serverUrl": "https://mcp.unframer.co/sse?id=eb22a4aa67226a6074a024a5d993feb6a4f05ddcf39ee7bd90abe6d0e98b344d&secret=Ht9bSUTCumJVaLySsyPzYhNQieiqBl7A"
    },
    "tavily": {
      "command": "npx",
      "args": [
        "-y",
        "tavily-mcp"
      ],
      "env": {
        "TAVILY_API_KEY": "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"
      },
      "alwaysAllow": [
        "tavily-search",
        "tavily-extract",
        "tavily-crawl",
        "tavily-map"
      ],
      "disabled": false
    },
    "openmemory": {
      "type": "sse",
      "alwaysAllow": [
        "add_memories",
        "search_memory",
        "list_memories",
        "delete_all_memories"
      ],
      "disabled": false,
      "serverUrl": "http://localhost:8765/mcp/cursor/sse/swami"
    },
    "context7": {
      "type": "sse",
      "disabled": true,
      "alwaysAllow": [
        "get-library-docs",
        "resolve-library-id"
      ],
      "serverUrl": "https://context7.liam.sh/sse"
    },
    "sequential-thinking": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-sequential-thinking"
      ],
      "env": {}
    }
  }
}
```