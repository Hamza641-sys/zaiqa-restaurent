import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  subscribeSiteSettings,
  defaultSettings,
  type SiteSettings,
} from '../firebase/siteSettings'

interface SiteSettingsContextType {
  settings: SiteSettings
  loading: boolean
}

const SiteSettingsContext = createContext<SiteSettingsContextType>({
  settings: defaultSettings,
  loading: true,
})

export const SiteSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeSiteSettings(data => {
      setSettings(data)
      setLoading(false)
    })
    return () => unsub()
  }, [])

  // Show default UI immediately (no blank flash), update when Firestore responds
  return (
    <SiteSettingsContext.Provider value={{ settings, loading }}>
      {children}
    </SiteSettingsContext.Provider>
  )
}

export const useSiteSettings = () => useContext(SiteSettingsContext)
