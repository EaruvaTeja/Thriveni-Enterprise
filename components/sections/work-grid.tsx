'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { WorkPhoto } from '@/content/work'
import type { ServiceId } from '@/content/pricing'
import { SERVICES } from '@/content/services'
import { workServices } from '@/lib/work'

// Plan 13.1: a grid of real photos with filter pills and a lightbox. Client only for the lightbox.
const NAME: Record<string, string> = Object.fromEntries(SERVICES.map((s) => [s.id, s.name]))

// A photo, or a plain box while a photo is missing (styleguide placeholders only).
function Frame({ photo, decorative = false }: { photo: WorkPhoto; decorative?: boolean }) {
  if (photo.src) {
    // eslint-disable-next-line @next/next/no-img-element -- a plain img keeps the frame as the design has it
    // F22 C-13: inside a thumbnail button the visually hidden text names the button, so the picture is decorative there.
    return <img src={photo.src} alt={decorative ? '' : photo.alt} loading="lazy" className="w-full h-full object-cover" />
  }
  return (
    <div className="w-full h-full bg-[var(--line)] flex items-center justify-center">
      <span className="font-mono text-xs text-[var(--soft)]">Placeholder photo</span>
    </div>
  )
}

function Caption({ photo }: { photo: WorkPhoto }) {
  return (
    <figcaption className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-instrument text-sm text-[var(--ink)]">
      <span aria-hidden="true" className="w-2 h-2 rounded-full border border-[var(--edge)] shrink-0" />
      <span className="shrink-0">{NAME[photo.service]}</span>
      <span aria-hidden="true" className="hidden sm:block flex-1 min-w-4 border-b border-dashed border-[var(--edge)]" />
      <span className="font-mono text-xs text-[var(--soft)] sm:text-right sm:ml-auto">
        {photo.area}, {photo.size}, {photo.year}
      </span>
    </figcaption>
  )
}

export function WorkGrid({ photos }: { photos: WorkPhoto[] }) {
  const services: ServiceId[] = workServices(photos)
  const [filter, setFilter] = useState<ServiceId | 'all'>('all')
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const startX = useRef<number | null>(null)

  const shown = filter === 'all' ? photos : photos.filter((p) => p.service === filter)
  const current = open !== null ? shown[open] : undefined

  // The native dialog gives a focus trap, Escape and focus return to the photo that opened it.
  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open !== null && !el.open) el.showModal()
    if (open === null && el.open) el.close()
  }, [open])

  const step = (dir: 1 | -1) =>
    setOpen((i) => (i === null ? null : (i + dir + shown.length) % shown.length))

  return (
    <div>
      {services.length >= 2 && (
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter photos by service">
          {(['all', ...services] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`h-9 px-4 rounded-full border text-sm font-medium cursor-pointer transition-colors ${
                filter === id
                  ? 'bg-[var(--ink)] text-[var(--white)] border-[var(--ink)]'
                  : 'bg-[var(--white)] text-[var(--soft)] border-[var(--line)] hover:text-[var(--ink)]'
              }`}
            >
              {id === 'all' ? 'All' : NAME[id]}
            </button>
          ))}
        </div>
      )}

      <ul className="list-none p-0 m-0 grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {shown.map((photo, i) => (
          <li key={photo.id} className={i === 0 && filter === 'all' ? 'col-span-2 lg:row-span-2' : ''}>
            <figure className="m-0">
              <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left cursor-pointer">
                <div className="overflow-hidden aspect-[4/3]">
                  <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                    <Frame photo={photo} decorative />
                  </div>
                </div>
                <span className="sr-only">Open photo: {photo.alt}</span>
              </button>
              <Caption photo={photo} />
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={current?.alt ?? 'Photo'}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onPointerDown={(e) => {
          startX.current = e.clientX
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return
          const dx = e.clientX - startX.current
          startX.current = null
          if (dx > 50) step(-1)
          if (dx < -50) step(1)
        }}
        className="m-auto w-[min(960px,calc(100vw-32px))] p-0 bg-[var(--white)] rounded-2xl border border-[var(--line)] backdrop:bg-[#0F1D18]/80"
      >
        {current && (
          <div className="p-4 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="font-mono text-xs text-[var(--soft)]">
                {(open ?? 0) + 1} of {shown.length}
              </span>
              <button type="button" onClick={() => dialog.current?.close()} className="text-sm font-medium underline underline-offset-4 cursor-pointer">
                Close
              </button>
            </div>
            <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--paper)]">
              <Frame photo={current} />
            </div>
            <Caption photo={current} />
            <div className="mt-4 flex justify-between">
              <button type="button" onClick={() => step(-1)} className="text-sm font-medium underline underline-offset-4 cursor-pointer">
                Previous
              </button>
              <button type="button" onClick={() => step(1)} className="text-sm font-medium underline underline-offset-4 cursor-pointer">
                Next
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
