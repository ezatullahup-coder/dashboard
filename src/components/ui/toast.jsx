import React from 'react'
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react'
import { cn } from '../../lib/utils'

const Toast = ({ 
  type = 'info', 
  title, 
  message, 
  onClose, 
  duration = 4000,
  className = '',
  ...props 
}) => {
  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle,
    info: Info,
  }

  const styles = {
    success: {
      container: 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-400/20',
      icon: 'text-white',
      text: 'text-white',
      progress: 'bg-white/20',
    },
    error: {
      container: 'bg-gradient-to-r from-red-500 to-pink-500 border-red-400/20',
      icon: 'text-white',
      text: 'text-white',
      progress: 'bg-white/20',
    },
    warning: {
      container: 'bg-gradient-to-r from-yellow-500 to-orange-500 border-yellow-400/20',
      icon: 'text-white',
      text: 'text-white',
      progress: 'bg-white/20',
    },
    info: {
      container: 'bg-gradient-to-r from-blue-500 to-indigo-500 border-blue-400/20',
      icon: 'text-white',
      text: 'text-white',
      progress: 'bg-white/20',
    },
  }

  const Icon = icons[type]
  const style = styles[type]

  React.useEffect(() => {
    if (duration && onClose) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border shadow-2xl backdrop-blur-sm transition-all duration-300 ease-out',
        'transform translate-x-0 opacity-100',
        style.container,
        className
      )}
      style={{
        animation: 'slideInFromRight 0.3s ease-out'
      }}
      {...props}
    >
      {/* Progress bar */}
      {duration && (
        <div className="absolute bottom-0 left-0 h-1 bg-black/10 w-full">
          <div 
            className={cn("h-full transition-all duration-300 ease-linear", style.progress)}
            style={{ 
              animation: `shrink ${duration}ms linear forwards`,
            }}
          />
        </div>
      )}

      {/* Content */}
      <div className="flex items-start gap-3 p-4">
        <Icon className={cn("h-5 w-5 flex-shrink-0 mt-0.5", style.icon)} />
        
        <div className="flex-1 min-w-0">
          {title && (
            <div className={cn("font-semibold text-sm", style.text)}>
              {title}
            </div>
          )}
          {message && (
            <div className={cn("text-sm opacity-90 mt-1", style.text)}>
              {message}
            </div>
          )}
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className={cn(
              "flex-shrink-0 rounded-md p-1 transition-colors hover:bg-white/20",
              style.icon
            )}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
        
        @keyframes slideInFromRight {
          from { 
            transform: translateX(100%); 
            opacity: 0; 
          }
          to { 
            transform: translateX(0); 
            opacity: 1; 
          }
        }
      `}</style>
    </div>
  )
}

export default Toast
