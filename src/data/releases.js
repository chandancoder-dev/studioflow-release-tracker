import { parseISODate } from '../utils/dates.js'

export const RELEASE_STATUSES = {
  DRAFT: 'Draft',
  IN_PRODUCTION: 'In Production',
  SCHEDULED: 'Scheduled',
  RELEASED: 'Released',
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
  },
]

function sortByDateAsc(a, b) {
  return (parseISODate(a.releaseDate)?.getTime() ?? 0) - (parseISODate(b.releaseDate)?.getTime() ?? 0)
}

function sortByDateDesc(a, b) {
  return (parseISODate(b.releaseDate)?.getTime() ?? 0) - (parseISODate(a.releaseDate)?.getTime() ?? 0)
}

export function getReleaseMetrics(items = releases) {
  const total = items.length
  const released = items.filter((r) => r.status === RELEASE_STATUSES.RELEASED).length
  const inProduction = items.filter((r) => r.status === RELEASE_STATUSES.IN_PRODUCTION).length
  const scheduled = items.filter((r) => r.status === RELEASE_STATUSES.SCHEDULED).length
  const draft = items.filter((r) => r.status === RELEASE_STATUSES.DRAFT).length
  const upcoming = total - released
  const musicCount = items.filter((r) => r.discipline === 'Music').length
  const filmCount = items.filter((r) => r.discipline === 'Film').length

  return {
    total,
    upcoming,
    inProduction,
    scheduled,
    draft,
    released,
    musicCount,
    filmCount,
  }
}

export function getUpcomingReleases(items = releases) {
  return items
    .filter((r) => r.status !== RELEASE_STATUSES.RELEASED)
    .sort(sortByDateAsc)
}

export function getPastReleases(items = releases) {
  return items
    .filter((r) => r.status === RELEASE_STATUSES.RELEASED)
    .sort(sortByDateDesc)
}

export function getFeaturedRelease(items = releases) {
  const upcoming = getUpcomingReleases(items)
  return upcoming.find((r) => r.featured) ?? upcoming[0] ?? null
}
