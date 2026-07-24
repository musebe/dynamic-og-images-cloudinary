import {
  AdvancedImage,
  lazyload,
  placeholder,
  responsive,
} from '@cloudinary/react'
import { format, quality } from '@cloudinary/url-gen/actions/delivery'
import { fill } from '@cloudinary/url-gen/actions/resize'
import { auto } from '@cloudinary/url-gen/qualifiers/format'
import { autoGravity } from '@cloudinary/url-gen/qualifiers/gravity'
import { auto as autoQuality } from '@cloudinary/url-gen/qualifiers/quality'
import { cld } from '@/lib/cloudinary'

interface CloudinaryImageProps {
  publicId: string
  alt: string
  className?: string
  width?: number
  height?: number
  onError?: () => void
}

export function CloudinaryImage({
  publicId,
  alt,
  className,
  width = 560,
  height = 350,
  onError,
}: CloudinaryImageProps) {
  const image = cld
    .image(publicId)
    .resize(fill().width(width).height(height).gravity(autoGravity()))
    .delivery(format(auto()))
    .delivery(quality(autoQuality()))

  return (
    <AdvancedImage
      cldImg={image}
      plugins={[
        responsive(),
        placeholder({ mode: 'blur' }),
        lazyload(),
      ]}
      width={width}
      height={height}
      alt={alt}
      className={className}
      onError={onError}
    />
  )
}
