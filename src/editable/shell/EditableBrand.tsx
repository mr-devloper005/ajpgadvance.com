import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'

export function EditableBrand({ inverse = false, compact = false }: { inverse?: boolean; compact?: boolean }) {
  return (
    <Link href="/" aria-label={`${SITE_CONFIG.name} home`} className="group inline-flex min-w-0 items-center gap-3">
      <span className={`relative flex ${compact ? 'h-9 w-9' : 'h-11 w-11'} shrink-0 items-center justify-center overflow-hidden rounded-full border shadow-sm transition duration-300 group-hover:-rotate-3 group-hover:scale-105 ${
        inverse ? 'border-white/45 bg-white' : 'border-[#7048cb]/25 bg-white'
      }`}>
        <img src="/favicon.png?v=20260727" alt="" className="h-full w-full scale-[1.18] object-cover" />
      </span>
      <span className="min-w-0">
        <span className={`editable-display block truncate font-extrabold italic leading-none tracking-[-0.055em] ${compact ? 'text-xl' : 'text-2xl'} ${inverse ? 'text-white' : 'text-[#253b82]'}`}>
          {SITE_CONFIG.name}
        </span>
        <span className={`mt-1 block truncate text-[8px] font-bold uppercase tracking-[0.24em] ${inverse ? 'text-white/60' : 'text-[#7a84a7]'}`}>Discover · Connect · Grow</span>
      </span>
    </Link>
  )
}
