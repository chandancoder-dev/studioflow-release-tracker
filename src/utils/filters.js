import { getDisciplineForType } from '../data/releases.js'

export const FILTER_DEFAULTS = {
  query: '',
  type: 'All',
  status: 'All',
}

export const TYPE_FILTER_OPTIONS = [
  { value: 'All', label: 'All Types' },
  { value: 'Music', label: 'Music' },
  { value: 'Film', label: 'Film' },
]

export function hasActiveFilters(filters = FILTER_DEFAULTS) {
  return (
    filters.query.trim().length > 0 ||
    filters.type !== 'All' ||
    filters.status !== 'All'
  )
}

/**
 * Pure AND-combined filter over a release list.
 * Never mutates the source array and delegates Music/Film grouping
 * to the centralized getDisciplineForType helper.
 */
export function filterReleases(items = [], filters = FILTER_DEFAULTS) {
  const normalizedQuery = (filters.query ?? '').trim().toLowerCase()
  const typeFilter = filters.type ?? 'All'
  const statusFilter = filters.status ?? 'All'

  return items.filter((release) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      (release.title ?? '').toLowerCase().includes(normalizedQuery)

    const matchesType =
      typeFilter === 'All' || getDisciplineForType(release.type) === typeFilter

    const matchesStatus =
      statusFilter === 'All' || release.status === statusFilter

    return matchesQuery && matchesType && matchesStatus
  })
}
