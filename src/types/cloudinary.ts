export interface CloudinaryUploadResult {
  public_id: string
  secure_url: string
  width: number
  height: number
  original_filename?: string
  context?: {
    custom?: {
      alt?: string
      caption?: string
    }
  }
  tags?: string[]
}

export interface CloudinaryAsset {
  publicId: string
  alt: string
  label: string
}

interface UploadWidgetResult {
  event: string
  info: CloudinaryUploadResult | string
}

interface UploadWidget {
  open: () => void
  close: () => void
  update?: (options: Partial<UploadWidgetOptions>) => void
  destroy?: () => void
}

interface UploadWidgetOptions {
  cloudName: string
  uploadPreset: string
  sources: string[]
  multiple: boolean
  maxFiles: number
  asset_folder?: string
  tags?: string[]
  context?: Record<string, string>
  styles?: Record<string, unknown>
}

declare global {
  interface Window {
    cloudinary?: {
      createUploadWidget: (
        options: UploadWidgetOptions,
        callback: (error: unknown, result: UploadWidgetResult) => void,
      ) => UploadWidget
    }
  }
}

export {}
