import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { defaultData, DEFAULT_ADMIN } from '../data/defaultData.js'

export const DATA_KEY = 'portfolio_data_v1'
export const AUTH_KEY = 'portfolio_admin_auth'
export const CREDS_KEY = 'portfolio_admin_creds'

const PortfolioContext = createContext(null)

function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY)
    if (!raw) return structuredClone(defaultData)
    const parsed = JSON.parse(raw)
    // Merge over defaults so new fields added later never break old saves.
    return {
      ...structuredClone(defaultData),
      ...parsed,
      hero: { ...defaultData.hero, ...(parsed.hero || {}) },
      about: { ...defaultData.about, ...(parsed.about || {}) },
      contact: { ...defaultData.contact, ...(parsed.contact || {}) },
    }
  } catch {
    return structuredClone(defaultData)
  }
}

function loadCreds() {
  try {
    const raw = localStorage.getItem(CREDS_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* fall through */
  }
  return { ...DEFAULT_ADMIN }
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(loadData)
  const [isAuthed, setIsAuthed] = useState(() => {
    try {
      return localStorage.getItem(AUTH_KEY) === '1'
    } catch {
      return false
    }
  })
  const [creds, setCreds] = useState(loadCreds)

  // Persist every content change to localStorage.
  useEffect(() => {
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(data))
    } catch (e) {
      console.warn('Could not save portfolio data (storage full?):', e)
    }
  }, [data])

  useEffect(() => {
    try {
      localStorage.setItem(CREDS_KEY, JSON.stringify(creds))
    } catch {
      /* ignore */
    }
  }, [creds])

  const login = (username, password) => {
    if (username === creds.username && password === creds.password) {
      try {
        localStorage.setItem(AUTH_KEY, '1')
      } catch {
        /* ignore */
      }
      setIsAuthed(true)
      return true
    }
    return false
  }

  const logout = () => {
    try {
      localStorage.removeItem(AUTH_KEY)
    } catch {
      /* ignore */
    }
    setIsAuthed(false)
  }

  const changeCreds = (username, password) => {
    setCreds({ username, password })
  }

  const resetData = () => {
    const fresh = structuredClone(defaultData)
    setData(fresh)
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(fresh))
    } catch {
      /* ignore */
    }
  }

  const value = useMemo(
    () => ({
      data,
      setData,
      updateSection: (section, patch) =>
        setData((prev) => ({ ...prev, [section]: { ...prev[section], ...patch } })),
      isAuthed,
      login,
      logout,
      creds,
      changeCreds,
      resetData,
    }),
    [data, isAuthed, creds],
  )

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider')
  return ctx
}
