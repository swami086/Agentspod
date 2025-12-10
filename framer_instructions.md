# How to Configure Framer MCP

The Framer MCP server requires a secure, live connection to your Framer project. This is established via a plugin running inside Framer.

1.  **Open your project in Framer.**
2.  **Install the "MCP" plugin** from the Framer Marketplace (search for "MCP" or "Unframer").
3.  **Run the plugin.** It will generate a unique URL (e.g., `https://mcp.unframer.co/sse?id=...`).
4.  **Copy this URL.**
5.  **Update your `mcp_config.json`:**
    *   Open `/Users/swami/.gemini/antigravity/mcp_config.json`.
    *   Find the `framer-mcp` section.
    *   Replace the `PLACEHOLDER_...` string with your copied URL.
    *   Save the file.
6.  **Restart Antigravity/Gemini** (or ask me to check if it's working).
