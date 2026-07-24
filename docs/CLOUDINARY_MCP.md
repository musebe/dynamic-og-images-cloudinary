# Cloudinary MCP setup

Official remote endpoints used by this repository:

```json
{
  "cloudinary-asset-mgmt": {
    "url": "https://asset-management.mcp.cloudinary.com/mcp"
  },
  "cloudinary-env-config": {
    "url": "https://environment-config.mcp.cloudinary.com/mcp"
  },
  "cloudinary-smd": {
    "url": "https://structured-metadata.mcp.cloudinary.com/mcp"
  },
  "cloudinary-analysis": {
    "url": "https://analysis.mcp.cloudinary.com/sse"
  }
}
```

The repository’s VS Code-shaped configuration is in `.vscode/mcp.json`.

## Recommended authentication

Use the remote OAuth flow:

1. start the server from your MCP-compatible editor;
2. open the login prompt;
3. sign into Cloudinary;
4. select the product environment;
5. approve the tools you intend to use.

OAuth avoids placing an API secret in project files. The Asset Management, Environment Config, and Structured Metadata servers can also use API-key headers. Analysis requires OAuth.

## How each server supports this demo

- **Asset Management:** upload/search the hero library, manage tags/folders, create derived assets.
- **Environment Config:** create the `edge_og_unsigned` preset or a named transformation.
- **Structured Metadata:** create and update a reviewed `accessibility_alt` field.
- **Analysis:** generate tags/analysis that seed the alt-text draft.

## Suggested agent prompts after login

```text
Create an unsigned image upload preset named edge_og_unsigned. Store assets in
edge-og-studio, allow common web image types, cap uploads at 12 MB, and do not
allow overwrite.
```

```text
Create a structured metadata text field named accessibility_alt for reviewed,
human-approved image descriptions.
```

```text
List the newest images tagged edge-og-studio and return public_id, dimensions,
format, context.alt, and accessibility_alt.
```

Keep destructive actions such as delete/rename explicit and review their target public IDs first.
