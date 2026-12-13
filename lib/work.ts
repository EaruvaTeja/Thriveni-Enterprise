import type { ServiceId } from '@/content/pricing'
import type { WorkPhoto } from '@/content/work'

// Plan 13.1: the whole Work section stays hidden until three real, confirmed photos exist.
export const WORK_MIN_PHOTOS = 3

export function confirmedWork(photos: WorkPhoto[]): WorkPhoto[] {
  return photos.filter((photo) => photo.confirmed && photo.src !== null && photo.src !== '')
}

export function workVisible(photos: WorkPhoto[]): boolean {
  return confirmedWork(photos).length >= WORK_MIN_PHOTOS
}

// Filter pills appear only when two or more services have photos.
export function workServices(photos: WorkPhoto[]): ServiceId[] {
  return Array.from(new Set(photos.map((photo) => photo.service)))
}
