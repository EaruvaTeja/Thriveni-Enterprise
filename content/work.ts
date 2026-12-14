import type { ServiceId } from './pricing'

export type WorkPhoto = {
  id: string
  service: ServiceId
  alt: string
  // Real photo path, or null. Placeholders have no photo and never reach the live site.
  src: string | null
  area: string
  size: string
  year: string
  // Plan 13.1 [CONFIRM per photo]: the client confirms each photo and its caption.
  confirmed: boolean
}

// Plan 13.1: real photos only, never AI pictures. Empty until real photos with permission exist.
export const WORK_PHOTOS: WorkPhoto[] = []
