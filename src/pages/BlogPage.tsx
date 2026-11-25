import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Search,
  Sparkles,
} from 'lucide-react'
import { AcademyModalShell } from '../components/ui/AcademyModalShell'
import { PageHero } from '../components/ui/PageHero'
import { BLOG_COPY, BLOG_POSTS } from '../data/academyData'
import { cn } from '../lib/utils'
import type { BlogPostItem, BookingPrefill, Locale } from '../types'

interface BlogPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function BlogPage({ locale, onOpenBooking }: BlogPageProps) {
  const [audienceTab, setAudienceTab] = useState<'all' | 'trainees' | 'clients'>('all')
  const [query, setQuery] = useState('')
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null)

  const ArrowDir = locale === 'ar' ? ArrowLeft : ArrowRight

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesAudience = audienceTab === 'all' || post.audience === audienceTab
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        post.title[locale].toLowerCase().includes(q) ||
        post.excerpt[locale].toLowerCase().includes(q)
      return matchesAudience && matchesQuery
    })
  }, [audienceTab, query, locale])

  return (
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={BLOG_COPY.eyebrow[locale]}
        splitHeadline={BLOG_COPY.headline}
        subtitle={
          locale === 'ar'
            ? 'مقالات وتجارب صادقة يشاركها مدربونا ومدرباتنا، لترافقكِ من أول يوم في القاعة حتى بناء اسم يثق فيه الجميع، إلى جانب قسم خاص بمحتوى العميلات والعناية المحلية.'
            : 'Authentic guidance written by our mentors to walk beside you from your first day in class to building a trusted career—plus dedicated beauty care insights for clients.'
        }
        breadcrumbLabel={locale === 'ar' ? 'المدونة' : 'Blog'}
      />

      <section className="bg-[#FAF7FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          {/* Separate Classification Tabs: Trainees vs Clients (Per Copywriter Section 5!) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 sm:mb-10">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setAudienceTab('all')}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  audienceTab === 'all'
                    ? 'bg-[#7B1E7A] text-white'
                    : 'bg-white border border-[#E4D6EC] text-[#4E3D58] hover:border-[#7B1E7A]'
                )}
              >
                {locale === 'ar' ? 'جميع المقالات' : 'All Articles'} ({BLOG_POSTS.length})
              </button>
              <button
                type="button"
                onClick={() => setAudienceTab('trainees')}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  audienceTab === 'trainees'
                    ? 'bg-[#7B1E7A] text-white'
                    : 'bg-white border border-[#E4D6EC] text-[#4E3D58] hover:border-[#7B1E7A]'
                )}
              >
                {locale === 'ar' ? 'مدونة المتدربات والمسار المهني' : 'For Trainees & Career'}
              </button>
              <button
                type="button"
                onClick={() => setAudienceTab('clients')}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  audienceTab === 'clients'
                    ? 'bg-[#9A784C] text-white'
                    : 'bg-white border border-[#E8DEC8] text-[#5C4930] hover:border-[#9A784C]'
                )}
              >
                {locale === 'ar' ? 'محتوى العميلات والعناية المحلية' : 'For Clients & Local Care'}
              </button>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className={cn(
                  'pointer-events-none absolute top-3.5 sm:top-3 h-4 w-4 text-[#8D7A97]',
                  locale === 'ar' ? 'right-3.5' : 'left-3.5'
                )}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale === 'ar' ? 'ابحثي في المقالات...' : 'Search articles...'}
                className={cn(
                  'w-full rounded-xl border border-[#E2D5EA] bg-white py-2.5 text-base sm:text-xs text-[#221229] placeholder:text-[#9888A1] outline-none focus:border-[#7B1E7A]',
                  locale === 'ar' ? 'pr-9 pl-3.5' : 'pl-9 pr-3.5'
                )}
              />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl border border-[#EAE0EF] bg-white p-12 text-center text-sm text-[#64536E]">
              {locale === 'ar'
                ? 'لا توجد مقالات مطابقة لبحثك حالياً.'
                : 'No articles matched your search.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EAE0EF] bg-white shadow-2xs hover:shadow-lg transition-all"
                >
                  <div>
                    <div
                      onClick={() => setActivePost(post)}
                      className="relative aspect-[16/10] overflow-hidden bg-[#F5EEF8] cursor-pointer"
                    >
                      <img
                        src={post.image}
                        alt={post.title[locale]}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span
                        className={cn(
                          'absolute top-3.5 start-3.5 rounded-full border px-3 py-1 text-[11px] font-bold shadow-2xs',
                          post.audience === 'clients'
                            ? 'bg-[#FDF9F2] border-[#E8DCBA] text-[#8E6C40]'
                            : 'bg-white/95 border-[#E6DAE9] text-[#7B1E7A]'
                        )}
                      >
                        {post.categoryLabel[locale]}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-[#7D6B88]">
                        <span>{post.date[locale]}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime[locale]}
                        </span>
                      </div>

                      <h2
                        onClick={() => setActivePost(post)}
                        className="text-base sm:text-lg font-bold text-[#221229] leading-relaxed group-hover:text-[#7B1E7A] transition-colors cursor-pointer"
                      >
                        {post.title[locale]}
                      </h2>

                      <p className="text-xs sm:text-sm text-[#5A4A63] leading-relaxed">
                        {post.excerpt[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#F0E7F4] bg-[#FCF9FD] px-5 sm:px-6 py-4 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#6B5976] truncate">
                      {post.author[locale]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#7B1E7A] hover:text-[#5B145A] cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{locale === 'ar' ? 'اقرئي المقال' : 'Read'}</span>
                      <ArrowDir className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <AcademyModalShell
        open={Boolean(activePost)}
        onOpenChange={(open) => {
          if (!open) setActivePost(null)
        }}
        locale={locale}
        badge={activePost ? activePost.categoryLabel[locale] : ''}
        title={activePost ? activePost.title[locale] : ''}
        description={
          activePost
            ? `${activePost.author[locale]} · ${activePost.readTime[locale]}`
            : ''
        }
      >
        {activePost && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-[#EAE0EF]">
              <img
                src={activePost.image}
                alt={activePost.title[locale]}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="space-y-4">
              {activePost.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-[1.85] text-[#453450]"
                >
                  {p[locale]}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border border-[#EAE0EF] bg-[#FCF9FD] p-4 sm:p-5 space-y-2.5">
              <h4 className="text-xs sm:text-sm font-bold text-[#7B1E7A]">
                {locale === 'ar' ? 'خلاصة تهمّك:' : 'Key Takeaways:'}
              </h4>
              <ul className="space-y-2">
                {activePost.keyTakeaways.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#4A3954]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7B1E7A] mt-0.5" />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE6F4] pt-4">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="rounded-xl border border-[#DFCEE8] px-5 py-2.5 text-xs font-bold text-[#4C3B56] hover:bg-[#FAF6FC] cursor-pointer"
              >
                {locale === 'ar' ? 'إغلاق المقال' : 'Close'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setActivePost(null)
                  onOpenBooking({
                    type: 'course',
                    service:
                      locale === 'ar'
                        ? 'حجز استشارة لاختيار المسار والباقة'
                        : 'Book Academic Consultation',
                  })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#631662] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>{locale === 'ar' ? 'ابدئي رحلتك الحين' : 'Start Your Journey'}</span>
              </button>
            </div>
          </div>
        )}
      </AcademyModalShell>
    </div>
  )
}
