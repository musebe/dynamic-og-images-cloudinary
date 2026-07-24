# Next.js production recipe

The runnable UI in this repository is Vite. This guide is the production Next.js App Router equivalent for the article.

## Environment

```dotenv
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=server_only_when_needed
CLOUDINARY_API_SECRET=server_only_when_needed
```

Public delivery and `getCldOgImageUrl` need only the cloud name. Never create `NEXT_PUBLIC_CLOUDINARY_API_SECRET`.

## `app/blog/[slug]/page.tsx`

```tsx
import type { Metadata } from 'next'
import { getCldOgImageUrl } from 'next-cloudinary'
import { getPost } from '@/lib/posts'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  const imageUrl = getCldOgImageUrl({
    src: post.heroPublicId,
    width: 1200,
    height: 630,
    crop: 'fill',
    gravity: 'auto',
    overlays: [
      {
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
      },
    ],
  })

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.ogAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  }
}

export default async function BlogPost({ params }: Props) {
  const post = await getPost((await params).slug)
  return <article>{/* post UI */}</article>
}
```

`generateMetadata` runs on the server. The Cloudinary URL describes the transformation; Cloudinary creates and caches the derivative when requested.

## `CldOgImage` alternative (Pages Router only)

`CldOgImage` renders the social meta tags directly in the Pages Router. It does not work in the App Router; use `getCldOgImageUrl` inside `generateMetadata` there.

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
      overlays={[
        {
          text: {
          text: post.title,
          color: 'white',
            fontFamily: 'Arial',
            fontSize: 72,
            fontWeight: 'bold',
          },
        },
      ]}
    />
  )
}
```

For current prop shapes, verify against the installed `next-cloudinary` version and its official documentation. The Metadata API helper is the clearest fit when metadata already comes from `generateMetadata`.

## Production checklist

- [ ] stable Cloudinary `public_id` stored with each post
- [ ] `1200 × 630` output
- [ ] `g_auto` smart crop tested against subjects near image edges
- [ ] `f_auto` and `q_auto` present
- [ ] title length constrained and tested
- [ ] reviewed `og:image:alt`
- [ ] no API secret in Client Components or Edge code
- [ ] social debugger cache refreshed after URL changes
