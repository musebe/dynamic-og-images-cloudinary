import { useEffect, useRef, useState } from 'react'
import { ImagePlus, LoaderCircle } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { cloudName, uploadPreset } from '@/lib/cloudinary'
import type { CloudinaryUploadResult } from '@/types/cloudinary'

interface UploadWidgetProps {
  altText: string
  onUploadSuccess: (result: CloudinaryUploadResult) => void
}

export function UploadWidget({
  altText,
  onUploadSuccess,
}: UploadWidgetProps) {
  const widgetRef = useRef<ReturnType<
    NonNullable<Window['cloudinary']>['createUploadWidget']
  > | null>(null)
  const altTextRef = useRef(altText)
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'ready' | 'error'
  >(uploadPreset ? 'loading' : 'idle')

  useEffect(() => {
    altTextRef.current = altText
  }, [altText])

  useEffect(() => {
    if (!uploadPreset) return

    const initializeWidget = () => {
      if (
        widgetRef.current ||
        typeof window.cloudinary?.createUploadWidget !== 'function'
      ) {
        return
      }

      widgetRef.current = window.cloudinary.createUploadWidget(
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
          styles: {
            palette: {
              window: '#F8F7F2',
              windowBorder: '#1F261D',
              tabIcon: '#2C691E',
              menuIcons: '#364230',
              textDark: '#182116',
              textLight: '#FFFFFF',
              link: '#2C691E',
              action: '#2C691E',
              inactiveTabIcon: '#667064',
              error: '#B42318',
              inProgress: '#D6F55C',
              complete: '#2C691E',
              sourceBg: '#F0EFE8',
            },
          },
        },
        (error, result) => {
          if (error) {
            toast.error('Cloudinary upload failed. Check your preset settings.')
            return
          }
          if (result.event === 'success' && typeof result.info !== 'string') {
            onUploadSuccess(result.info)
            toast.success('Stored in Cloudinary and added to the studio.')
            widgetRef.current?.close()
          }
        },
      )

      clearInterval(intervalId)
      clearTimeout(timeoutId)
      setStatus('ready')
    }

    const intervalId = setInterval(initializeWidget, 100)
    const timeoutId = setTimeout(() => {
      if (!widgetRef.current) {
        clearInterval(intervalId)
        setStatus('error')
      }
    }, 10_000)
    initializeWidget()

    return () => {
      clearInterval(intervalId)
      clearTimeout(timeoutId)
      widgetRef.current?.destroy?.()
      widgetRef.current = null
    }
  }, [onUploadSuccess])

  const openWidget = () => {
    if (!uploadPreset) {
      toast.info(
        'Add VITE_CLOUDINARY_UPLOAD_PRESET to .env to enable uploads.',
      )
      return
    }
    if (status === 'error') {
      toast.error('The Cloudinary Upload Widget did not load. Refresh and retry.')
      return
    }
    widgetRef.current?.update?.({
      context: {
        alt: altTextRef.current,
        caption: 'Uploaded from Edge OG Studio',
      },
    })
    widgetRef.current?.open()
  }

  return (
    <Button onClick={openWidget} className="h-10 rounded-full px-4">
      {status === 'loading' ? (
        <LoaderCircle className="animate-spin" aria-hidden="true" />
      ) : (
        <ImagePlus aria-hidden="true" />
      )}
      Upload asset
    </Button>
  )
}
