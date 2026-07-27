'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Lock, Send } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass = 'rounded-lg border border-[var(--editable-border)] bg-white px-4 py-3.5 text-sm font-semibold text-[var(--editable-page-text)] outline-none transition placeholder:text-[#8c95b2] focus:border-[#6841c8] focus:shadow-[0_0_0_4px_rgba(104,65,200,.1)]'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled), [])
  const [task, setTask] = useState<TaskKey>((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const activeTask = enabledTasks.find((item) => item.key === task) || enabledTasks[0]

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="relative min-h-screen overflow-hidden bg-[#f3f6fd] px-4 py-16 text-[var(--editable-page-text)] sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[430px] bg-[linear-gradient(118deg,#7129ae_0%,#5640c7_50%,#3b8cf0_100%)]" />
          <section className="relative mx-auto grid max-w-5xl overflow-hidden rounded-xl border border-white/30 bg-white shadow-[0_35px_90px_rgba(38,38,104,.22)] md:grid-cols-[0.9fr_1.1fr]">
            <div className="relative flex min-h-80 items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#4b2fa3,#3d82eb)] text-white">
              <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(45deg,white_1px,transparent_1px)] [background-size:54px_54px]" />
              <Lock className="relative h-20 w-20 opacity-90" />
            </div>
            <div className="self-center p-8 sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#724dcf]">{pagesContent.create.locked.badge}</p>
              <h1 className="mt-5 text-4xl font-light leading-[1.06] tracking-[-0.04em] text-[#25418e] sm:text-5xl">{pagesContent.create.locked.title}</h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#68749b]">{pagesContent.create.locked.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/login" className="inline-flex items-center gap-2 rounded-md bg-[#6841c8] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg">Login <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/signup" className="inline-flex items-center gap-2 rounded-md border border-[#6841c8] bg-white px-6 py-3 text-sm font-bold text-[#6841c8] transition hover:bg-[#eee9ff]">Sign up</Link>
              </div>
            </div>
          </section>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main className="relative min-h-screen overflow-hidden bg-[#f3f6fd] text-[var(--editable-page-text)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[linear-gradient(118deg,#7129ae_0%,#5640c7_50%,#3b8cf0_100%)]" />
        <section className="relative mx-auto max-w-[var(--editable-container)] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid overflow-hidden rounded-xl border border-white/30 bg-white shadow-[0_35px_95px_rgba(38,38,104,.24)] lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="relative overflow-hidden bg-[linear-gradient(145deg,#482b9c,#407fe7)] p-7 text-white sm:p-10">
              <div className="pointer-events-none absolute inset-0 opacity-15 [background-image:linear-gradient(45deg,white_1px,transparent_1px)] [background-size:58px_58px]" />
              <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">{pagesContent.create.hero.badge}</p>
              <h1 className="mt-5 text-4xl font-light leading-[1.05] tracking-[-0.045em] sm:text-5xl">{pagesContent.create.hero.title}</h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/72">{pagesContent.create.hero.description}</p>
              </div>
            </aside>

            <form onSubmit={submit} className="bg-[#f7f8fe] p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7754cf]">Create {activeTask?.label || 'post'}</p>
                  <h2 className="mt-2 text-3xl font-light tracking-[-0.04em] text-[#25418e]">{pagesContent.create.formTitle}</h2>
                </div>
                <span className="rounded-full bg-[#ebe6ff] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6841c8]">{session.name}</span>
              </div>

              <div className="mt-6 grid gap-4">
                <label className="grid gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#68749b]">Content type</span>
                  <select className={fieldClass} value={task} onChange={(event) => setTask(event.target.value as TaskKey)}>
                    {enabledTasks.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
                  </select>
                </label>
                <input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Post title" required />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Category" />
                  <input className={fieldClass} value={url} onChange={(event) => setUrl(event.target.value)} placeholder="Website or source URL" />
                </div>
                <input className={fieldClass} value={image} onChange={(event) => setImage(event.target.value)} placeholder="Featured image URL" />
                <textarea className={`${fieldClass} min-h-24`} value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Short summary" required />
                <textarea className={`${fieldClass} min-h-48`} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Main content, details, notes, or description" required />
              </div>

              {created ? (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                  <p className="flex items-center gap-2 text-sm font-black"><CheckCircle2 className="h-5 w-5" /> {pagesContent.create.successTitle}</p>
                  <p className="mt-1 text-sm font-semibold opacity-80">{created.title}</p>
                </div>
              ) : null}

              <button type="submit" className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#94ca09] px-6 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5 hover:bg-[#a2d817] hover:shadow-lg">
                <Send className="h-4 w-4" /> {pagesContent.create.submitLabel}
              </button>
            </form>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
