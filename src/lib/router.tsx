import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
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
  }>(() => ({
    path: normalizePath(window.location.pathname),
    search: window.location.search,
  }))

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        path: normalizePath(window.location.pathname),
        search: window.location.search,
      })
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
      setLocationState({ path: to, search })
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const value = useMemo<RouterContextValue>(
    () => ({
      path: locationState.path,
      searchParams: new URLSearchParams(locationState.search),
      navigate,
    }),
    [locationState, navigate]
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
