/**
 * Watermark shown ONLY on Vercel preview deployment URLs (unguessable share
 * links for review). Production (top-beauty-academy.vercel.app), localhost,
 * and any future custom domain stay clean automatically.
 */
const PRODUCTION_HOSTS = new Set(['top-beauty-academy.vercel.app'])

export function PreviewRibbon() {
  const host = window.location.hostname
  const isLocal = host === 'localhost' || host === '127.0.0.1'
  const isVercelPreview = host.endsWith('.vercel.app') && !PRODUCTION_HOSTS.has(host)
  if (isLocal || !isVercelPreview) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[100] flex justify-center px-4">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#F5DDF7]/60 bg-[#221229]/90 px-4 py-1.5 text-[11px] font-bold tracking-wide text-white shadow-lg backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E945C5]" />
        <span>PREVIEW · نسخة معاينة — للاستعراض فقط</span>
      </div>
    </div>
  )
}
