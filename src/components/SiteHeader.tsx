import { Cloud, CodeXml, Menu } from 'lucide-react'
import { AppLink } from '@/components/AppLink'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { usePathname } from '@/lib/navigation'

const navItems = [
  { to: '/', label: 'Studio' },
  { to: '/about', label: 'About' },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 sm:px-8">
        <AppLink
          to="/"
          className="group flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf"
          aria-label="Edge OG Studio home"
        >
          <span className="grid size-9 place-items-center rounded-full bg-ink text-lime transition-transform group-hover:rotate-6">
            <Cloud className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-[15px] font-bold tracking-[-0.03em] text-ink">
            EDGE / OG
          </span>
        </AppLink>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Primary">
          {navItems.map((item) => (
            <AppLink
              key={item.to}
              to={item.to}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink',
                pathname === item.to &&
                  'bg-ink text-canvas hover:bg-ink hover:text-canvas',
              )}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href="https://github.com/cloudinary-community/next-cloudinary"
            target="_blank"
            rel="noreferrer"
            aria-label="Open next-cloudinary on GitHub"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'icon' }),
              'rounded-full',
            )}
          >
            <CodeXml aria-hidden="true" />
          </a>
          <a
            href="https://console.cloudinary.com/"
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants(), 'rounded-full')}
          >
            Cloudinary Console
          </a>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                className="rounded-full sm:hidden"
                aria-label="Open navigation"
              />
            }
          >
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="bg-canvas">
            <SheetHeader>
              <SheetTitle className="font-display text-left">EDGE / OG</SheetTitle>
            </SheetHeader>
            <nav className="grid gap-2 px-4" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <AppLink
                  key={item.to}
                  to={item.to}
                  className="rounded-lg border border-ink/10 px-4 py-3 text-base font-medium"
                >
                  {item.label}
                </AppLink>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
