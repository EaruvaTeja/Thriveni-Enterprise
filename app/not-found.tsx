import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 text-center">
      <h2 className="text-3xl font-bold tracking-tighter">404 — Page Not Found</h2>
      <p className="mt-4 text-soft">This page has moved or doesn&apos;t exist.</p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="underline decoration-green underline-offset-4 hover:text-ink">Home</Link>
        <Link href="/#services" className="underline decoration-green underline-offset-4 hover:text-ink">Services</Link>
        <Link href="/#contact" className="underline decoration-green underline-offset-4 hover:text-ink">Contact</Link>
      </div>
    </main>
  );
}
