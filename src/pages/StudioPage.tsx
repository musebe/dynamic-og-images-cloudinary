import { useCallback, useMemo, useState } from 'react'
import {
  Accessibility,
  BookOpenText,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  CloudCog,
  Image as ImageIcon,
  Link2,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import { AppLink } from '@/components/AppLink'
import { toast } from 'sonner'
import { CloudinaryImage } from '@/components/cloudinary/CloudinaryImage'
import { UploadWidget } from '@/components/cloudinary/UploadWidget'
import { OgPreview } from '@/components/OgPreview'
import { SocialPreviews } from '@/components/SocialPreviews'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { STORAGE_KEY, sampleAssets } from '@/data/assets'
import { buildOgImageUrl, cloudName, uploadPreset } from '@/lib/cloudinary'
import { cn } from '@/lib/utils'
import type { CloudinaryAsset, CloudinaryUploadResult } from '@/types/cloudinary'

const accents = ['#D9F65B', '#FFB3D1', '#A9D8FF', '#F5A852']

function readStoredAssets(): CloudinaryAsset[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as CloudinaryAsset[]
  } catch {
    return []
  }
}

function createAltText(title: string, asset: CloudinaryAsset) {
  return `${asset.alt} Social preview for “${title.trim() || 'Untitled story'}”.`
}

export function StudioPage() {
  const [title, setTitle] = useState(
    'Generate Dynamic Open Graph Images at the Edge',
  )
  const [eyebrow, setEyebrow] = useState('The edge edit')
  const [author, setAuthor] = useState('Nia K.')
  const [accent, setAccent] = useState(accents[0])
  const [fontSize, setFontSize] = useState(68)
  const [assets, setAssets] = useState<CloudinaryAsset[]>(() => [
    ...readStoredAssets(),
    ...sampleAssets,
  ])
  const [selectedId, setSelectedId] = useState(assets[0]?.publicId ?? 'sample')
  const [failedAssets, setFailedAssets] = useState<Set<string>>(() => new Set())
  const [customAlt, setCustomAlt] = useState('')

  const selectedAsset =
    assets.find((asset) => asset.publicId === selectedId) ?? assets[0]

  const generatedAlt = selectedAsset
    ? createAltText(title, selectedAsset)
    : `Social preview for “${title}”.`
  const effectiveAlt = customAlt.trim() || generatedAlt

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

  const handleUpload = useCallback(
    (result: CloudinaryUploadResult) => {
      const asset: CloudinaryAsset = {
        publicId: result.public_id,
        label: result.original_filename || 'Uploaded asset',
        alt:
          result.context?.custom?.alt ||
          'A newly uploaded image selected as the blog social card background.',
      }
      setAssets((current) => {
        const next = [asset, ...current.filter((item) => item.publicId !== asset.publicId)]
        const uploads = next.filter(
          (item) => !sampleAssets.some((sample) => sample.publicId === item.publicId),
        )
        localStorage.setItem(STORAGE_KEY, JSON.stringify(uploads))
        return next
      })
      setSelectedId(asset.publicId)
    },
    [],
  )

  const reset = () => {
    setTitle('Generate Dynamic Open Graph Images at the Edge')
    setEyebrow('The edge edit')
    setAuthor('Nia K.')
    setAccent(accents[0])
    setFontSize(68)
    setCustomAlt('')
    toast.success('Draft reset.')
  }

  return (
    <main>
      <section className="border-b border-ink/10">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-5 py-8 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-10">
          <div className="max-w-4xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge className="rounded-full bg-lime text-ink hover:bg-lime">
                Interactive lab
              </Badge>
              <span className="text-xs font-semibold text-ink/45">
                Vite + shadcn/ui + Cloudinary
              </span>
            </div>
            <h1 className="max-w-[920px] font-display text-[clamp(2.3rem,5vw,5rem)] font-extrabold leading-[.94] tracking-[-.065em] text-ink">
              Dynamic OG images,
              <span className="font-serif font-normal italic text-leaf"> composed live.</span>
            </h1>
          </div>
          <div className="flex items-center gap-2 lg:pb-1">
            <Button
              variant="outline"
              className="rounded-full bg-transparent"
              onClick={reset}
            >
              <RefreshCw aria-hidden="true" />
              Reset
            </Button>
            <UploadWidget altText={effectiveAlt} onUploadSuccess={handleUpload} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-8 px-5 py-7 sm:px-8 lg:grid-cols-[minmax(360px,0.78fr)_minmax(560px,1.22fr)] lg:py-10">
        <div className="space-y-6">
          <Card className="border-ink/10 bg-paper shadow-none">
            <CardContent className="space-y-5 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="kicker">01 / Story</p>
                  <h2 className="font-display text-xl font-bold text-ink">
                    Compose the overlay
                  </h2>
                </div>
                <Sparkles className="size-5 text-leaf" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Article title</Label>
                <Textarea
                  id="title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={100}
                  rows={3}
                  className="min-h-24 resize-none border-ink/15 bg-canvas text-base font-semibold"
                />
                <div className="flex justify-between text-xs text-ink/45">
                  <span>Cloudinary wraps this into a text layer.</span>
                  <span>{title.length}/100</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="eyebrow">Series</Label>
                  <Input
                    id="eyebrow"
                    value={eyebrow}
                    onChange={(event) => setEyebrow(event.target.value)}
                    maxLength={28}
                    className="border-ink/15 bg-canvas"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={author}
                    onChange={(event) => setAuthor(event.target.value)}
                    maxLength={30}
                    className="border-ink/15 bg-canvas"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="font-size">Title scale</Label>
                  <span className="font-mono text-xs text-ink/55">{fontSize}px</span>
                </div>
                <Slider
                  id="font-size"
                  value={[fontSize]}
                  onValueChange={(value) =>
                    setFontSize(Array.isArray(value) ? value[0] : value)
                  }
                  min={54}
                  max={82}
                  step={1}
                  aria-label="Title font size"
                />
              </div>

              <div className="space-y-3">
                <Label>Accent</Label>
                <div className="flex gap-2">
                  {accents.map((color) => (
                    <button
                      key={color}
                      type="button"
                      aria-label={`Use accent ${color}`}
                      aria-pressed={accent === color}
                      onClick={() => setAccent(color)}
                      className={cn(
                        'size-9 rounded-full border-2 border-paper shadow-[0_0_0_1px_rgba(23,31,21,.18)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf',
                        accent === color && 'scale-90 ring-2 ring-ink ring-offset-2 ring-offset-paper',
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-ink/10 bg-paper shadow-none">
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="kicker">02 / Asset</p>
                  <h2 className="font-display text-xl font-bold text-ink">
                    Choose from Cloudinary
                  </h2>
                </div>
                <Badge variant="outline" className="rounded-full font-mono">
                  {cloudName}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {assets
                  .filter((asset) => !failedAssets.has(asset.publicId))
                  .slice(0, 6)
                  .map((asset) => (
                    <button
                      key={asset.publicId}
                      type="button"
                      onClick={() => setSelectedId(asset.publicId)}
                      aria-pressed={selectedId === asset.publicId}
                      className={cn(
                        'group relative aspect-[8/5] overflow-hidden rounded-xl border-2 bg-muted text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf',
                        selectedId === asset.publicId
                          ? 'border-leaf'
                          : 'border-transparent',
                      )}
                    >
                      <CloudinaryImage
                        publicId={asset.publicId}
                        alt=""
                        width={320}
                        height={200}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={() =>
                          setFailedAssets((current) => new Set(current).add(asset.publicId))
                        }
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 pt-8 text-xs font-semibold text-white">
                        {asset.label}
                      </span>
                      {selectedId === asset.publicId ? (
                        <CheckCircle2 className="absolute right-2 top-2 size-5 fill-leaf text-white" />
                      ) : null}
                    </button>
                  ))}
              </div>

              {!uploadPreset ? (
                <div className="flex gap-3 rounded-xl border border-dashed border-ink/20 bg-canvas p-3 text-sm text-ink/60">
                  <CircleHelp className="mt-0.5 size-4 shrink-0 text-leaf" />
                  <p>
                    Preview uses Cloudinary’s demo cloud. Add an unsigned preset in
                    <code className="mx-1 rounded bg-ink/5 px-1.5 py-0.5 text-xs">.env</code>
                    to upload into your cloud.
                  </p>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card className="border-ink/10 bg-paper shadow-none">
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="kicker">03 / Access</p>
                  <h2 className="font-display text-xl font-bold text-ink">
                    Record the alt text
                  </h2>
                </div>
                <Accessibility className="size-5 text-leaf" aria-hidden="true" />
              </div>
              <Textarea
                aria-label="Open Graph image alt text"
                value={customAlt}
                onChange={(event) => setCustomAlt(event.target.value)}
                placeholder={generatedAlt}
                rows={4}
                className="resize-none border-ink/15 bg-canvas"
              />
              <div className="flex items-center justify-between gap-4 text-xs text-ink/45">
                <span>Saved as upload context and Metadata API image alt.</span>
                <Button
                  variant="link"
                  size="sm"
                  className="h-auto shrink-0 p-0 text-leaf"
                  onClick={() => setCustomAlt(generatedAlt)}
                >
                  Use suggestion
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="min-w-0 space-y-8 lg:sticky lg:top-24 lg:self-start">
          <OgPreview
            imageUrl={imageUrl}
            alt={effectiveAlt}
          />

          <Card className="overflow-hidden border-ink/10 bg-paper shadow-none">
            <CardContent className="p-0">
              <div className="flex items-start gap-4 p-5 sm:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lime">
                  <CloudCog className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="kicker">The URL is the API</p>
                  <h2 className="font-display text-xl font-bold text-ink">
                    One source asset. Infinite derivatives.
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-ink/58">
                    Every edit updates a Cloudinary transformation URL. The first
                    request creates the derivative; following requests are
                    distributed through Cloudinary&apos;s global delivery infrastructure.
                  </p>
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-3">
                {[
                  [ImageIcon, 'Crop', '1200 × 630'],
                  [Sparkles, 'Overlay', 'Live text'],
                  [Link2, 'Deliver', 'Globally cached'],
                ].map(([Icon, label, value], index) => {
                  const ItemIcon = Icon as typeof ImageIcon
                  return (
                    <div
                      key={label as string}
                      className={cn(
                        'p-4',
                        index === 1 && 'border-x border-ink/10',
                      )}
                    >
                      <ItemIcon className="mb-2 size-4 text-leaf" />
                      <p className="text-xs font-bold text-ink">{label as string}</p>
                      <p className="text-xs text-ink/45">{value as string}</p>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-[#eef0e9]">
        <div className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:py-20">
          <div className="mb-10 grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="kicker">Share preview matrix</p>
              <h2 className="font-display text-4xl font-extrabold tracking-[-.045em] text-ink sm:text-5xl">
                See it where it matters.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-ink/58 lg:justify-self-end">
              One Cloudinary derivative, previewed across the channels that will
              unfurl it. Every card below updates with the live title, author, and
              image composed above.
            </p>
          </div>
          <SocialPreviews
            imageUrl={imageUrl}
            title={title}
            author={author}
            alt={effectiveAlt}
          />
          <p className="mt-6 text-center text-xs leading-5 text-ink/45">
            Illustrative feed previews. Final cropping and metadata treatment can
            vary by platform and client.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-6 px-5 py-14 sm:px-8 lg:grid-cols-3 lg:py-20">
        {[
          {
            icon: Accessibility,
            title: 'Accessible by design',
            text: 'Upload context, human review, and Metadata API alt text stay in one visible workflow.',
            href: '/about#alt-text',
            label: 'See the alt workflow',
          },
          {
            icon: CloudCog,
            title: 'MCP-ready operations',
            text: 'Asset, environment, metadata, and analysis server configs are documented for the next step.',
            href: '/about#mcp',
            label: 'Open MCP setup',
          },
          {
            icon: BookOpenText,
            title: 'Blog-ready notes',
            text: 'The project records the architecture, setup, add-ons, and production handoff as you build.',
            href: '/about',
            label: 'Read the field notes',
          },
        ].map((item) => (
          <Card key={item.title} className="border-ink/10 bg-paper shadow-none">
            <CardContent className="p-6">
              <item.icon className="mb-8 size-6 text-leaf" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/55">{item.text}</p>
              <AppLink
                to={item.href}
                className={cn(
                  buttonVariants({ variant: 'link' }),
                  'mt-5 h-auto p-0 text-leaf',
                )}
              >
                {item.label}
                <ChevronRight />
              </AppLink>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}
