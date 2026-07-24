# Alt text workflow for the blog

The demo records alt text in two places:

1. upload context (`context.alt`) when the asset enters Cloudinary;
2. `openGraph.images[].alt` when a Next.js route publishes the social card.

That keeps the asset description close to the media and carries the approved copy into page metadata.

## Recommended workflow

### 1. Decide whether the image needs alt text

- If the image conveys meaning, describe that meaning briefly.
- If it is decorative and repeats nearby text, use an empty `alt=""`.
- For an OG card, describe the card’s purpose and any important scene, not every visual detail.

### 2. Generate a first draft

Cloudinary documents several categorization options that can help at scale:

- Amazon Rekognition Auto Tagging
- Google Auto Tagging
- Imagga Auto Tagging

Enable one in **Cloudinary Console → Add-ons**. Add-ons may consume plan credits or require a subscription; review the pricing shown in the Console before enabling one.

For a signed/server-side upload, request categorization and choose a confidence threshold:

```ts
import { v2 as cloudinary } from 'cloudinary'

const result = await cloudinary.uploader.upload(file, {
  asset_folder: 'edge-og-studio',
  categorization: 'google_tagging',
  auto_tagging: 0.8,
  context: {
    caption: articleTitle,
  },
})
```

The exact categorization value depends on the enabled add-on. Confirm it in the current Cloudinary add-on documentation.

### 3. Turn tags into descriptive copy

Tags are inputs, not finished alt text. A useful draft:

- begins with the most important subject/action;
- adds context that matters to the article;
- avoids “image of” unless the medium itself is important;
- avoids keyword stuffing;
- stays concise.

Example:

```text
Weak: boat, beach, water, sunset, travel
Better: A small boat floating beside a quiet tropical beach at sunset.
OG-specific: A tropical shoreline at sunset behind the title “Dynamic OG images at the edge.”
```

### 4. Human review

The studio deliberately surfaces the generated description in an editable field. Review for:

- accuracy and missing context;
- names, identity, and sensitive inferences;
- duplicated article text;
- whether the background is decorative;
- useful length.

### 5. Persist the approved text

For this demo, the Upload Widget sends:

```ts
context: {
  alt: approvedAlt,
  caption: 'Uploaded from Edge OG Studio',
}
```

For a larger DAM workflow, create a structured metadata field such as `accessibility_alt` and update it after approval. The Cloudinary Structured Metadata MCP server can help create and manage this field once authenticated.

### 6. Publish through Next.js metadata

```ts
return {
  openGraph: {
    images: [{
      url: imageUrl,
      width: 1200,
      height: 630,
      alt: post.ogAlt,
    }],
  },
}
```

Next.js also supports `opengraph-image.alt.txt` beside a static OG file. For dynamic article data, putting `alt` in generated metadata keeps it next to the dynamic URL.

## Add-on checklist

- [ ] Cloudinary account/product environment selected
- [ ] Categorization add-on enabled
- [ ] Costs and quotas reviewed
- [ ] Signed upload preset or server upload configured
- [ ] Confidence threshold selected and tested on varied content
- [ ] Human review step present
- [ ] Approved alt persisted as context or structured metadata
- [ ] Metadata API outputs `og:image:alt`
