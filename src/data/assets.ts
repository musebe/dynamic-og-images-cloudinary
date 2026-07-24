import type { CloudinaryAsset } from '@/types/cloudinary'

export const sampleAssets: CloudinaryAsset[] = [
  {
    publicId: 'samples/landscapes/beach-boat',
    label: 'Coastal launch',
    alt: 'A small boat floating beside a quiet tropical beach at sunset.',
  },
  {
    publicId: 'samples/landscapes/girl-urban-view',
    label: 'City perspective',
    alt: 'A person overlooking a sunlit city from a rooftop.',
  },
  {
    publicId: 'samples/food/spices',
    label: 'Editorial texture',
    alt: 'An overhead arrangement of colorful spices in small bowls.',
  },
  {
    publicId: 'samples/bike',
    label: 'Motion study',
    alt: 'A cyclist riding through a dramatic outdoor landscape.',
  },
]

export const STORAGE_KEY = 'edge-og-studio-assets-v1'
