import Link from 'next/link'
import {
  ArrowRight, Bookmark, Building2, Camera, Check, FileText, Globe2,
  Image as ImageIcon, Megaphone, MessageCircle, Search, ShieldCheck,
  Sparkles, UserRound,
} from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10'

const curatedFallbacks = [
  {
    id: 'curated-local-business',
    slug: '',
    title: 'Independent businesses shaping stronger local communities',
    summary: 'Meet the founders and neighborhood teams creating useful services, meaningful work, and lasting local value.',
    tags: ['Business'],
    media: [{ url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=85' }],
  },
  {
    id: 'curated-workspace',
    slug: '',
    title: 'How thoughtful workspaces help ambitious teams thrive',
    summary: 'A practical look at the spaces, habits, and tools that help modern teams collaborate with clarity.',
    tags: ['Workplace'],
    media: [{ url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85' }],
  },
  {
    id: 'curated-cafe',
    slug: '',
    title: 'The neighborhood destinations people return to',
    summary: 'Discover welcoming places built around strong service, memorable experiences, and genuine community connection.',
    tags: ['Local guide'],
    media: [{ url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85' }],
  },
  {
    id: 'curated-creative',
    slug: '',
    title: 'Creative professionals turning ideas into impact',
    summary: 'Explore the people and practices behind distinctive work that helps businesses communicate and grow.',
    tags: ['Creative'],
    media: [{ url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85' }],
  },
  {
    id: 'curated-retail',
    slug: '',
    title: 'Small retail brands creating memorable experiences',
    summary: 'See how independent shops combine thoughtful products, customer care, and a strong sense of place.',
    tags: ['Retail'],
    media: [{ url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85' }],
  },
  {
    id: 'curated-growth',
    slug: '',
    title: 'Practical lessons for sustainable business growth',
    summary: 'Clear ideas for building trust, improving operations, and creating the kind of business people recommend.',
    tags: ['Growth'],
    media: [{ url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85' }],
  },
] as SitePost[]

function poolFrom(posts: SitePost[], timeSections: HomeTimeSection[]) {
  const seen = new Set<string>()
  const live = [...posts, ...timeSections.flatMap((section) => section.posts)]
  const source = live.length ? live : curatedFallbacks
  return source.filter((post) => {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function safeTitle(post?: SitePost, fallback = 'Business insight worth discovering') {
  return post?.title?.trim() || fallback
}

function safeHref(post: SitePost, task: TaskKey, route: string) {
  return post.slug ? postHref(task, post, route) : route
}

const icons: Record<TaskKey, typeof FileText> = {
  article: FileText,
  listing: Building2,
  classified: Megaphone,
  image: ImageIcon,
  sbm: Bookmark,
  pdf: FileText,
  profile: UserRound,
}

export function EditableHomeHero({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolFrom(posts, timeSections)
  const images = pool.slice(0, 6)

  return (
    <section className="reference-hero relative isolate min-h-[730px] overflow-hidden bg-[linear-gradient(120deg,#712ab0_0%,#553fc7_48%,#398df2_100%)] text-white lg:min-h-[815px]">
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(120deg,rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(30deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:110px_110px]" />
      <div className="absolute -left-24 top-20 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="absolute right-0 top-0 h-[520px] w-[620px] bg-blue-300/20 blur-3xl" />

      <div className={`relative grid min-h-[730px] items-center gap-14 pb-28 pt-16 lg:min-h-[815px] lg:grid-cols-[.95fr_1.05fr] lg:pb-36 ${container}`}>
        <div className="z-10">
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.3em] text-white/70">{pagesContent.home.hero.badge}</p>
          <h1 className="mt-5 max-w-2xl text-balance text-5xl font-light leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-[4.6rem]">
            {pagesContent.home.hero.title.join(' ')}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/82">{pagesContent.home.hero.description}</p>

          <form action="/search" className="mt-9 flex max-w-2xl flex-col gap-2 rounded-lg bg-[#302a72]/45 p-3 shadow-2xl backdrop-blur-md sm:flex-row">
            <label className="flex min-h-14 flex-1 items-center gap-3 rounded-md bg-white px-4 text-[#1b2452]">
              <Search className="h-5 w-5 text-[#6a46cf]" />
              <input name="q" placeholder={pagesContent.home.hero.searchPlaceholder} className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none placeholder:text-slate-400" />
            </label>
            <button className="min-h-14 rounded-md bg-[#94ca09] px-7 text-sm font-extrabold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#a2d817] hover:shadow-lg">
              Start exploring
            </button>
          </form>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/75">
            <span className="inline-flex items-center gap-2"><Check className="h-4 w-4" /> Useful local discovery</span>
            <span className="inline-flex items-center gap-2"><Check className="h-4 w-4" /> Fresh community posts</span>
          </div>
        </div>

        <div className="relative hidden h-[610px] lg:block" aria-label="Latest stories">
          {images.map((post, index) => {
            const positions = [
              'left-[4%] top-[5%] -rotate-3',
              'right-[-2%] top-[2%] rotate-3',
              'left-[0%] top-[35%] rotate-2',
              'right-[1%] top-[34%] -rotate-2',
              'left-[7%] top-[67%] -rotate-2',
              'right-[-4%] top-[65%] rotate-2',
            ]
            return (
              <Link key={post.id || post.slug || index} href={safeHref(post, 'article', primaryRoute)} className={`hero-showcase-card group absolute w-[48%] overflow-hidden rounded-sm bg-white p-2 shadow-[0_24px_55px_rgba(17,20,72,.35)] transition duration-500 hover:z-20 hover:rotate-0 hover:scale-105 ${positions[index]}`}>
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={getEditablePostImage(post)} alt={safeTitle(post)} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <p className="truncate px-2 py-2 text-xs font-bold text-[#28315f]">{safeTitle(post)}</p>
              </Link>
            )
          })}
        </div>
      </div>
      <div className="absolute -bottom-1 left-0 h-28 w-full bg-[var(--slot4-page-bg)] [clip-path:polygon(0_0,50%_100%,100%_0,100%_100%,0_100%)]" />
    </section>
  )
}

export function EditableStoryRail({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolFrom(posts, timeSections).slice(0, 8)
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled)
  return (
    <>
      <section className={`${container} py-16 text-center sm:py-20`}>
        <p className="text-sm uppercase tracking-[0.28em] text-[#8c92b4]">Explore the platform</p>
        <h2 className="mt-4 text-3xl font-light text-[#233f91] sm:text-4xl">Everything you need to discover what’s next</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tasks.slice(0, 4).map((task) => {
            const Icon = icons[task.key]
            return (
              <Link key={task.key} href={task.route} className="group rounded-xl border border-[#d8ddef] bg-white p-7 text-left shadow-[0_10px_35px_rgba(45,58,120,.06)] transition hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(73,57,170,.15)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eee9ff] text-[#6842c7] transition group-hover:rotate-6 group-hover:scale-110"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-6 text-xl font-semibold text-[#263f8e]">{task.label}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6e789f]">Browse current {task.label.toLowerCase()} and discover useful contributions from the community.</p>
              </Link>
            )
          })}
        </div>
      </section>

      {pool.length ? (
        <section className="overflow-hidden border-y border-[#dce1f1] bg-[#f1f4fc] py-7">
          <div className="editable-marquee flex gap-6 px-3">
            {[...pool, ...pool].map((post, index) => (
              <Link key={`${post.id || post.slug}-${index}`} href={safeHref(post, primaryTask, primaryRoute)} className="flex w-[360px] shrink-0 items-center gap-4 rounded-lg bg-white p-3 shadow-sm">
                <img src={getEditablePostImage(post)} alt="" className="h-20 w-28 rounded-md object-cover" />
                <div className="min-w-0 text-left">
                  <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#7149ce]">{getEditableCategory(post)}</p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-5 text-[#26335f]">{safeTitle(post)}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}

function FeatureRow({ post, href, reverse, index }: { post: SitePost; href: string; reverse?: boolean; index: number }) {
  const Icon = [Sparkles, Globe2, ShieldCheck][index % 3]
  return (
    <article className={`grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-24 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <Link href={href} className="group relative block">
        <div className="absolute -inset-5 rounded-[2rem] border-2 border-[#b6bfdc]" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-white p-3 shadow-[0_30px_70px_rgba(50,62,125,.18)]">
          <img src={getEditablePostImage(post)} alt={safeTitle(post)} className="h-full w-full rounded-sm object-cover transition duration-700 group-hover:scale-105" />
        </div>
        <div className="absolute -bottom-8 -right-5 h-44 w-24 rounded-[1.4rem] border-[7px] border-white bg-[#eef1fb] p-1 shadow-xl sm:h-56 sm:w-32">
          <img src={getEditablePostImage(post)} alt="" className="h-full w-full rounded-[.8rem] object-cover" />
        </div>
      </Link>
      <div className="relative z-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ebe6ff] text-[#6841c8]"><Icon className="h-6 w-6" /></span>
        <p className="mt-7 text-xs font-bold uppercase tracking-[.25em] text-[#8b68d6]">{getEditableCategory(post)}</p>
        <h2 className="mt-3 text-balance text-3xl font-light leading-tight text-[#24418e] sm:text-4xl">{safeTitle(post)}</h2>
        <p className="mt-5 max-w-xl text-base leading-8 text-[#586b9a]">{getEditableExcerpt(post, 220)}</p>
        <Link href={href} className="mt-7 inline-flex items-center gap-2 border border-[#7046d0] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-[#6841c8] transition hover:bg-[#6841c8] hover:text-white">
          Read more <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolFrom(posts, timeSections).slice(0, 3)
  if (!pool.length) return null
  return (
    <section className="bg-[#f3f6fd]">
      <div className={container}>
        {pool.map((post, index) => (
          <FeatureRow key={post.id || post.slug || index} post={post} index={index} reverse={index % 2 === 1} href={safeHref(post, primaryTask, primaryRoute)} />
        ))}
      </div>
    </section>
  )
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolFrom(posts, timeSections).slice(3, 9)
  if (!pool.length) return null
  return (
    <section className={`${container} py-20 sm:py-24`}>
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[.28em] text-[#8a68d4]">Community highlights</p>
        <h2 className="mt-4 text-3xl font-light text-[#24418e] sm:text-4xl">People and businesses worth knowing</h2>
      </div>
      <div className="mt-14 grid gap-7 md:grid-cols-2">
        {pool.map((post, index) => (
          <Link key={post.id || post.slug || index} href={safeHref(post, primaryTask, primaryRoute)} className="group flex gap-5 rounded-lg border border-[#dce1f0] bg-white p-6 shadow-[0_8px_24px_rgba(43,56,119,.08)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(68,55,150,.14)]">
            <img src={getEditablePostImage(post)} alt="" className="h-16 w-16 shrink-0 rounded-full object-cover ring-4 ring-[#eeeaff]" />
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-lg font-semibold text-[#2b3e82] group-hover:text-[#6841c8]">{safeTitle(post)}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-7 text-[#64729a]">{getEditableExcerpt(post, 160)}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7046d0]"><MessageCircle className="h-4 w-4" /> View story</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(115deg,#7128ad_0%,#5541c9_48%,#3c8df2_100%)] py-24 text-white">
      <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(45deg,white_1px,transparent_1px)] [background-size:70px_70px]" />
      <div className={`relative text-center ${container}`}>
        <p className="editable-display text-3xl font-extrabold italic">{SITE_CONFIG.name}</p>
        <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-light leading-tight sm:text-5xl">Discover useful ideas, trusted businesses, and new opportunities.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/75">Join the community and make your next discovery easier.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="rounded-md bg-[#94ca09] px-8 py-4 text-sm font-extrabold uppercase tracking-wide text-white transition hover:-translate-y-1 hover:shadow-xl">Create account</Link>
          <Link href="/contact" className="rounded-md border border-white/45 bg-white/10 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur transition hover:bg-white hover:text-[#5139b9]">Contact us</Link>
        </div>
      </div>
    </section>
  )
}
