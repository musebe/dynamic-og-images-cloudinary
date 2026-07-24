import { lazy, Suspense } from 'react'
import { SiteHeader } from '@/components/SiteHeader'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { StudioPage } from '@/pages/StudioPage'
import { usePathname } from '@/lib/navigation'

const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((module) => ({
    default: module.AboutPage,
  })),
)

function App() {
  const pathname = usePathname()

  return (
    <TooltipProvider>
      <SiteHeader />
      {pathname === '/about' ? (
        <Suspense fallback={<div className="min-h-[70vh]" />}>
          <AboutPage />
        </Suspense>
      ) : (
        <StudioPage />
      )}
      <footer className="border-t border-ink/10 px-5 py-8 text-center text-xs text-ink/45">
        Built with Vite, shadcn/ui, next-cloudinary, and Cloudinary URL transformations.
      </footer>
      <Toaster position="bottom-right" richColors />
    </TooltipProvider>
  )
}

export default App
