'use client'

import React from 'react'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="min-h-[100svh] flex flex-col items-center justify-center px-4 py-24 text-center bg-[var(--bg)] text-[var(--ink)]">
      <div className="max-w-[500px]">
        <p className="font-mono text-sm text-[var(--soft)] mb-3">404 error</p>
        <h1 className="font-bricolage text-5xl font-bold tracking-tight mb-4">
          Page not found
        </h1>
        <p className="font-instrument text-[var(--soft)] text-lg mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className={buttonVariants()}>
          Back to home
        </Link>
      </div>
    </main>
  )
}
