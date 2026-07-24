import { Check, Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

interface OgPreviewProps {
  imageUrl: string
  alt: string
}

export function OgPreview({
  imageUrl,
  alt,
}: OgPreviewProps) {
  const [copied, setCopied] = useState(false)

  const copyUrl = async () => {
    await navigator.clipboard.writeText(imageUrl)
    setCopied(true)
    toast.success('Cloudinary delivery URL copied.')
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section aria-labelledby="preview-title">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div>
          <p className="kicker">Live output</p>
          <h2 id="preview-title" className="font-display text-xl font-bold text-ink">
            1200 × 630 social card
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="hidden gap-1 rounded-full sm:flex">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Cloudinary delivery
          </Badge>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                variant="outline"
                size="icon"
                className="rounded-full bg-canvas"
                onClick={copyUrl}
                aria-label="Copy generated image URL"
                />
              }
            >
              {copied ? <Check /> : <Copy />}
            </TooltipTrigger>
            <TooltipContent>Copy delivery URL</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href={imageUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open generated image"
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'icon' }),
                    'rounded-full bg-canvas',
                  )}
                />
              }
            >
              <ExternalLink />
            </TooltipTrigger>
            <TooltipContent>Open transformation</TooltipContent>
          </Tooltip>
        </div>
      </div>

      <div className="relative aspect-[1200/630] overflow-hidden rounded-[1.5rem] border border-ink/15 bg-ink shadow-[0_18px_60px_rgba(23,31,21,0.18)]">
        <img
          key={imageUrl}
          src={imageUrl}
          alt={alt}
          width="1200"
          height="630"
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <div className="mt-3 grid grid-cols-3 overflow-hidden rounded-xl border border-ink/10 bg-white/45 text-center">
        {[
          ['AUTO FORMAT', 'f_auto'],
          ['SMART CROP', 'g_auto'],
          ['AUTO QUALITY', 'q_auto'],
        ].map(([label, value], index) => (
          <div
            key={label}
            className={index === 1 ? 'border-x border-ink/10 px-2 py-3' : 'px-2 py-3'}
          >
            <p className="text-[10px] font-bold tracking-[.16em] text-ink/45">
              {label}
            </p>
            <p className="mt-0.5 font-mono text-xs font-bold text-ink">{value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
