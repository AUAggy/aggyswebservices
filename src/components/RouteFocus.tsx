import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

export function RouteFocus() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    // Leave direct loads/hydration alone, and ignore unrelated
    // rerenders and in-page jump links.
    if (previousPath.current === pathname) return
    previousPath.current = pathname

    const heading = document.querySelector<HTMLElement>("main h1") ?? document.querySelector<HTMLElement>("h1")
    if (heading) {
      heading.tabIndex = -1
      heading.focus()
    }
  }, [pathname])

  return null
}
