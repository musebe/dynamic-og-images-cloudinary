import {
  Bookmark,
  Globe2,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Send,
  Share2,
  ThumbsUp,
} from 'lucide-react'

interface SocialPreviewsProps {
  imageUrl: string
  title: string
  author: string
  alt: string
}

interface PreviewProps extends SocialPreviewsProps {
  displayTitle: string
  displayAuthor: string
}

const description =
  'A practical guide to composing fast, accessible social cards with Cloudinary transformations and the Next.js Metadata API.'

function ProfileMark({ children }: { children: string }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-black text-lime">
      {children}
    </span>
  )
}

function PreviewImage({
  imageUrl,
  alt,
  className = '',
}: Pick<SocialPreviewsProps, 'imageUrl' | 'alt'> & { className?: string }) {
  return (
    <img
      src={imageUrl}
      alt={alt}
      width={1200}
      height={630}
      loading="lazy"
      className={`aspect-[1200/630] w-full object-cover ${className}`}
    />
  )
}

function FacebookPreview({
  imageUrl,
  displayTitle,
  displayAuthor,
  alt,
}: PreviewProps) {
  return (
    <article
      aria-label="Facebook link preview"
      className="overflow-hidden rounded-2xl border border-black/10 bg-white text-[#1c1e21] shadow-[0_18px_45px_rgba(23,32,21,.06)]"
    >
      <div className="flex items-center gap-3 p-4">
        <ProfileMark>EN</ProfileMark>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">Edge Notes</p>
          <p className="flex items-center gap-1 text-xs text-[#65676b]">
            {displayAuthor} · 2m
            <Globe2 className="size-3" aria-hidden="true" />
          </p>
        </div>
        <MoreHorizontal className="size-5 text-[#65676b]" aria-hidden="true" />
      </div>
      <p className="px-4 pb-3 text-sm">
        A social image should be part of the publishing system—not a last-minute export.
      </p>
      <PreviewImage imageUrl={imageUrl} alt={alt} />
      <div className="border-t border-black/8 bg-[#f0f2f5] px-4 py-3">
        <p className="text-[11px] uppercase tracking-wide text-[#65676b]">edgeog.dev</p>
        <h3 className="mt-0.5 line-clamp-2 text-base font-bold leading-5">
          {displayTitle}
        </h3>
        <p className="mt-1 line-clamp-1 text-xs text-[#65676b]">{description}</p>
      </div>
      <div className="grid grid-cols-3 border-t border-black/8 px-3 py-2 text-xs font-semibold text-[#65676b]">
        <span className="flex items-center justify-center gap-1.5 py-1">
          <ThumbsUp className="size-4" aria-hidden="true" /> Like
        </span>
        <span className="flex items-center justify-center gap-1.5 py-1">
          <MessageCircle className="size-4" aria-hidden="true" /> Comment
        </span>
        <span className="flex items-center justify-center gap-1.5 py-1">
          <Share2 className="size-4" aria-hidden="true" /> Share
        </span>
      </div>
    </article>
  )
}

function XPreview({
  imageUrl,
  displayTitle,
  displayAuthor,
  alt,
}: PreviewProps) {
  return (
    <article
      aria-label="X link preview"
      className="overflow-hidden rounded-2xl border border-white/12 bg-black text-white shadow-[0_18px_45px_rgba(23,32,21,.12)]"
    >
      <div className="flex gap-3 p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-sm font-black text-black">
          EN
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-sm">
            <span className="truncate font-bold">Edge Notes</span>
            <span className="truncate text-white/50">@edgenotes · 2m</span>
          </div>
          <p className="mt-1 text-sm leading-5">
            {displayAuthor} just composed a new social card at the edge ↓
          </p>
          <div className="mt-3 overflow-hidden rounded-2xl border border-white/20">
            <PreviewImage imageUrl={imageUrl} alt={alt} />
            <div className="border-t border-white/15 p-3">
              <p className="text-xs text-white/50">edgeog.dev</p>
              <h3 className="mt-0.5 line-clamp-1 text-sm font-medium">
                {displayTitle}
              </h3>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between pr-3 text-white/45">
            <span className="flex items-center gap-1 text-xs">
              <MessageCircle className="size-4" aria-hidden="true" /> 18
            </span>
            <span className="flex items-center gap-1 text-xs">
              <Repeat2 className="size-4" aria-hidden="true" /> 42
            </span>
            <span className="flex items-center gap-1 text-xs">
              <Heart className="size-4" aria-hidden="true" /> 286
            </span>
            <Bookmark className="size-4" aria-hidden="true" />
            <Share2 className="size-4" aria-hidden="true" />
          </div>
        </div>
      </div>
    </article>
  )
}

function LinkedInPreview({
  imageUrl,
  displayTitle,
  displayAuthor,
  alt,
}: PreviewProps) {
  return (
    <article
      aria-label="LinkedIn link preview"
      className="overflow-hidden rounded-2xl border border-black/12 bg-white text-[#191919] shadow-[0_18px_45px_rgba(23,32,21,.06)]"
    >
      <div className="flex items-center gap-3 p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded bg-[#0a66c2] text-xs font-black text-white">
          in
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Edge Notes</p>
          <p className="text-xs text-black/55">8,412 followers</p>
          <p className="flex items-center gap-1 text-xs text-black/55">
            2m · <Globe2 className="size-3" aria-hidden="true" />
          </p>
        </div>
        <MoreHorizontal className="size-5 text-black/55" aria-hidden="true" />
      </div>
      <p className="px-4 pb-3 text-sm leading-5">
        {displayAuthor} shares a production-ready workflow for social images that
        stays fast from CMS to feed.
      </p>
      <PreviewImage imageUrl={imageUrl} alt={alt} />
      <div className="bg-[#eef3f8] px-4 py-3">
        <h3 className="line-clamp-2 text-sm font-semibold leading-5">
          {displayTitle}
        </h3>
        <p className="mt-1 text-xs text-black/55">edgeog.dev · 6 min read</p>
      </div>
      <div className="grid grid-cols-4 border-t border-black/10 px-2 py-2 text-xs font-semibold text-black/60">
        <span className="flex items-center justify-center gap-1 py-1">
          <ThumbsUp className="size-4" aria-hidden="true" /> Like
        </span>
        <span className="flex items-center justify-center gap-1 py-1">
          <MessageCircle className="size-4" aria-hidden="true" /> Comment
        </span>
        <span className="flex items-center justify-center gap-1 py-1">
          <Repeat2 className="size-4" aria-hidden="true" /> Repost
        </span>
        <span className="flex items-center justify-center gap-1 py-1">
          <Send className="size-4" aria-hidden="true" /> Send
        </span>
      </div>
    </article>
  )
}

function SlackPreview({
  imageUrl,
  displayTitle,
  displayAuthor,
  alt,
}: PreviewProps) {
  return (
    <article
      aria-label="Slack link preview"
      className="overflow-hidden rounded-2xl border border-black/10 bg-white p-4 text-[#1d1c1d] shadow-[0_18px_45px_rgba(23,32,21,.06)]"
    >
      <div className="flex gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#4a154b] text-lg font-black text-white">
          #
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <p className="truncate text-sm font-bold">{displayAuthor}</p>
            <span className="text-xs text-black/45">10:42 AM</span>
          </div>
          <p className="mt-1 text-sm leading-5">
            The new article card is ready. Here’s how the share will look:
          </p>
          <div className="mt-3 border-l-4 border-[#2d6b23] pl-3">
            <p className="text-xs font-semibold text-black/55">Edge Notes</p>
            <h3 className="mt-1 line-clamp-2 text-sm font-bold text-[#1264a3]">
              {displayTitle}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-black/60">
              {description}
            </p>
            <PreviewImage
              imageUrl={imageUrl}
              alt={alt}
              className="mt-3 max-w-xl rounded-lg border border-black/10"
            />
          </div>
          <span className="mt-3 inline-flex rounded-full border border-black/15 bg-white px-2 py-1 text-xs">
            🔥 4
          </span>
        </div>
      </div>
    </article>
  )
}

export function SocialPreviews(props: SocialPreviewsProps) {
  const sharedProps: PreviewProps = {
    ...props,
    displayTitle: props.title.trim() || 'Untitled story',
    displayAuthor: props.author.trim() || 'Guest author',
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
      <div className="space-y-5">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
            Facebook
          </p>
          <FacebookPreview {...sharedProps} />
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
            LinkedIn
          </p>
          <LinkedInPreview {...sharedProps} />
        </div>
      </div>
      <div className="space-y-5">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
            X
          </p>
          <XPreview {...sharedProps} />
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
            Slack
          </p>
          <SlackPreview {...sharedProps} />
        </div>
      </div>
    </div>
  )
}
