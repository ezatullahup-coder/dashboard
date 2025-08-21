import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import i18n from '../i18n'

export const useLanguageStore = create(
  persist(
    (set, get) => ({
      language: 'en',
      direction: 'ltr',
      
      // Initialize function to set proper direction on app start
      initialize: () => {
        const state = get()
        
        // Both Dari (Persian) and Pashto are RTL, English is LTR
        const direction = (state.language === 'ps' || state.language === 'dr') ? 'rtl' : 'ltr'
        
        // Update document attributes
        document.documentElement.dir = direction
        document.documentElement.lang = state.language
        
        // Update i18n language
        i18n.changeLanguage(state.language)
        
        // Update store if direction changed
        if (state.direction !== direction) {
          set({ direction })
        }
      },
      
      setLanguage: (language) => {
        // Both Dari (Persian) and Pashto are RTL, English is LTR
        const direction = (language === 'ps' || language === 'dr') ? 'rtl' : 'ltr'
        
        // Update Zustand store
        set({ language, direction })
        
        // Update document attributes
        document.documentElement.dir = direction
        document.documentElement.lang = language
        
        // Update i18n language
        i18n.changeLanguage(language)
      },
      
      toggleDirection: () => {
        set((state) => {
          const newDirection = state.direction === 'ltr' ? 'rtl' : 'ltr'
          // When toggling to RTL, prefer Pashto, when toggling to LTR, use English
          const newLanguage = newDirection === 'rtl' ? 'ps' : 'en'
          
          // Update document attributes
          document.documentElement.dir = newDirection
          document.documentElement.lang = newLanguage
          
          // Update i18n language
          i18n.changeLanguage(newLanguage)
          
          return { direction: newDirection, language: newLanguage }
        })
      },
    }),
    { 
      name: 'language-storage',
      // Custom serialize/deserialize to ensure proper initialization
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Initialize direction and document attributes after rehydration
          // Use a small delay to ensure DOM is ready
          setTimeout(() => {
            state.initialize()
          }, 100)
        }
      }
    }
  )
)

