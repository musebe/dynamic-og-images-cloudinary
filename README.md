# Edge OG Studio

An interactive Vite + React + shadcn/ui demo for the article:

> Generate Dynamic Open Graph Images at the Edge — CldOgImage, Next.js Metadata API, and Cloudinary Text Overlays

The home route is the working studio, not a landing page. It demonstrates:

- Cloudinary-hosted source assets and uploads
- 1200 × 630 OG transformations with smart crop and text layers
- automatic format and quality (`f_auto` / `q_auto`)
- accessible alt-text drafting and upload context
- a copy-ready Next.js Metadata API and `CldOgImage` recipe
- official Cloudinary Agent Skills and remote MCP configuration

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

The preview works without credentials against Cloudinary's public `demo` cloud. To upload to your own product environment, set:

```dotenv
VITE_CLOUDINARY_CLOUD_NAME=your_actual_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=edge_og_unsigned
```

Restart Vite after changing `.env`.

## Create the upload preset

1. Open **Cloudinary Console → Settings → Upload → Upload presets**.
2. Select **Add upload preset**.
3. Set **Signing mode** to **Unsigned**.
4. Name it `edge_og_unsigned` (or update `.env` to match).
5. Optional but recommended:
   - set the asset folder to `edge-og-studio`;
   - allow images only;
   - add maximum file-size/dimension limits;
   - add the `edge-og-studio` tag;
   - use an incoming transformation to cap oversized originals.
6. Save, then restart `npm run dev`.

Unsigned presets are intentionally the simple demo path. For an authenticated production editor, switch to a signed upload endpoint and keep `CLOUDINARY_API_SECRET` server-only.

## Cloudinary MCP

The project contains [.vscode/mcp.json](.vscode/mcp.json) for Asset Management, Environment Config, Structured Metadata, and Analysis. The remote servers use OAuth by default. In VS Code:

1. Open the MCP server list.
2. Start a Cloudinary server.
3. Complete the browser OAuth flow.
4. Select the Cloudinary product environment.

The Analysis server still uses `/sse`; the other included servers use the recommended `/mcp` endpoint.

## Guides

- [Alt-text and add-on workflow](docs/ALT_TEXT_WORKFLOW.md)
- [Next.js production recipe](docs/NEXTJS_PRODUCTION_RECIPE.md)
- [Cloudinary MCP setup](docs/CLOUDINARY_MCP.md)

## Notes about Vite and next-cloudinary

`next-cloudinary` is installed because it is the package used by the article and production Next.js recipe. It is not imported into the Vite runtime: Next-specific components depend on Next.js. The live editor uses the official `@cloudinary/react` and `@cloudinary/url-gen` packages, while the displayed production recipe uses `getCldOgImageUrl`/`CldOgImage`.
