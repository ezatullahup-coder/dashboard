import React from 'react'
import { AlertTriangle, Loader2 } from 'lucide-react'
import { Button } from './button'
import { useTranslation } from 'react-i18next'

const DeleteConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title,
  message,
  itemName,
  isLoading = false,
  confirmText,
  cancelText,
  className = '',
  ...props 
}) => {
  const { t } = useTranslation()

  if (!isOpen) return null

  const defaultTitle = title || t('common.confirm_delete')
  const defaultMessage = message || t('crud.delete_confirmation')
  const defaultConfirmText = confirmText || t('common.delete')
  const defaultCancelText = cancelText || t('common.cancel')

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div 
        className={cn(
          "bg-background dark:bg-gray-900 p-6 rounded-xl w-full max-w-md border-0 shadow-2xl dark:border-gray-700",
          "transform scale-100 opacity-100",
          className
        )}
        style={{
          animation: 'zoomIn 0.2s ease-out'
        }}
        {...props}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
            <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold dark:text-gray-100">
              {defaultTitle}
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="mb-6">
          <p className="text-muted-foreground dark:text-gray-300 leading-relaxed">
            {defaultMessage}
            {itemName && (
              <span className="font-semibold text-foreground dark:text-white">
                "{itemName}"?
              </span>
            )}
          </p>
          <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-700 dark:text-red-300">
              {t('common.delete_warning')}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <Button 
            variant="outline" 
            onClick={onClose}
            disabled={isLoading}
            className="min-w-[80px]"
          >
            {defaultCancelText}
          </Button>
          <Button 
            variant="destructive" 
            onClick={onConfirm}
            disabled={isLoading}
            className="min-w-[80px] bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                {t('common.loading')}
              </>
            ) : (
              defaultConfirmText
            )}
          </Button>
        </div>

        <style jsx>{`
          @keyframes zoomIn {
            from { 
              transform: scale(0.95); 
              opacity: 0; 
            }
            to { 
              transform: scale(1); 
              opacity: 1; 
            }
          }
        `}</style>
      </div>
    </div>
  )
}

// Helper function for className concatenation
const cn = (...classes) => classes.filter(Boolean).join(' ')

export default DeleteConfirmationModal
