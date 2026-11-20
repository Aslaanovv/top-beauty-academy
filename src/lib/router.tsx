import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react'
import type { PagePath } from '../types'

const VALID_PATHS: PagePath[] = [
  '/',
  '/about',
  '/courses',
  '/trainers',
  '/portfolio',
  '/accreditations',
  '/partners',
  '/affiliate',
  '/blog',
  '/contact',
]

function normalizePath(rawPathname: string): PagePath {
  const cleaned = rawPathname.replace(/\/+$/, '') || '/'
  if ((VALID_PATHS as string[]).includes(cleaned)) {
    return cleaned as PagePath
  }
  return '/'
}

export function forceScrollToTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  } catch {
    window.scrollTo(0, 0)
  }
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
}

interface RouterContextValue {
  path: PagePath
  searchParams: URLSearchParams
  navigate: (to: PagePath, query?: Record<string, string>) => void
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  searchParams: new URLSearchParams(),
  navigate: () => {},
})

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState<{
    path: PagePath
    search: string
    navTick: number
  }>(() => ({
    path: normalizePath(window.location.pathname),
    search: window.location.search,
    navTick: 0,
  }))

  // Disable browser scroll-anchoring restoration on SPA transitions
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // Synchronously snap to top AFTER the new page DOM commits (prevents landing at the footer!)
  useLayoutEffect(() => {
    forceScrollToTop()
    const rafId = window.requestAnimationFrame(() => {
      forceScrollToTop()
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [locationState.path, locationState.search, locationState.navTick])

  useEffect(() => {
    const onPopState = () => {
      setLocationState((prev) => ({
        path: normalizePath(window.location.pathname),
        search: window.location.search,
        navTick: prev.navTick + 1,
      }))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to: PagePath, query?: Record<string, string>) => {
    const search =
      query && Object.keys(query).length > 0
        ? `?${new URLSearchParams(query).toString()}`
        : ''
    const fullUrl = `${to}${search}`
    if (window.location.pathname + window.location.search !== fullUrl) {
      window.history.pushState({}, '', fullUrl)
    }
    setLocationState((prev) => ({
      path: to,
      search,
      navTick: prev.navTick + 1,
    }))
  }, [])

  const value = useMemo<RouterContextValue>(
    () => ({
      path: locationState.path,
      searchParams: new URLSearchParams(locationState.search),
      navigate,
    }),
    [locationState.path, locationState.search, navigate]
  )

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

interface AppLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: PagePath
  query?: Record<string, string>
  onAfterNavigate?: () => void
}

export function AppLink({
  to,
  query,
  onAfterNavigate,
  onClick,
  children,
  ...rest
}: AppLinkProps) {
  const { navigate } = useRouter()
  const search =
    query && Object.keys(query).length > 0
      ? `?${new URLSearchParams(query).toString()}`
      : ''

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return
    }
    e.preventDefault()
    navigate(to, query)
    onAfterNavigate?.()
  }

  return (
    <a href={`${to}${search}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
