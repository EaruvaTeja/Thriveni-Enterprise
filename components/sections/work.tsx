import React from 'react'
import { WORK_PHOTOS, type WorkPhoto } from '@/content/work'
import { confirmedWork, workVisible } from '@/lib/work'
import { WorkGrid } from './work-grid'

// Plan 13.1: hidden until three real, confirmed photos exist. Until then nothing is rendered.
// The photos come from content/work.ts; the prop lets a test render the shown state.
export function WorkSection({ photos = WORK_PHOTOS }: { photos?: WorkPhoto[] } = {}) {
  if (!workVisible(photos)) return null
  return (
    <section id="work" className="relative py-24 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="max-w-[1360px] mx-auto px-4 md:px-10">
        <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-[var(--ink)] m-0 mb-12">
          Our work
        </h2>
        <WorkGrid photos={confirmedWork(photos)} />
      </div>
    </section>
  )
}
