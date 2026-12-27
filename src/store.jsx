import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'adoptly-app-state'

export const STATUS = {
  pending: 'W trakcie rozpatrywania',
  accepted: 'Zaakceptowany',
  adopted: 'Adoptowany',
  rejected: 'Odrzucony',
  withdrawn: 'Wycofany',
}

export const statusTone = {
  [STATUS.pending]: 'peach',
  [STATUS.accepted]: 'mint',
  [STATUS.adopted]: 'mint',
  [STATUS.rejected]: 'alert',
  [STATUS.withdrawn]: 'alert',
}

export const isActiveStatus = (status) =>
  status === STATUS.pending || status === STATUS.accepted

const initialState = {
  application: null, 
  applications: [], 
  lastSurvey: null, 
  surveyDrafts: {}, 
  notifications: [],
  settings: { email: false, application: true, walk: true, payment: true },
  donations: {},
  walk: null,
  comparison: [],
  matching: null,
  recentlyViewed: [],
}

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!parsed) return initialState
    const merged = { ...initialState, ...parsed }
    if (!Array.isArray(merged.applications)) {
      merged.applications = merged.application ? [merged.application] : []
    }
    if (!merged.surveyDrafts || typeof merged.surveyDrafts !== 'object') {
      merged.surveyDrafts = {}
    }
    return merged
  } catch {
    return initialState
  }
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const update = (patch) =>
    setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }))

  const notify = (type, icon, title, body, link) =>
    update((s) => {
      if (!s.settings[type]) return {}
      const notification = {
        id: Date.now() + Math.random(),
        type,
        icon,
        title,
        body,
        link,
        date: new Date().toISOString(),
        read: false,
        email: s.settings.email,
      }
      return { notifications: [notification, ...s.notifications] }
    })

  const toggleCompare = (id) =>
    update((s) => ({
      comparison: s.comparison.includes(id)
        ? s.comparison.filter((x) => x !== id)
        : [...s.comparison, id],
    }))

  const addRecentlyViewed = (id) =>
    update((s) => {
      const current = s.recentlyViewed || []
      if (current[0] === id) return {}
      return {
        recentlyViewed: [id, ...current.filter((x) => x !== id)].slice(0, 4),
      }
    })

  const saveSurveyDraft = (animalId, draft) =>
    update((s) => ({
      surveyDrafts: {
        ...(s.surveyDrafts || {}),
        [animalId]: {
          ...draft,
          animalId,
          updatedAt: new Date().toISOString(),
        },
      },
    }))

  const clearSurveyDraft = (animalId) =>
    update((s) => {
      const next = { ...(s.surveyDrafts || {}) }
      delete next[animalId]
      return { surveyDrafts: next }
    })

  const reset = () => setState(initialState)

  return (
    <StoreContext.Provider
      value={{
        ...state,
        update,
        notify,
        toggleCompare,
        addRecentlyViewed,
        saveSurveyDraft,
        clearSurveyDraft,
        reset,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)