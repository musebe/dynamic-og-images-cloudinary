import {
  Accessibility,
  ArrowUpRight,
  Bot,
  Check,
  CloudUpload,
  Code2,
  KeyRound,
  Layers3,
} from 'lucide-react'
import { AppLink } from '@/components/AppLink'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const steps = [
  {
    icon: CloudUpload,
    title: 'Upload once',
    body: 'The widget stores the original in Cloudinary and returns the stable public_id used throughout the app.',
  },
  {
    icon: Layers3,
    title: 'Compose by URL',
    body: 'Crop, gravity, text layers, format, and quality become a deterministic transformation URL.',
  },
  {
    icon: Code2,
    title: 'Publish at the edge',
    body: 'Next.js generateMetadata references the Cloudinary URL; social crawlers receive a cached 1200 × 630 image.',
  },
]

export function AboutPage() {
  return (
    <main>
      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:py-24">
          <Badge className="mb-5 rounded-full bg-lime text-ink hover:bg-lime">
            Field notes
          </Badge>
          <h1 className="max-w-5xl font-display text-[clamp(3rem,7vw,7.2rem)] font-extrabold leading-[.88] tracking-[-.075em] text-ink">
            Media infrastructure,
            <span className="font-serif font-normal italic text-leaf"> made tangible.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink/58">
            This is a focused technical demo for a blog about Cloudinary,
            CldOgImage, and the Next.js Metadata API—not a marketing landing page.
          </p>
          <AppLink to="/" className={`${buttonVariants()} mt-8 rounded-full`}>
            Open the studio
          </AppLink>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-4 lg:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={step.title} className="border-ink/10 bg-paper shadow-none">
              <CardContent className="p-6">
                <div className="mb-12 flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-lime">
                    <step.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-ink/35">0{index + 1}</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-ink">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/55">{step.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="alt-text" className="scroll-mt-24 border-y border-ink/10 bg-ink text-canvas">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:py-20">
          <div>
            <Accessibility className="mb-5 size-8 text-lime" aria-hidden="true" />
            <p className="kicker text-lime">Alt-text workflow</p>
            <h2 className="font-display text-4xl font-extrabold tracking-[-.045em] text-white">
              Automate the first draft. Keep a human in the loop.
            </h2>
            <p className="mt-5 leading-7 text-white/60">
              Auto-tagging can accelerate description at scale, but the final text
              should communicate purpose and context—not dump a list of labels.
            </p>
          </div>
          <ol className="space-y-3">
            {[
              'Enable a categorization add-on such as Google Auto Tagging or Amazon Rekognition Auto Tagging in Cloudinary.',
              'Add categorization and an auto_tagging confidence threshold to a signed upload preset or server upload.',
              'Read returned tags or analysis data and create a short, contextual description.',
              'Show the draft in the editor for human review; decorative images should use empty alt text.',
              'Persist the approved description as Cloudinary context or structured metadata.',
              'Pass the same reviewed value to openGraph.images[].alt in generateMetadata.',
            ].map((item, index) => (
              <li
                key={item}
                className="flex gap-4 rounded-xl border border-white/10 bg-white/[.04] p-4"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-lime font-mono text-xs font-bold text-ink">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-sm leading-6 text-white/72">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="mcp" className="scroll-mt-24 mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <Bot className="mb-5 size-8 text-leaf" aria-hidden="true" />
            <p className="kicker">Agent tooling</p>
            <h2 className="font-display text-4xl font-extrabold tracking-[-.045em] text-ink">
              Cloudinary Skills + MCP
            </h2>
            <p className="mt-5 leading-7 text-ink/58">
              The repository includes the official Cloudinary skills and a
              copy-ready remote MCP configuration. OAuth is the recommended path;
              no secret belongs in this frontend.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#11170f]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3 text-xs text-white/45">
              <span className="size-2.5 rounded-full bg-[#ff6b63]" />
              <span className="size-2.5 rounded-full bg-[#f6c557]" />
              <span className="size-2.5 rounded-full bg-[#61c965]" />
              <span className="ml-2 font-mono">mcp.json</span>
            </div>
            <pre className="code-scroll overflow-x-auto p-5 text-xs leading-6 text-[#d8e3d3]">
              <code>{`{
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
}`}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-[#eef0e9]">
        <div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:py-20">
          <div>
            <KeyRound className="mb-5 size-7 text-leaf" aria-hidden="true" />
            <h2 className="font-display text-3xl font-bold tracking-[-.04em] text-ink">
              What you need to connect
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-ink/58">
              The live preview needs no keys because it uses public delivery. To
              upload to your account, create an unsigned preset. API credentials
              are needed only for server-side administration, signed uploads, or
              API-authenticated MCP.
            </p>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-canvas p-5">
            {[
              ['VITE_CLOUDINARY_CLOUD_NAME', 'Public; your product environment name'],
              ['VITE_CLOUDINARY_UPLOAD_PRESET', 'Public; unsigned preset for this demo'],
              ['CLOUDINARY_API_KEY', 'Server/MCP only'],
              ['CLOUDINARY_API_SECRET', 'Secret; never expose to Vite'],
            ].map(([name, note], index) => (
              <div key={name}>
                {index > 0 ? <Separator className="my-4" /> : null}
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-leaf" />
                  <div>
                    <code className="text-xs font-bold text-ink">{name}</code>
                    <p className="mt-1 text-xs text-ink/48">{note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:py-20">
        <p className="kicker">Primary references</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {[
            ['Cloudinary AI agent tools and MCP servers', 'https://cloudinary.com/documentation/cloudinary_llm_mcp'],
            ['Cloudinary Next.js SDK', 'https://cloudinary.com/documentation/nextjs_integration'],
            ['Next.js Metadata and OG images', 'https://nextjs.org/docs/app/getting-started/metadata-and-og-images'],
            ['Automatically generate image alt text', 'https://cloudinary.com/blog/making_media_accessible_how_to_automatically_generate_alt_text_for_images'],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-ink/10 bg-paper p-4 text-sm font-semibold text-ink transition-colors hover:border-leaf/50 hover:bg-white"
            >
              {label}
              <ArrowUpRight className="size-4 text-leaf" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
