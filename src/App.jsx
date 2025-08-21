import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useThemeStore } from './stores/themeStore'
import { useLanguageStore } from './stores/languageStore'
import { useAuthStore } from './stores/authStore'
import { ToastProvider } from './contexts/ToastContext'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Login from './pages/Login'
import TestStyles from './components/ui/test-styles'
import i18n from './i18n'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: (failureCount, error) => {
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false
        }
        return failureCount < 3
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
})

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

// Main App Component
const AppContent = () => {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <Routes>
          <Route path="/test" element={<TestStyles />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Layout>
                  <Users />
                </Layout>
              </ProtectedRoute>
            }
          />
          {/* Add more routes for other entities */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

// Theme and Language Manager Component
const ThemeLanguageManager = ({ children }) => {
  const { theme } = useThemeStore()
  const { language, direction, initialize } = useLanguageStore()

  useEffect(() => {
    // Apply theme to document
    document.documentElement.className = theme
    
    // Initialize language store to ensure proper direction and i18n sync
    // This will set the correct language from localStorage and update i18n
    initialize()
  }, [theme, initialize])

  // Separate effect for language changes to ensure i18n is always in sync
  useEffect(() => {
    // Ensure i18n language is synced whenever language changes
    if (language && i18n.language !== language) {
      i18n.changeLanguage(language)
    }
  }, [language])

  return children
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeLanguageManager>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </ThemeLanguageManager>
    </QueryClientProvider>
  )
}

export default App
