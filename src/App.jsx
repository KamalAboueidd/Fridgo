import React from 'react'
import { AppRouter } from './App/Router'
import { ToastProvider } from './components/ui/Toast'
import { ThemeProvider } from './hooks/ThemeContext'
import { LanguageProvider } from './hooks/LanguageContext'

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <ToastProvider>
          <AppRouter />
        </ToastProvider>
      </ThemeProvider>
    </LanguageProvider>
  )
}

export default App
