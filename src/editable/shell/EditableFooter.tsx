'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { EditableBrand } from '@/editable/shell/EditableBrand'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled)
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(118deg,#6727a5_0%,#4e3db9_50%,#347fdc_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(45deg,white_1px,transparent_1px)] [background-size:74px_74px]" />
      <div className="pointer-events-none absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-blue-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-[var(--editable-container)] px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-10 border-b border-white/20 pb-12 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
          <div>
            <EditableBrand inverse />
            <h2 className="mt-7 max-w-2xl text-3xl font-light leading-tight sm:text-4xl">{globalContent.footer.tagline}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">{globalContent.footer.description}</p>
          </div>
          <div className="rounded-lg border border-white/20 bg-[#332878]/35 p-3 backdrop-blur-md">
            <p className="px-2 pb-3 text-[10px] font-bold uppercase tracking-[.22em] text-white/60">Find your next opportunity</p>
            <form action="/search" className="flex flex-col gap-2 sm:flex-row">
              <label className="flex h-12 flex-1 items-center gap-3 rounded-md bg-white px-4 text-[#29366c]">
                <Mail className="h-4 w-4 text-[#6841c8]" />
                <input name="q" placeholder="Search businesses and stories" className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none placeholder:text-[#8b94b0]" />
              </label>
              <button className="flex h-12 items-center justify-center gap-2 rounded-md bg-[#94ca09] px-5 text-xs font-bold uppercase tracking-wider text-white transition hover:-translate-y-0.5 hover:bg-[#a2d817]">
                Explore <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[.25em] text-[#bde95a]">About</h3>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">{SITE_CONFIG.description}</p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white/65"><MapPin className="h-4 w-4 text-[#bde95a]" /> Serving growing communities</p>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[.25em] text-[#bde95a]">Explore</h3>
            <div className="mt-5 grid gap-3">
              {taskLinks.map((task) => (
                <Link key={task.key} href={task.route} className="inline-flex items-center gap-2 text-sm font-medium text-white/65 transition hover:translate-x-1 hover:text-white">
                  {task.label} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              ))}
              <Link href="/search" className="inline-flex items-center gap-2 text-sm font-medium text-white/65 transition hover:translate-x-1 hover:text-white">Search <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[.25em] text-[#bde95a]">Company</h3>
            <div className="mt-5 grid gap-3">
              <Link href="/about" className="text-sm font-medium text-white/65 transition hover:text-white">About us</Link>
              <Link href="/contact" className="text-sm font-medium text-white/65 transition hover:text-white">Contact</Link>
              <Link href="/comments" className="text-sm font-medium text-white/65 transition hover:text-white">Comments</Link>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[.25em] text-[#bde95a]">Account</h3>
            <div className="mt-5 grid gap-3">
              {session ? (
                <>
                  <span className="text-sm font-semibold text-white">{session.name || 'Member'}</span>
                  <Link href="/create" className="text-sm font-medium text-white/65 transition hover:text-white">Create</Link>
                  <button type="button" onClick={logout} className="text-left text-sm font-medium text-white/65 transition hover:text-white">Logout</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-sm font-medium text-white/65 transition hover:text-white">Login</Link>
                  <Link href="/signup" className="text-sm font-medium text-white/65 transition hover:text-white">Sign up</Link>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/20 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>{globalContent.footer.bottomNote}</p>
        </div>
      </div>
    </footer>
  )
}
