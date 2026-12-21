import { createContext, useContext, useEffect, useState } from 'react'

// Shared demo state, saved in localStorage so it survives a refresh; "Reset dla kolejnego testu" clears it
const STORAGE_KEY = 'adoptly-demo'

export const STATUS = { pending: 'W trakcie rozpatrywania', accepted: 'Zaakceptowany', rejected: 'Odrzucony' }
export const statusTone = { [STATUS.pending]: 'peach', [STATUS.accepted]: 'mint', [STATUS.rejected]: 'alert' }

const initialState = {
  application: null, // { number, animalId, animalName, name, email, notifyCalendar, submittedAt, status }
  lastSurvey: null, // saved copy of the last submitted survey form so it can be restored
  notifications: [], // { id, type, icon, title, body, link, date, read, email }
  settings: { email: false, application: true, walk: true, payment: true },
  donations: {}, // { fundraiserId: total demo amount }
  walk: null, // { animalId, animalName, date, time, people }
  comparison: [], // ids of up to two animals
  matching: null, // answers from the matching wizard
  recentlyViewed: [], // ids of up to 4 recently viewed animals
}

function load() {
  try {
    return { ...initialState, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) }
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

  // patch: an object, or a function (state) => object, merged into the state
  const update = (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }))

  // type: application | walk | payment; skipped when the user turned that type off
  const notify = (type, icon, title, body, link) =>
    update((s) => {
      if (!s.settings[type]) return {}
      const notification = {
        id: Date.now() + Math.random(), type, icon, title, body, link,
        date: new Date().toISOString(), read: false, email: s.settings.email,
      }
      return { notifications: [notification, ...s.notifications] }
    })

  const toggleCompare = (id) =>
    update((s) => ({
      comparison: s.comparison.includes(id) ? s.comparison.filter((x) => x !== id) : [...s.comparison, id],
    }))

  const addRecentlyViewed = (id) =>
    update((s) => {
      const current = s.recentlyViewed || []
      if (current[0] === id) return {}
      return {
        recentlyViewed: [id, ...current.filter((x) => x !== id)].slice(0, 4),
      }
    })

  const reset = () => setState(initialState)

  return (
    <StoreContext.Provider value={{ ...state, update, notify, toggleCompare, addRecentlyViewed, reset }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)