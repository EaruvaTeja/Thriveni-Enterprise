import { notFound } from 'next/navigation'
import { isProductionContext } from '@/lib/site-context'
import StyleguideView from './styleguide-view'

// The styleguide uses sample prices, reviews and FAQ text. It is a working reference for the
// build team, so it must not be published on the live site. Netlify sets CONTEXT to "production"
// only for the main deploy; preview and test builds keep serving it.
export default function StyleguidePage() {
  if (isProductionContext()) notFound()
  return <StyleguideView />
}
