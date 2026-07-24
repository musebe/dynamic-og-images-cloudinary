import {
  type AnchorHTMLAttributes,
  type MouseEvent,
} from 'react'

interface AppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
}

export function AppLink({ to, onClick, ...props }: AppLinkProps) {
  const navigate = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()
    window.history.pushState({}, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))

    const hash = new URL(to, window.location.origin).hash
    window.setTimeout(() => {
      if (hash) {
        document.querySelector(hash)?.scrollIntoView()
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }, 0)
  }

  return <a href={to} onClick={navigate} {...props} />
}
