import { getDaysFromToday, parseISODate } from '../utils/dates.js'

export const RELEASE_STATUSES = {
  DRAFT: 'Draft',
  IN_PRODUCTION: 'In Production',
  SCHEDULED: 'Scheduled',
  RELEASED: 'Released',
}

export const RELEASE_TYPE_OPTIONS = [
  'Music',
  'Music Video',
  'Film',
  'Short Film',
  'Documentary',
]

export const RELEASE_STATUS_OPTIONS = [
  RELEASE_STATUSES.DRAFT,
  RELEASE_STATUSES.IN_PRODUCTION,
  RELEASE_STATUSES.SCHEDULED,
  RELEASE_STATUSES.RELEASED,
]

export function getDisciplineForType(type) {
  return type === 'Music' || type === 'Music Video' ? 'Music' : 'Film'
}

export function isUpcomingRelease(release, referenceDate = new Date()) {
  const days = getDaysFromToday(release?.releaseDate, referenceDate)
  return days === null || days >= 0
}

export function isPastRelease(release, referenceDate = new Date()) {
  const days = getDaysFromToday(release?.releaseDate, referenceDate)
  return days !== null && days < 0
}

export const releases = [
  {
    id: 'midnight-memories',
    title: 'Midnight Memories',
    type: 'Music Video',
    discipline: 'Music',
    creator: 'Aria Vance · Dir. Kaelen Ortiz',
    releaseDate: '2027-01-08',
    status: RELEASE_STATUSES.SCHEDULED,
    duration: '04:18',
    catalogCode: 'TMD-MV-014',
    summary:
      'A nocturnal AI-assisted performance piece blending analog neon cinematography with ambient synth storytelling.',
    artworkVariant: 'midnight',
    featured: true,
    createdAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'the-last-frame',
    title: 'The Last Frame',
    type: 'Short Film',
    discipline: 'Film',
    creator: 'Dir. Devon Mercer',
    releaseDate: '2027-01-15',
    status: RELEASE_STATUSES.IN_PRODUCTION,
    duration: '14:32',
    catalogCode: 'TMD-FM-009',
    summary:
      'An archivist discovers a reel of unexposed footage that seems to predict the final evening of a coastal cinema.',
    artworkVariant: 'last-frame',
    createdAt: '2026-11-18T14:30:00.000Z',
  },
  {
    id: 'silent-streets',
    title: 'Silent Streets',
    type: 'Short Film',
    discipline: 'Film',
    creator: 'Dir. Naomi Takahashi',
    releaseDate: '2027-01-22',
    status: RELEASE_STATUSES.SCHEDULED,
    duration: '11:05',
    catalogCode: 'TMD-FM-010',
    summary:
      'A quiet study of empty avenues after snowfall, scored with sparse piano and field recordings.',
    artworkVariant: 'silent-streets',
    createdAt: '2026-11-21T09:15:00.000Z',
  },
  {
    id: 'after-the-rain',
    title: 'After the Rain',
    type: 'Music',
    discipline: 'Music',
    creator: 'Solis & The Quiet',
    releaseDate: '2027-01-28',
    status: RELEASE_STATUSES.IN_PRODUCTION,
    duration: '03:54',
    catalogCode: 'TMD-AU-022',
    summary:
      'Warm downtempo single built around live acoustic guitar loops and shimmering rain-drenched textures.',
    artworkVariant: 'after-rain',
    createdAt: '2026-11-25T16:45:00.000Z',
  },
  {
    id: 'the-forgotten-road',
    title: 'The Forgotten Road',
    type: 'Film',
    discipline: 'Film',
    creator: 'Dir. Mateo Silva',
    releaseDate: '2027-02-05',
    status: RELEASE_STATUSES.SCHEDULED,
    duration: '26:40',
    catalogCode: 'TMD-FM-011',
    summary:
      'A slow-burn desert road narrative capturing light, distance, and memory across abandoned highway stops.',
    artworkVariant: 'forgotten-road',
    createdAt: '2026-12-01T11:20:00.000Z',
  },
  {
    id: 'beyond-the-horizon',
    title: 'Beyond the Horizon',
    type: 'Documentary',
    discipline: 'Film',
    creator: 'Dir. Clara Lindqvist',
    releaseDate: '2027-02-10',
    status: RELEASE_STATUSES.DRAFT,
    duration: '38:15',
    catalogCode: 'TMD-DC-003',
    summary:
      'Behind-the-scenes portrait of independent sound designers crafting synthetic scores for next-gen cinema.',
    artworkVariant: 'horizon',
    createdAt: '2026-12-04T08:00:00.000Z',
  },
  {
    id: 'echoes-of-love',
    title: 'Echoes of Love',
    type: 'Music',
    discipline: 'Music',
    creator: 'Mira Sol',
    releaseDate: '2026-12-20',
    status: RELEASE_STATUSES.RELEASED,
    duration: '03:42',
    catalogCode: 'TMD-AU-020',
    summary:
      'An intimate synth-ballad EP lead single that premiered across digital platforms and editorial playlists.',
    artworkVariant: 'echoes',
    createdAt: '2026-10-14T12:00:00.000Z',
  },
  {
    id: 'neon-dreams',
    title: 'Neon Dreams',
    type: 'Music Video',
    discipline: 'Music',
    creator: 'Kairo · Dir. Elena Brooks',
    releaseDate: '2026-12-12',
    status: RELEASE_STATUSES.RELEASED,
    duration: '04:06',
    catalogCode: 'TMD-MV-012',
    summary:
      'High-contrast late-night visual piece merging practical lighting rigs with generative backdrop projections.',
    artworkVariant: 'neon-dreams',
    createdAt: '2026-10-02T15:30:00.000Z',
  },
]

function sortByDateAsc(a, b) {
  return (parseISODate(a.releaseDate)?.getTime() ?? 0) - (parseISODate(b.releaseDate)?.getTime() ?? 0)
}

function sortByDateDesc(a, b) {
  return (parseISODate(b.releaseDate)?.getTime() ?? 0) - (parseISODate(a.releaseDate)?.getTime() ?? 0)
}

export function getReleaseMetrics(items = releases, referenceDate = new Date()) {
  const total = items.length
  const upcoming = items.filter((r) => isUpcomingRelease(r, referenceDate)).length
  const past = items.filter((r) => isPastRelease(r, referenceDate)).length
  const released = items.filter((r) => r.status === RELEASE_STATUSES.RELEASED).length
  const inProduction = items.filter((r) => r.status === RELEASE_STATUSES.IN_PRODUCTION).length
  const scheduled = items.filter((r) => r.status === RELEASE_STATUSES.SCHEDULED).length
  const draft = items.filter((r) => r.status === RELEASE_STATUSES.DRAFT).length
  const musicCount = items.filter((r) => getDisciplineForType(r.type) === 'Music').length
  const filmCount = items.filter((r) => getDisciplineForType(r.type) === 'Film').length

  return {
    total,
    upcoming,
    past,
    inProduction,
    scheduled,
    draft,
    released,
    musicCount,
    filmCount,
  }
}

export function getUpcomingReleases(items = releases, referenceDate = new Date()) {
  return items
    .filter((r) => isUpcomingRelease(r, referenceDate))
    .sort(sortByDateAsc)
}

export function getPastReleases(items = releases, referenceDate = new Date()) {
  return items
    .filter((r) => isPastRelease(r, referenceDate))
    .sort(sortByDateDesc)
}

export function getFeaturedRelease(items = releases, referenceDate = new Date()) {
  const upcoming = getUpcomingReleases(items, referenceDate)
  return (
    upcoming.find((r) => r.featured && r.status === RELEASE_STATUSES.SCHEDULED) ??
    upcoming.find((r) => r.status === RELEASE_STATUSES.SCHEDULED) ??
    upcoming.find((r) => r.featured) ??
    upcoming[0] ??
    null
  )
}
