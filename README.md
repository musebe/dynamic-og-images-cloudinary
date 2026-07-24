# Generate Dynamic Open Graph Images at the Edge — CldOgImage, Next.js Metadata API, and Cloudinary Text Overlays

This project is an interactive build for composing, uploading, and previewing dynamic Open Graph (OG) images with Cloudinary. The home page opens directly into the editor, where you can choose a Cloudinary asset, add live text overlays, review alt text, and compare the result across Facebook, X, LinkedIn, and Slack.

The runnable demo uses Vite, React, TypeScript, and shadcn/ui. The included production guide maps the same workflow to the Next.js App Router, `generateMetadata`, and `getCldOgImageUrl` from `next-cloudinary`.

## What the build demonstrates

The studio connects the full social-image workflow in one interface:

- **Cloudinary asset delivery**: reads source images by `public_id`
- **Browser uploads**: stores new assets in Cloudinary through an unsigned upload preset
- **Dynamic text overlays**: composes the series, article title, author, and accent color into the delivery URL
- **Smart image treatment**: creates a `1200 × 630` crop with automatic gravity, format, and quality
- **Accessible publishing**: drafts, edits, and persists image alt text
- **Platform previews**: renders the same Cloudinary derivative inside Facebook, X, LinkedIn, and Slack cards
- **Next.js production path**: documents `generateMetadata`, Open Graph metadata, Twitter metadata, and `CldOgImage`
- **Cloudinary agent tooling**: includes remote Model Context Protocol (MCP) server configuration for asset, environment, metadata, and analysis tasks

## How the image pipeline works

Every editor change creates a new Cloudinary transformation URL. Cloudinary generates the derivative when a platform requests that URL and distributes later responses through its global delivery infrastructure.

```mermaid
flowchart LR
  A[Cloudinary source asset] --> B[Smart 1200 × 630 crop]
  B --> C[Title and author overlays]
  C --> D[Automatic format and quality]
  D --> E[Cloudinary delivery URL]
  E --> F[Facebook]
  E --> G[X]
  E --> H[LinkedIn]
  E --> I[Slack]
```

The transformation builder lives in [`src/lib/cloudinary.ts`](src/lib/cloudinary.ts). It applies:

1. `fill` at `1200 × 630` with automatic gravity
2. a darkened background for readable copy
3. separate text layers for the series, title, and author
4. automatic format and quality selection

The source asset stays unchanged. Cloudinary derives each social image from the URL instructions.

## Explore the interface

The home page contains the working studio instead of a marketing landing page.

### Compose the social image

Edit the article title, series, author, title scale, and accent color. The preview updates the Cloudinary URL as you type.

### Select or upload a Cloudinary asset

Choose a seeded Cloudinary image or upload a new image from your device, camera, or URL. Uploaded assets receive the `edge-og-studio` and `blog-hero` tags and are stored in the `edge-og-studio` folder.

### Review the alt text

The editor creates a draft from the selected asset and article title. Review the description before publishing. The upload widget stores the approved text in `context.alt`, and the Next.js recipe publishes it as `openGraph.images[].alt`.

### Compare platform previews

The preview matrix reuses one live Cloudinary derivative across Facebook, X, LinkedIn, and Slack. The cards illustrate common feed treatments. Each platform can apply different crops or metadata rules in production.

## Run the project

You need Node.js and npm installed locally.

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite. The image editor works without credentials by using Cloudinary’s public `demo` cloud. Uploads require your own Cloudinary product environment and an unsigned upload preset.

## Connect your Cloudinary environment

Add these values to `.env`:

```dotenv
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=edge_og_unsigned
```

Restart the Vite server after changing environment variables. Never expose `CLOUDINARY_API_SECRET` through a `VITE_` variable because Vite includes those values in browser code.

### Create the upload preset

Create a restricted unsigned preset for the browser demo:

1. Open **Cloudinary Console → Settings → Upload → Upload presets**
2. Select **Add upload preset**
3. Set **Signing mode** to **Unsigned**
4. Enter `edge_og_unsigned` as the preset name
5. Set the asset folder to `edge-og-studio`
6. Restrict the preset to images and add upload-size limits
7. Save the preset and restart `npm run dev`

Unsigned presets support a browser-only demo without a signing server. Use signed uploads when authenticated users manage production assets. Keep `CLOUDINARY_API_SECRET` in server-only code.

## Generate the Open Graph URL in Next.js

The demo uses Cloudinary’s React and URL generation packages because Vite cannot run Next.js components. The production recipe uses `next-cloudinary` with the Next.js App Router:

```bash
npm install next-cloudinary
```

Use `getCldOgImageUrl` inside `generateMetadata`:

```tsx
import type { Metadata } from 'next'
import { getCldOgImageUrl } from 'next-cloudinary'

export async function generateMetadata(): Promise<Metadata> {
  const imageUrl = getCldOgImageUrl({
    src: 'blog/cover',
    width: 1200,
    height: 630,
    crop: 'fill',
    gravity: 'auto',
  })

  return {
    openGraph: { images: [{ url: imageUrl, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', images: [imageUrl] },
  }
}
```

Add Cloudinary text overlays to that helper using the article title and author from your content source. The complete example is in the [Next.js production recipe](docs/NEXTJS_PRODUCTION_RECIPE.md).

### Choose between `CldOgImage` and `getCldOgImageUrl`

Choose the API that matches your Next.js router:

| Next.js router | Cloudinary API | Where to use it |
| --- | --- | --- |
| App Router | `getCldOgImageUrl` | Inside `generateMetadata` |
| Pages Router | `CldOgImage` | In the page component, outside `<Head>` |

`CldOgImage` does not support the App Router. The App Router’s Metadata API needs the URL returned by `getCldOgImageUrl`.

## Record accessible alt text

The build treats alt text as publishing data instead of placeholder copy:

1. Describe the meaningful subject or action
2. Include visual context that affects the article
3. Avoid repeating every word already visible in the card
4. Review generated tags for errors and sensitive inferences
5. Store the approved description in Cloudinary context or structured metadata
6. Publish the description through `openGraph.images[].alt`

Cloudinary analysis add-ons can generate tags that seed an alt-text draft. Enable an add-on from **Cloudinary Console → Add-ons**, then review its pricing, quota, and confidence settings. Treat generated tags as source material and require human review.

Follow the complete [alt-text and add-on workflow](docs/ALT_TEXT_WORKFLOW.md) before enabling automated categorization.

## Use the Cloudinary MCP servers

The repository includes [`.vscode/mcp.json`](.vscode/mcp.json) with Cloudinary’s remote MCP servers:

| Server | Use in this build |
| --- | --- |
| Asset Management | Search, upload, tag, and inspect source images |
| Environment Config | Create upload presets and named transformations |
| Structured Metadata | Store approved accessibility descriptions |
| Analysis | Generate tags and analysis for alt-text drafts |

Start a server from an MCP-compatible editor and complete Cloudinary’s OAuth flow. OAuth keeps API secrets out of repository files. See the [Cloudinary MCP setup](docs/CLOUDINARY_MCP.md) for endpoints, authentication, and example prompts.

## Project structure

The main files are organized by responsibility:

```text
src/
├── components/
│   ├── cloudinary/       # Delivery image and upload widget
│   ├── ui/               # shadcn/ui components
│   ├── OgPreview.tsx     # Main 1200 × 630 result
│   └── SocialPreviews.tsx
├── lib/
│   └── cloudinary.ts     # Transformation URL builder
├── pages/
│   ├── StudioPage.tsx    # Interactive editor
│   └── AboutPage.tsx     # Build and workflow notes
└── types/
    └── cloudinary.ts
```

Supporting guides live in `docs/`, and the Cloudinary MCP configuration lives in `.vscode/mcp.json`.

## Technology used

- Vite
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- `@cloudinary/react`
- `@cloudinary/url-gen`
- `next-cloudinary` for the documented Next.js production path
- Lucide icons

## Deploy to Netlify

The repository includes [`netlify.toml`](netlify.toml) with the production build command, `dist` publish directory, Node.js version, and single-page application fallback.

Connect the repository to Netlify and deploy the `main` branch. Netlify reads the build configuration from the repository, so you do not need to duplicate those values in the dashboard.

Add these variables under **Project configuration → Environment variables**:

```dotenv
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=edge_og_unsigned
```

Make both variables available to Builds. Do not add `CLOUDINARY_API_SECRET` because this client-side Vite application does not use it.

Trigger a new deploy after changing either variable. Test `/`, `/about`, a direct refresh on `/about`, and one Cloudinary upload after the deployment finishes.

## Validate the build

Run both checks before committing:

```bash
npm run lint
npm run build
```

The production build is written to `dist/`.

## Further reading

- [Cloudinary Next.js SDK documentation](https://next.cloudinary.dev/)
- [Cloudinary transformations documentation](https://cloudinary.com/documentation/image_transformations)
- [Cloudinary MCP servers and skills](https://cloudinary.com/documentation/cloudinary_llm_mcp)
- [Next.js Metadata API and Open Graph images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Project alt-text workflow](docs/ALT_TEXT_WORKFLOW.md)
- [Project Next.js production recipe](docs/NEXTJS_PRODUCTION_RECIPE.md)
