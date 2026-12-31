import { useCallback, useEffect, useState } from 'react'
import {
  getDisciplineForType,
  releases as seedReleases,
} from '../data/releases.js'

export const STORAGE_KEY = 'studioflow:releases:v1'

const TYPE_PREFIX = {
  Music: 'AU',
  'Music Video': 'MV',
  Film: 'FM',
  'Short Film': 'FM',
  Documentary: 'DC',
}

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `rel-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function generateCatalogCode(type, existingCount) {
  const prefix = TYPE_PREFIX[type] ?? 'SF'
  const num = String(existingCount + 1).padStart(3, '0')
  return `TMD-${prefix}-${num}`
}

function loadInitialReleases() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    // First visit: no saved key yet -> initialize with sample data.
    if (raw === null) {
      return seedReleases
    }
    const parsed = JSON.parse(raw)
    // Preserve valid arrays strictly — including intentionally empty [].
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(
        (item) =>
          item &&
          typeof item === 'object' &&
          typeof item.id === 'string' &&
          typeof item.title === 'string',
      )
      return valid.length === parsed.length ? valid : seedReleases
    }
    return seedReleases
  } catch {
    return seedReleases
  }
}

export function useReleases() {
  const [releases, setReleases] = useState(loadInitialReleases)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(releases))
    } catch {
      // Ignore storage quota or private browsing errors gracefully.
    }
  }, [releases])

  const addRelease = useCallback((formData) => {
    const newRelease = {
      id: generateId(),
      title: formData.title.trim(),
      type: formData.type,
      discipline: getDisciplineForType(formData.type),
      creator: formData.creator.trim(),
      releaseDate: formData.releaseDate,
      status: formData.status,
      duration: formData.duration?.trim() || 'TBD',
      catalogCode: generateCatalogCode(formData.type, 0),
      summary: formData.summary?.trim() || '',
      artworkVariant: formData.artworkVariant || 'midnight',
      createdAt: new Date().toISOString(),
    }

    setReleases((prev) => [
      {
        ...newRelease,
        catalogCode: generateCatalogCode(formData.type, prev.length),
      },
      ...prev,
    ])
    return newRelease
  }, [])

  const updateRelease = useCallback((id, formData) => {
    let updated = null
    setReleases((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        updated = {
          ...item,
          title: formData.title.trim(),
          type: formData.type,
          discipline: getDisciplineForType(formData.type),
          creator: formData.creator.trim(),
          releaseDate: formData.releaseDate,
          status: formData.status,
          summary: formData.summary?.trim() || '',
          artworkVariant: formData.artworkVariant || item.artworkVariant || 'midnight',
          updatedAt: new Date().toISOString(),
        }
        return updated
      }),
    )
    return updated
  }, [])

  const deleteRelease = useCallback((id) => {
    setReleases((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return {
    releases,
    addRelease,
    updateRelease,
    deleteRelease,
  }
}
