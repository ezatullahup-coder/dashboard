import React, { createContext, useContext, useState, useCallback } from 'react'
import Toast from '../components/ui/toast'

const ToastContext = createContext()

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback(({ type = 'info', title, message, duration = 4000 }) => {
    const id = Date.now() + Math.random()
    const newToast = { id, type, title, message, duration }
    
    setToasts(prev => [...prev, newToast])
    
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const success = useCallback((title, message) => {
    return addToast({ type: 'success', title, message })
  }, [addToast])

  const error = useCallback((title, message) => {
    return addToast({ type: 'error', title, message })
  }, [addToast])

  const warning = useCallback((title, message) => {
    return addToast({ type: 'warning', title, message })
  }, [addToast])

  const info = useCallback((title, message) => {
    return addToast({ type: 'info', title, message })
  }, [addToast])

  const value = {
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
  }

  return (
    <ToastContext.Provider value={value}>
      {children}
      
      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            type={toast.type}
            title={toast.title}
            message={toast.message}
            duration={toast.duration}
            onClose={() => removeToast(toast.id)}
            className="transform translate-x-0 opacity-100"
            style={{
              animation: 'slideInFromRight 0.3s ease-out'
            }}
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}
