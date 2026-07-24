# Generate Dynamic Open Graph Images at the Edge: CldOgImage, Next.js Metadata API, and Cloudinary Text Overlays

A social preview often becomes the first part of an article that a reader sees. This tutorial builds those previews from page data instead of exporting a new image whenever a title, author, or background changes.

The working project uses Cloudinary to crop a source asset, darken it, add text layers, optimize delivery, and return one shareable URL. A Vite studio makes the transformation visible, while the included Next.js recipe connects the same idea to page metadata.

## TL;DR

Store each source image in Cloudinary, then keep its `public_id` with your article data. Build a Cloudinary delivery URL from that ID, the article title, and your brand settings. In a Next.js App Router project, return that URL from `generateMetadata`. In a Pages Router project, use `CldOgImage`.

This approach keeps the original asset unchanged. Cloudinary creates the requested derivative and distributes it through its global delivery infrastructure. You maintain one transformation recipe instead of a static social-image file for every page.

## View the working project

- [Open the live Edge OG Studio](https://ogcldedge.netlify.app/)
- [Browse the GitHub repository](https://github.com/musebe/dynamic-og-images-cloudinary)
- [Read the complete Next.js production recipe](https://github.com/musebe/dynamic-og-images-cloudinary/blob/main/docs/NEXTJS_PRODUCTION_RECIPE.md)

The Vite studio generates Cloudinary URLs and illustrates Facebook, X, LinkedIn, and Slack previews. The Next.js recipe emits the production metadata.

## What we built

The studio combines five parts of a social-image workflow:

1. A Cloudinary asset library and browser upload
2. A `1200 × 630` transformation with automatic gravity
3. Dynamic text layers for the series, title, and author
4. An editable alt-text field stored as upload context
5. Feed previews that reuse the same generated URL

Open the complete editor in [`StudioPage.tsx`](https://github.com/musebe/dynamic-og-images-cloudinary/blob/main/src/pages/StudioPage.tsx) and the platform cards in [`SocialPreviews.tsx`](https://github.com/musebe/dynamic-og-images-cloudinary/blob/main/src/components/SocialPreviews.tsx).

## Follow the publishing flow

The image part is the social card that appears when someone shares an article. It is not a separate application or a second image that you must design by hand. Next.js places a generated Cloudinary URL in the page metadata, and the social platform follows that URL to fetch the finished card.

```text
  .-----------------------------.
 / 1. Article data               \
|  title + author + public_id     |
 '--------------+--------------'
                |
                v
  .-----------------------------.
 / 2. Next.js generateMetadata()  \
|  adds the URL to og:image       |
 '--------------+--------------'
                |
                v
  .-----------------------------.
 / 3. Facebook, X, or LinkedIn     \
|  reads og:image and requests it  |
 '--------------+--------------'
                |
                v
  .-----------------------------.
 / 4. Cloudinary                  \
|  crops + adds text + optimizes  |
|  returns the 1200 × 630 card    |
 '-----------------------------'
```

The Cloudinary image URL is an address that also contains transformation instructions. It tells Cloudinary which source asset to use, how to crop it, and which text to place on top. The Vite studio displays that same URL so you can preview the result before connecting the recipe to Next.js metadata.

In this tutorial, “at the edge” means the completed transformation is distributed through Cloudinary’s global delivery infrastructure. It does not mean that the example runs in the Next.js Edge Runtime.

## Prepare the project

You need:

- Node.js 22
- A Cloudinary account and product environment
- A Next.js project for the production metadata integration
- Basic React and TypeScript knowledge
- A Netlify account only if you want to reproduce the demo deployment

Clone and run it:

```bash
git clone https://github.com/musebe/dynamic-og-images-cloudinary.git
cd dynamic-og-images-cloudinary
npm install
cp .env.example .env
npm run dev
```

## Configure a Cloudinary upload preset

An upload preset stores upload rules in Cloudinary. The browser sends the preset name, and Cloudinary applies the preset’s folder, naming, format, size, and security settings.

Open **Cloudinary Console → Settings → Upload → Upload presets**, then select **Add upload preset**. Use these values for this build:

| Setting | Value |
| --- | --- |
| Upload preset name | `edge_og_unsigned` |
| Signing mode | **Unsigned** |
| Asset folder | `edge-og-studio` |
| Overwrite assets with the same public ID | **Off** |
| Use filename as public ID | **Off** |
| Unique filename | **On** |
| Allowed formats | `jpg`, `jpeg`, `png`, `webp`, `avif` |
| Maximum file size | `10 MB` |
| Disallow custom public IDs | **On** |

Cloudinary documents these controls in its [upload preset guide](https://cloudinary.com/documentation/upload_presets). Preset names remain visible in browser code, so apply the listed restrictions.

Add `edge-og-studio` and `blog-hero` under **Manage and Analyze → Tags**. You can also add an incoming `c_limit,w_2400,h_2400` transformation to reduce oversized originals before storage.

Do not add `f_auto` to an incoming transformation. Automatic format selection depends on the delivery request, so it belongs in a delivery URL.

### Choose unsigned or signed uploads

Use an unsigned preset for a controlled public demo where preset restrictions define the allowed upload behavior. Use a signed upload for authenticated authors, private workflows, tenant-specific folders, or server-approved parameters.

A signed Next.js upload needs a server route that reads `CLOUDINARY_API_SECRET`. Never place that secret in a Client Component or a `NEXT_PUBLIC_` variable.

## Separate browser-safe configuration from secrets

The Vite demo reads two public values from [`.env.example`](https://github.com/musebe/dynamic-og-images-cloudinary/blob/main/.env.example):

```dotenv
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=edge_og_unsigned
```

Vite includes variables prefixed with `VITE_` in browser code. A cloud name and unsigned preset are designed for that boundary. An API secret is not.

The Next.js equivalent uses:

```dotenv
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_SECRET=server_only_when_needed
```

Public delivery and `getCldOgImageUrl` need the cloud name. Add the secret only when a server route signs uploads or calls a protected management API. See the [Next Cloudinary installation guide](https://next.cloudinary.dev/installation).

## Build the Cloudinary transformation URL

A Cloudinary transformation URL describes the source, crop, dimensions, effects, layers, format, and quality.

The project creates one configured Cloudinary instance:

```ts
export const cloudName =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim() || 'demo'

export const cld = new Cloudinary({
  cloud: { cloudName },
})
```

See the complete configuration in [`src/lib/cloudinary.ts`](https://github.com/musebe/dynamic-og-images-cloudinary/blob/main/src/lib/cloudinary.ts).

### Crop and optimize the base image

The transformation starts with a fixed social-card canvas:

```ts
return cld
  .image(publicId)
  .resize(
    fill()
      .width(1200)
      .height(630)
      .gravity(autoGravity()),
  )
  .adjust(brightness(-32))
  .delivery(format(auto()))
  .delivery(quality(autoQuality()))
  .toURL()
```

**How:** `fill` covers the complete canvas, while automatic gravity selects a crop around visually important content. The brightness adjustment creates contrast behind white text.

**Why:** Every card needs predictable dimensions and readable typography, even when source images have different aspect ratios.

**When:** Use `fit` instead of `fill` when showing the complete source matters more than filling the canvas. Use a manual gravity value when an editor must control the crop.

Cloudinary’s [image transformation guide](https://cloudinary.com/documentation/image_transformations) describes resize and crop behavior.

### Add dynamic text overlays

Cloudinary treats text as a generated layer. You can style and position that layer like an image overlay.

The title layer from the build looks like this:

```ts
.overlay(
  source(
    text(
      safeTitle,
      new TextStyle('Arial', fontSize)
        .fontWeight('bold')
        .lineSpacing(-4)
        .textAlignment('left'),
    )
      .textColor('#ffffff')
      .textFit(size(950, 310)),
  ).position(
    new Position()
      .gravity(compass('south_west'))
      .offsetX(72)
      .offsetY(120),
  ),
)
```

**How:** The layer uses Arial, a variable font size, white text, a `950 × 310` fitting box, southwest gravity, and explicit offsets. The SDK encodes special characters for the delivery URL.

**Why:** The fitting box constrains long titles, while gravity and offsets keep the text aligned to a stable layout.

**When:** Use a custom font when brand typography matters. Cloudinary supports uploaded custom fonts. Test every expected language and title length before publishing.

The builder also adds a series label and author line. The same pattern can render a description, date, category, price, or brand element. This build keeps the description in page metadata.

Read the official [Cloudinary layer guide](https://cloudinary.com/documentation/layers), [text layer options](https://cloudinary.com/documentation/image_text_layers), and [Next Cloudinary text overlay guide](https://next.cloudinary.dev/guides/text-overlays).

### Select format and quality

The browser studio applies `f_auto` and `q_auto`.

`f_auto` selects a supported delivery format from the request’s browser capabilities. `q_auto` analyzes the image and format to choose compression settings. Read the [automatic format documentation](https://cloudinary.com/documentation/image_format_support#automatic_format_selection_f_auto) and [automatic quality documentation](https://cloudinary.com/documentation/image_optimization#automatic_quality_selection_q_auto).

Use this pair for browser-rendered previews and page images. For social metadata, format support depends on the crawler. `getCldOgImageUrl` uses JPEG by default to favor social-crawler compatibility, while still applying automatic quality. Choose an explicit format when a platform’s crawler does not send normal browser headers.

## Connect the editor to the URL builder

The studio keeps the editable values in React state and recalculates the URL when an input changes:

```ts
const imageUrl = useMemo(
  () =>
    buildOgImageUrl({
      publicId: selectedAsset?.publicId ?? 'sample',
      title,
      eyebrow,
      author,
      accent,
      fontSize,
    }),
  [accent, author, eyebrow, fontSize, selectedAsset?.publicId, title],
)
```

**How:** React passes the selected `public_id` and page data to the Cloudinary builder.

**Why:** The preview always represents the current editor state, and each platform card receives the same URL.

**When:** In a content management system (CMS), build the URL from saved post data on the server instead of interactive browser state.

## Upload and remember source assets

The project loads Cloudinary’s Upload Widget script and configures one image per operation:

```ts
window.cloudinary.createUploadWidget(
  {
    cloudName,
    uploadPreset,
    sources: ['local', 'camera', 'url'],
    multiple: false,
    maxFiles: 1,
    asset_folder: 'edge-og-studio',
    tags: ['edge-og-studio', 'blog-hero'],
    context: {
      alt: altTextRef.current,
      caption: 'Uploaded from Edge OG Studio',
    },
  },
  (error, result) => {
    if (error) return
    if (
      result.event === 'success' &&
      typeof result.info !== 'string'
    ) {
      onUploadSuccess(result.info)
    }
  },
)
```

Before opening the widget, the component calls the documented widget `update` method to replace `context.alt` with the current reviewed text. See the complete [`UploadWidget.tsx`](https://github.com/musebe/dynamic-og-images-cloudinary/blob/main/src/components/cloudinary/UploadWidget.tsx).

**How:** Cloudinary stores the original asset, tags, folder placement, and contextual metadata. The callback returns the asset’s `public_id`.

**Why:** Later transformations need the stable `public_id`, not an uploaded file object or a local path.

**When:** Use the unsigned widget for public demos with restricted presets. Use signed uploads for authenticated publishing tools.

The demo stores returned public IDs in `localStorage`, then requests those images from Cloudinary after refresh. The browser list is not an authenticated Cloudinary search.

For a multi-user library, add a server route that calls the Cloudinary Search or Admin API and verifies folder access. Keep its API secret on the server.

## Publish page-specific metadata in Next.js

Open Graph metadata describes a shared page. Social crawlers read tags such as `og:title`, `og:description`, and `og:image`. Use Next.js `generateMetadata` when those values depend on a route parameter, database record, or CMS response.

### Generate the image URL

Install Next Cloudinary in the Next.js application:

```bash
npm install next-cloudinary
```

Build the social URL from the current post:

```ts
const imageUrl = getCldOgImageUrl({
  src: post.heroPublicId,
  width: 1200,
  height: 630,
  crop: 'fill',
  gravity: 'auto',
  overlays: [{
    text: {
      text: post.title,
      color: 'white',
      fontFamily: 'Arial',
      fontSize: 72,
      fontWeight: 'bold',
    },
    position: {
      gravity: 'south_west',
      x: 72,
      y: 120,
    },
  }],
})
```

This is the Next Cloudinary equivalent of the Vite URL builder. Review the [official `getCldOgImageUrl` guide](https://next.cloudinary.dev/getcldogimageurl/basic-usage) and the repository’s [`NEXTJS_PRODUCTION_RECIPE.md`](https://github.com/musebe/dynamic-og-images-cloudinary/blob/main/docs/NEXTJS_PRODUCTION_RECIPE.md).

### Return the URL from `generateMetadata`

After building `imageUrl` with the previous call, return it for both Open Graph and X metadata:

```ts
return {
  title: post.title,
  description: post.excerpt,
  openGraph: {
    type: 'article',
    title: post.title,
    description: post.excerpt,
    images: [{
      url: imageUrl,
      width: 1200,
      height: 630,
      alt: post.ogAlt,
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.excerpt,
    images: [imageUrl],
  },
}
```

**How:** Next.js converts the returned object into page-specific `<meta>` tags.

**Why:** A crawler receives the article title, description, image URL, dimensions, and reviewed alt text from the page response.

**When:** Use `generateMetadata` for an App Router page whose metadata depends on the current post. Use a static `metadata` object when every page in a segment shares the same values.

The [Next.js Metadata API documentation](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) explains metadata resolution, Server Component requirements, and generated tags.

## Understand where `CldOgImage` fits

`CldOgImage` creates Cloudinary-powered social tags for the Next.js Pages Router:

```tsx
import { CldOgImage } from 'next-cloudinary'

export function ArticleSocialImage({ post }: { post: Post }) {
  return (
    <CldOgImage
      src={post.heroPublicId}
      alt={post.ogAlt}
      width={1200}
      height={630}
      crop="fill"
      gravity="auto"
      overlays={[{
        text: {
          text: post.title,
          color: 'white',
          fontFamily: 'Arial',
          fontSize: 72,
        },
      }]}
    />
  )
}
```

Place the component outside `next/head`. It does not render a visible `<img>` element. It injects social metadata into the document.

`CldOgImage` does not support the App Router. Use `getCldOgImageUrl` with `generateMetadata` there. The [official `CldOgImage` documentation](https://next.cloudinary.dev/cldogimage/basic-usage) states this router boundary.

## Choose the right Open Graph approach

Use the smallest approach that matches your publishing model:

| Approach | Choose it when | Choose an alternative when |
| --- | --- | --- |
| `getCldOgImageUrl` with `generateMetadata` | You use the App Router and already store source assets in Cloudinary | You need to render the image with HTML and CSS rather than Cloudinary transformations |
| `CldOgImage` | You use the Pages Router and want the component to emit social tags | You use the App Router |
| `opengraph-image.tsx` route | You need Next.js `ImageResponse`, custom JSX composition, or route-generated image files | A Cloudinary URL can express the complete design |
| Static `opengraph-image.jpg` | The image rarely changes and one card serves the route segment | Titles, authors, products, or locales change per page |

Next.js documents both static files and generated [`opengraph-image` routes](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image).

Cloudinary fits systems that need reusable crops, overlays, and optimization. Use a custom route for JSX composition and a static file for stable artwork.

## Test the image and metadata

Test the transformation URL before testing a social crawler:

1. Run `npm run dev`
2. Change the title, author, accent, font size, and source asset
3. Select **Copy delivery URL**
4. Open the URL in a private browser window
5. Confirm the image returns, the title fits, and the subject remains visible
6. Inspect the URL for the crop, layer, format, and quality instructions

Test the production Next.js metadata from a deployed article URL:

```bash
curl -sS -A "facebookexternalhit/1.1" \
  https://your_site.example/blog/your_slug |
  grep -E 'og:image|og:title|og:description|twitter:image'
```

Confirm that:

- `og:image` contains an absolute Cloudinary URL
- `og:image:width` and `og:image:height` match the output
- `og:image:alt` contains reviewed text
- `twitter:card` equals `summary_large_image`
- the Cloudinary URL returns HTTP 200 without authentication

Then submit the article URL to the [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/) and [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/). Both can request a new scrape. Existing posts can retain older previews.

## Deploy and verify the build

The Vite studio deploys to Netlify with the checked-in [`netlify.toml`](https://github.com/musebe/dynamic-og-images-cloudinary/blob/main/netlify.toml):

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

The rewrite keeps `/about` available during direct navigation. Netlify recommends `npm run build` and `dist` for Vite deployments.

Add these build variables in Netlify:

```dotenv
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=edge_og_unsigned
```

After deployment:

1. Open the home page and `/about`
2. Refresh `/about` to verify the single-page application rewrite
3. Upload one disposable test image
4. Confirm its asset folder, tags, and context in Cloudinary
5. Copy and open the generated transformation URL
6. Remove the disposable asset from Cloudinary when testing finishes

The live Vite deployment verifies the editor and image-generation workflow. A production blog must also deploy the Next.js metadata integration and verify the emitted tags on an article route.

## Frequently asked questions

### What is a dynamic Open Graph image?

A dynamic Open Graph image is a social image whose URL or rendered content depends on page data. This project combines a Cloudinary source asset with the article title, series, author, typography, and brand color.

### Does `CldOgImage` work with the Next.js App Router?

No. `CldOgImage` supports the Pages Router. Use `getCldOgImageUrl` inside `generateMetadata` for the App Router.

### Does Cloudinary modify the original image?

No. Delivery transformations create derived versions from URL instructions. The original asset remains available unless an upload-time incoming transformation changes it.

### Should an unsigned upload preset contain a secret?

No. The preset name appears in browser code. Restrict the preset by format, size, folder, and public-ID behavior. Use a signed server endpoint when uploads require authorization.

### Why use JPEG for social metadata if the demo uses `f_auto`?

Browser previews benefit from automatic format selection. Social crawlers do not always advertise the same format support as browsers, so `getCldOgImageUrl` defaults to JPEG for broader crawler compatibility.

## Conclusion

The finished workflow turns article data into a Cloudinary delivery URL, then uses Next.js metadata to publish that URL to social crawlers. Text layers keep the title, series, and author synchronized with the page, while delivery transformations handle crop, placement, format, and quality.

Use `getCldOgImageUrl` with the App Router, `CldOgImage` with the Pages Router, and static images when the content does not change. Keep upload permissions and API secrets on the correct side of the browser boundary, then verify both the image response and the generated metadata after deployment.

## SEO & GEO Optimization Strategy:

This section prepares the tutorial for search engine optimization (SEO), answer engine optimization (AEO), and generative engine optimization (GEO).

### Metadata strategy

| Field | Recommendation |
| --- | --- |
| Meta title | Generate Dynamic Open Graph Images with Next.js and Cloudinary |
| Meta description | Build page-specific social images with `CldOgImage`, the Next.js Metadata API, Cloudinary text overlays, uploads, and optimized delivery. |
| Slug | `dynamic-open-graph-images-nextjs-cloudinary` |
| Search intent | Tutorial for implementing dynamic social cards in a Next.js publishing workflow |
| Content type | Technical tutorial |
| Canonical URL | Final Cloudinary Blog article URL |
| Open Graph image | A Cloudinary-generated card from the tutorial’s own transformation |

### Target keywords

| Keyword group | Targets |
| --- | --- |
| Primary | dynamic Open Graph images, Next.js Open Graph image, Cloudinary OG image |
| Secondary | `CldOgImage`, `getCldOgImageUrl`, Next.js Metadata API, Cloudinary text overlays |
| Long-tail | generate dynamic OG images in Next.js, add article title to Cloudinary image, create Cloudinary upload preset for React |
| Entity | Cloudinary, Next.js, Next Cloudinary, Netlify, Open Graph protocol |

### GEO-optimized FAQs

Keep the five visible FAQs above in the published article. They answer these entity-rich questions in their first sentence:

| Question | Direct answer signal |
| --- | --- |
| What is a dynamic Open Graph image? | It is a social image generated from page data such as title, author, and source asset. |
| Does `CldOgImage` work with the Next.js App Router? | No. App Router projects use `getCldOgImageUrl` with `generateMetadata`. |
| Does Cloudinary modify the original image? | No. Delivery transformations create derivatives from URL instructions. |
| Should an unsigned upload preset contain a secret? | No. The preset is public and must rely on restrictions. |
| Why use JPEG for social metadata if the demo uses `f_auto`? | Social crawlers can have narrower format support than browsers. |

### Authority signals

Strengthen the published article with:

- The public [working demo](https://ogcldedge.netlify.app/)
- The public [source repository](https://github.com/musebe/dynamic-og-images-cloudinary)
- Exact GitHub links beside each implementation excerpt
- Current Cloudinary documentation for [Open Graph images](https://next.cloudinary.dev/cldogimage/basic-usage), [text overlays](https://cloudinary.com/documentation/layers), [transformations](https://cloudinary.com/documentation/image_transformations), [automatic format](https://cloudinary.com/documentation/image_format_support#automatic_format_selection_f_auto), [automatic quality](https://cloudinary.com/documentation/image_optimization#automatic_quality_selection_q_auto), and [upload presets](https://cloudinary.com/documentation/upload_presets)
- Current Next.js documentation for [`generateMetadata`](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) and [Open Graph image routes](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image)
- A publication date, modification date, named author, and reviewer
- A screenshot or short recording that matches the deployed interface

### Recommended `BlogPosting` structured data

Use the final publication URL and dates:

```ts
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline:
    'Generate Dynamic Open Graph Images at the Edge: ' +
    'CldOgImage, Next.js Metadata API, and Cloudinary Text Overlays',
  description:
    'Build page-specific social images with Next.js and Cloudinary.',
  author: {
    '@type': 'Person',
    name: 'Eugene Musebe',
  },
  image: publishedOgImageUrl,
  mainEntityOfPage: canonicalUrl,
  datePublished,
  dateModified,
}
```

### Recommended `FAQPage` structured data

Render structured data from the same visible FAQ content. Do not add questions that readers cannot see on the page:

```ts
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}
```
