import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const metadataCode = `import type { Metadata } from 'next'
import { getCldOgImageUrl } from 'next-cloudinary'

export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPost((await params).slug)
  const image = getCldOgImageUrl({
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
      position: { x: 72, y: 120, gravity: 'south_west' },
    }],
  })

  return {
    title: post.title,
    openGraph: { images: [{ url: image, width: 1200, height: 630, alt: post.ogAlt }] },
    twitter: { card: 'summary_large_image', images: [image] },
  }
}`

const componentCode = `import { CldOgImage } from 'next-cloudinary'

// Pages Router only. App Router should use generateMetadata above.
export default function ArticlePage({ post }) {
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
          fontWeight: 'bold',
        },
      }]}
    />
  )
}`

export function CodeRecipe() {
  const [copied, setCopied] = useState(false)
  const [tab, setTab] = useState('metadata')

  const copy = async (value: string) => {
    await navigator.clipboard.writeText(value)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="rounded-[1.4rem] border border-ink/10 bg-ink p-2 text-white">
      <Tabs value={tab} onValueChange={setTab}>
        <div className="flex items-center justify-between gap-3 px-2 pt-1">
          <TabsList className="bg-white/8">
            <TabsTrigger value="metadata">Metadata API</TabsTrigger>
            <TabsTrigger value="component">CldOgImage</TabsTrigger>
          </TabsList>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={() => copy(tab === 'metadata' ? metadataCode : componentCode)}
          >
            {copied ? <Check /> : <Copy />}
            <span className="hidden sm:inline">Copy recipe</span>
          </Button>
        </div>
        <TabsContent value="metadata">
          <pre className="code-scroll max-h-[330px] overflow-auto rounded-xl bg-[#11170f] p-5 text-left text-xs leading-6 text-[#d8e3d3]">
            <code>{metadataCode}</code>
          </pre>
        </TabsContent>
        <TabsContent value="component">
          <pre className="code-scroll max-h-[330px] overflow-auto rounded-xl bg-[#11170f] p-5 text-left text-xs leading-6 text-[#d8e3d3]">
            <code>{componentCode}</code>
          </pre>
        </TabsContent>
      </Tabs>
    </div>
  )
}
