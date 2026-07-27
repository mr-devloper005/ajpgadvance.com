'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogIn, Menu, PlusCircle, Search, UserPlus, UserRound, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { EditableBrand } from '@/editable/shell/EditableBrand'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const onHome = pathname === '/'
  const navItems = useMemo(
    () => SITE_CONFIG.tasks.filter((task) => task.enabled).map((task) => ({ label: task.label, href: task.route })),
    [],
  )
  const links = [{ label: 'Home', href: '/' }, ...navItems, { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }]

  return (
    <header className={`${onHome ? 'absolute inset-x-0 top-0 text-white' : 'sticky top-0 border-b border-[#dce1f1] bg-white/92 text-[#24346e] shadow-[0_8px_30px_rgba(37,50,108,.07)] backdrop-blur-xl'} z-50`}>
      {!onHome ? <div className="h-[3px] bg-[linear-gradient(90deg,#7b2db6,#5741c9_48%,#3c8ef2)]" /> : null}
      <nav className="mx-auto flex min-h-[66px] max-w-[var(--editable-container)] items-center gap-4 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md transition lg:hidden ${onHome ? 'border border-white/20 bg-white/10 text-white hover:bg-white/20' : 'border border-[#dce1f1] bg-white text-[#563db6] hover:bg-[#f1edff]'}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <EditableBrand inverse={onHome} compact />

        <div className="mx-auto hidden items-stretch self-stretch lg:flex">
          {links.map((item) => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))
            return (
              <Link key={item.href} href={item.href} className={`relative flex items-center px-4 text-[10px] font-bold uppercase tracking-[.15em] transition ${
                onHome
                  ? active ? 'text-white' : 'text-white/65 hover:text-white'
                  : active ? 'text-[#633fc4]' : 'text-[#68749a] hover:text-[#27386f]'
              }`}>
                {item.label}
                {active ? <span className={`absolute inset-x-4 bottom-0 h-0.5 ${onHome ? 'bg-[#94ca09]' : 'bg-[#6741c7]'}`} /> : null}
              </Link>
            )
          })}
        </div>

        <form action="/search" className={`hidden xl:flex ${onHome ? 'w-44' : 'w-48'}`}>
          <label className={`flex h-9 w-full items-center gap-2 rounded-full border px-3 transition focus-within:ring-2 ${
            onHome ? 'border-white/25 bg-white/10 text-white focus-within:ring-white/25' : 'border-[#dce1f1] bg-[#f7f8fd] text-[#26366e] focus-within:ring-[#6945c8]/15'
          }`}>
            <Search className="h-4 w-4 shrink-0 opacity-65" />
            <input name="q" type="search" placeholder="Search" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-current/50" />
          </label>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {session ? (
            <>
              <span className={`hidden max-w-36 items-center gap-2 truncate text-sm font-bold md:inline-flex ${onHome ? 'text-white' : 'text-[#26366e]'}`}>
                <UserRound className={`h-4 w-4 ${onHome ? 'text-[#b9e94b]' : 'text-[#6841c8]'}`} />
                {session.name || 'Member'}
              </span>
              <Link href="/create" className={`hidden h-9 items-center gap-2 rounded-full px-4 text-[10px] font-bold uppercase tracking-[.15em] transition hover:-translate-y-0.5 sm:inline-flex ${
                onHome ? 'bg-[#94ca09] text-white hover:bg-[#a2d817]' : 'bg-[#6841c8] text-white hover:shadow-lg'
              }`}>
                <PlusCircle className="h-4 w-4" /> Create
              </Link>
              <button type="button" onClick={logout} className={`hidden h-9 px-3 text-[10px] font-bold uppercase tracking-[.15em] sm:block ${onHome ? 'text-white/75 hover:text-white' : 'text-[#69749a] hover:text-[#26366e]'}`}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className={`hidden h-9 items-center gap-2 rounded-full border px-4 text-[10px] font-bold uppercase tracking-[.15em] transition sm:inline-flex ${
                onHome ? 'border-white/30 bg-white/10 text-white hover:bg-white/20' : 'border-[#d9dff0] text-[#5f6b91] hover:border-[#6841c8] hover:text-[#6841c8]'
              }`}>
                <LogIn className="h-4 w-4" /> Login
              </Link>
              <Link href="/signup" className={`hidden h-9 items-center gap-2 rounded-full px-4 text-[10px] font-bold uppercase tracking-[.15em] transition hover:-translate-y-0.5 sm:inline-flex ${
                onHome ? 'bg-[#6841c8]/75 text-white ring-1 ring-white/15 hover:bg-[#6841c8]' : 'bg-[#6841c8] text-white hover:shadow-lg'
              }`}>
                <UserPlus className="h-4 w-4" /> Sign up
              </Link>
            </>
          )}
        </div>
      </nav>

      {open ? (
        <div className={`border-t px-5 pb-6 pt-4 shadow-2xl lg:hidden ${onHome ? 'border-white/15 bg-[#3c278f]/97 text-white backdrop-blur-xl' : 'border-[#dce1f1] bg-white'}`}>
          <form action="/search" className={`flex h-12 items-center gap-3 rounded-md border px-4 ${onHome ? 'border-white/20 bg-white/10' : 'border-[#dce1f1] bg-[#f6f8fd]'}`}>
            <Search className="h-4 w-4 opacity-65" />
            <input name="q" type="search" placeholder="Search the site" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-current/50" />
          </form>
          <div className="mt-4 grid sm:grid-cols-2">
            {links.map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))
              return (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`border-l-2 px-4 py-3 text-sm font-bold uppercase tracking-[.13em] ${
                  active
                    ? onHome ? 'border-[#a6d831] bg-white/10 text-white' : 'border-[#6841c8] bg-[#f0ecff] text-[#6841c8]'
                    : onHome ? 'border-transparent text-white/65 hover:text-white' : 'border-transparent text-[#69749a] hover:text-[#27386f]'
                }`}>{item.label}</Link>
              )
            })}
          </div>
          <div className="mt-4 flex gap-2 border-t border-current/10 pt-4 sm:hidden">
            {session ? (
              <>
                <Link href="/create" onClick={() => setOpen(false)} className="flex-1 rounded-md bg-[#94ca09] px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-white">Create</Link>
                <button type="button" onClick={() => { logout(); setOpen(false) }} className="flex-1 rounded-md border border-current/20 px-4 py-3 text-xs font-bold uppercase tracking-wider">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="flex-1 rounded-md border border-current/20 px-4 py-3 text-center text-xs font-bold uppercase tracking-wider">Login</Link>
                <Link href="/signup" onClick={() => setOpen(false)} className="flex-1 rounded-md bg-[#6841c8] px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-white">Sign up</Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}
