import { createContext, useContext } from 'react'

interface AppState {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

export const AppContext = createContext<AppState | null>(null)

export const useAppStore = (): AppState => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppStore must be used within AppProvider')
  return ctx
}
