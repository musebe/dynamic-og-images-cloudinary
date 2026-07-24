import { Cloudinary } from '@cloudinary/url-gen'
import { brightness } from '@cloudinary/url-gen/actions/adjust'
import { format, quality } from '@cloudinary/url-gen/actions/delivery'
import { source } from '@cloudinary/url-gen/actions/overlay'
import { fill } from '@cloudinary/url-gen/actions/resize'
import { auto } from '@cloudinary/url-gen/qualifiers/format'
import { autoGravity, compass } from '@cloudinary/url-gen/qualifiers/gravity'
import { Position } from '@cloudinary/url-gen/qualifiers/position'
import { auto as autoQuality } from '@cloudinary/url-gen/qualifiers/quality'
import { text } from '@cloudinary/url-gen/qualifiers/source'
import { size } from '@cloudinary/url-gen/qualifiers/textFit'
import { TextStyle } from '@cloudinary/url-gen/qualifiers/textStyle'

export const cloudName =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim() || 'demo'
export const uploadPreset =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim() || ''

export const cld = new Cloudinary({ cloud: { cloudName } })

export interface OgImageOptions {
  publicId: string
  title: string
  eyebrow: string
  author: string
  accent: string
  fontSize: number
}

export function buildOgImageUrl({
  publicId,
  title,
  eyebrow,
  author,
  accent,
  fontSize,
}: OgImageOptions) {
  const safeTitle = title.trim() || 'Untitled story'
  const safeEyebrow = eyebrow.trim() || 'THE EDGE EDIT'
  const safeAuthor = author.trim() || 'Cloudinary Studio'
  const accentColor = accent.replace('#', '') || 'a3ff12'

  return cld
    .image(publicId)
    .resize(fill().width(1200).height(630).gravity(autoGravity()))
    .adjust(brightness(-32))
    .overlay(
      source(
        text(
          safeEyebrow.toUpperCase(),
          new TextStyle('Arial', 25)
            .fontWeight('bold')
            .letterSpacing(5),
        ).textColor(`#${accentColor}`),
      ).position(
        new Position()
          .gravity(compass('north_west'))
          .offsetX(72)
          .offsetY(68),
      ),
    )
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
    .overlay(
      source(
        text(
          `By ${safeAuthor}  •  Built at the edge`,
          new TextStyle('Arial', 24).fontWeight('normal'),
        ).textColor('#ffffff'),
      ).position(
        new Position()
          .gravity(compass('south_west'))
          .offsetX(72)
          .offsetY(62),
      ),
    )
    .delivery(format(auto()))
    .delivery(quality(autoQuality()))
    .toURL()
}

export function buildThumbnailUrl(publicId: string, width = 560) {
  return cld
    .image(publicId)
    .resize(fill().width(width).height(Math.round(width * 0.62)).gravity(autoGravity()))
    .delivery(format(auto()))
    .delivery(quality(autoQuality()))
    .toURL()
}
