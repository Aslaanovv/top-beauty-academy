import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Search, Sparkles } from 'lucide-react'
import { AcademyModalShell } from '../components/ui/AcademyModalShell'
import { PageHero } from '../components/ui/PageHero'
import { BLOG_POSTS, SERVICE_PILLARS } from '../data/academyData'
import { cn } from '../lib/utils'
import type { BlogPostItem, BookingPrefill, CourseTrackId, Locale } from '../types'

interface BlogPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function BlogPage({ locale, onOpenBooking }: BlogPageProps) {
  const [category, setCategory] = useState<'all' | CourseTrackId | 'events'>('all')
  const [query, setQuery] = useState('')
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null)

  const ArrowDir = locale === 'ar' ? ArrowLeft : ArrowRight

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat = category === 'all' || post.category === category
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        post.title[locale].toLowerCase().includes(q) ||
        post.excerpt[locale].toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })
  }, [category, query, locale])

  return (
    <div>
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'المدونة التعليمية' : 'EDUCATIONAL BLOG'}
        title={
          locale === 'ar'
            ? 'مقالات ومعارف متخصصة في صناعة الجمال والتجميل'
            : 'Beauty Industry Insights, Techniques & Event Stories'
        }
        subtitle={
          locale === 'ar'
            ? 'محتوى معرفي من خبراء أكاديمية توب بيوتي حول تقنيات المكياج، تصفيف الشعر، العناية بالبشرة، التجميل غير الجراحي، وصناعة الفعاليات.'
            : 'Expert articles from Top Beauty Academy faculty covering makeup artistry, hairstyling, skincare practices, non-surgical aesthetics, and beauty events.'
        }
        breadcrumbLabel={locale === 'ar' ? 'المدونة' : 'Blog'}
      />

      <section className="bg-[#FAF8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          {/* Swipeable Category Filter + Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 sm:mb-10">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  category === 'all'
                    ? 'bg-[#120618] text-white'
                    : 'bg-white border border-[#E2D4EA] text-[#4E3D58] hover:border-[#7A0C6F]'
                )}
              >
                {locale === 'ar' ? 'الكل' : 'All'}
              </button>
              {SERVICE_PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCategory(p.id)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                    category === p.id
                      ? 'bg-[#7A0C6F] text-white'
                      : 'bg-white border border-[#E2D4EA] text-[#4E3D58] hover:border-[#7A0C6F]'
                  )}
                >
                  {p.title[locale]}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCategory('events')}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  category === 'events'
                    ? 'bg-[#7A0C6F] text-white'
                    : 'bg-white border border-[#E2D4EA] text-[#4E3D58] hover:border-[#7A0C6F]'
                )}
              >
                {locale === 'ar' ? 'الفعاليات والشراكات' : 'Events & Sponsorship'}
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
                placeholder={locale === 'ar' ? 'ابحث في المقالات...' : 'Search articles...'}
                className={cn(
                  'w-full rounded-xl border border-[#DFD1E6] bg-white py-2.5 text-base sm:text-xs text-[#120618] placeholder:text-[#9888A1] outline-none focus:border-[#7A0C6F]',
                  locale === 'ar' ? 'pr-9 pl-3.5' : 'pl-9 pr-3.5'
                )}
              />
            </div>
          </div>

          {/* Articles Grid */}
          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl border border-[#E5D7EC] bg-white p-12 text-center text-sm text-[#64536E]">
              {locale === 'ar'
                ? 'لا توجد مقالات مطابقة لبحثك حالياً.'
                : 'No articles matched your search.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5D7EC] bg-white shadow-sm hover:shadow-xl transition-all"
                >
                  <div>
                    <div
                      onClick={() => setActivePost(post)}
                      className="relative aspect-[16/10] overflow-hidden bg-[#190624] cursor-pointer"
                    >
                      <img
                        src={post.image}
                        alt={post.title[locale]}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3.5 start-3.5 rounded-full bg-[#11041A]/90 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#F3C8FF]">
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
                        className="text-base sm:text-lg font-bold text-[#120618] leading-snug group-hover:text-[#7A0C6F] transition-colors cursor-pointer"
                      >
                        {post.title[locale]}
                      </h2>

                      <p className="text-xs sm:text-sm text-[#5E4B69] leading-relaxed">
                        {post.excerpt[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#EEE3F3] bg-[#FAF8FC] px-5 sm:px-6 py-4 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#6B5976] truncate">
                      {post.author[locale]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#7A0C6F] hover:text-[#E216CF] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{locale === 'ar' ? 'اقرأ المقال' : 'Read Article'}</span>
                      <ArrowDir className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FULL ARTICLE READER MODAL */}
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
            ? `${activePost.author[locale]} · ${activePost.date[locale]} · ${activePost.readTime[locale]}`
            : ''
        }
      >
        {activePost && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-[#E5D7EC]">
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
                  className="text-sm sm:text-base leading-relaxed text-[#3E2E49]"
                >
                  {p[locale]}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border border-[#E6D6EE] bg-[#FAF6FC] p-4 sm:p-5 space-y-2.5">
              <h4 className="text-xs sm:text-sm font-bold text-[#7A0C6F]">
                {locale === 'ar' ? 'أهم النقاط المستخلصة:' : 'Key Takeaways:'}
              </h4>
              <ul className="space-y-2">
                {activePost.keyTakeaways.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#4A3954]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E216CF] mt-0.5" />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEE3F3] pt-4">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="rounded-xl border border-[#D8C5E2] px-5 py-2.5 text-xs font-bold text-[#4C3B56] hover:bg-[#FAF6FC] cursor-pointer"
              >
                {locale === 'ar' ? 'إغلاق المقال' : 'Close Article'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const post = activePost
                  setActivePost(null)
                  onOpenBooking({
                    type: 'course',
                    service:
                      locale === 'ar'
                        ? `استفسار عن دورات مسار: ${post.categoryLabel.ar}`
                        : `Course Inquiry: ${post.categoryLabel.en}`,
                  })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-6 py-2.5 text-xs font-bold text-white cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {locale === 'ar'
                    ? 'سجّل في دورات هذا التخصص'
                    : 'Enroll in Related Track'}
                </span>
              </button>
            </div>
          </div>
        )}
      </AcademyModalShell>
    </div>
  )
}
