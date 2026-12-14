import type { ServiceId } from '@/content/pricing'

// Plan 13.3: only real quotes with written permission. Add an entry only after the customer's
// written permission is on file (permissionOnFile: true).
export interface Review {
  id: string
  quote: string
  name: string
  area: string
  service: ServiceId
  permissionOnFile: boolean
}

export const REVIEWS: Review[] = []
