import React from 'react'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '../../stores/authStore'
import { useThemeStore } from '../../stores/themeStore'
import { useLanguageStore } from '../../stores/languageStore'
import { Button } from '../ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import {
  Bell,
  Sun,
  Moon,
  Globe,
  User,
  Settings,
  LogOut,
  Menu,
} from 'lucide-react'

const Header = ({ toggleSidebar }) => {
  const { t } = useTranslation()
  const { user, logout } = useAuthStore()
  const { theme, toggleTheme } = useThemeStore()
  const { language, direction, setLanguage } = useLanguageStore()

  const handleLogout = () => {
    logout()
  }

  return (
    <header className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 shadow-sm">
      {/* Left side */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="lg:hidden hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-indigo-500/10 hover:shadow-md transition-all duration-300 hover:scale-105"
        >
          <Menu size={20} />
        </Button>
        <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Job Portal Admin
        </h1>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-2">
        {/* Notifications */}
        <Button 
          variant="ghost" 
          size="icon"
          className="hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-indigo-500/10 hover:shadow-md transition-all duration-300 hover:scale-105 relative group"
        >
          <Bell size={20} />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </Button>

        {/* Language Switcher */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="hover:bg-gradient-to-r hover:from-green-500/10 hover:to-emerald-500/10 hover:shadow-md transition-all duration-300 hover:scale-105"
            >
              <Globe size={20} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 border-0 shadow-xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-md">
            <DropdownMenuLabel className="font-semibold text-gray-700 dark:text-gray-300">
              {t('common.language')}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => setLanguage('en')}
              className="hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-indigo-500/10 transition-all duration-200 cursor-pointer"
            >
              <span className="mr-2">🇺🇸</span>
              English
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setLanguage('dr')}
              className="hover:bg-gradient-to-r hover:from-green-500/10 hover:to-emerald-500/10 transition-all duration-200 cursor-pointer"
            >
              <span className="mr-2">🇦🇫</span>
              دری (Dari)
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setLanguage('ps')}
              className="hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 transition-all duration-200 cursor-pointer"
            >
              <span className="mr-2">🇦🇫</span>
              پښتو (Pashto)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Debug Info - Remove this after testing */}
        <div className="hidden md:block text-xs text-gray-500 dark:text-gray-400">
          Lang: {language} | Dir: {direction}
        </div>

        {/* Theme Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleTheme}
          className="hover:bg-gradient-to-r hover:from-yellow-500/10 hover:to-orange-500/10 hover:shadow-md transition-all duration-300 hover:scale-105"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="flex items-center space-x-2 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 hover:shadow-md transition-all duration-300 hover:scale-105"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center shadow-md">
                <User size={16} className="text-white" />
              </div>
              <span className="hidden md:block font-medium">{user?.name || 'Admin'}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 border-0 shadow-xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-md">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-semibold leading-none text-gray-900 dark:text-white">
                  {user?.name || 'Admin User'}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email || 'admin@example.com'}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-indigo-500/10 transition-all duration-200 cursor-pointer">
              <User size={16} className="mr-2" />
              {t('auth.profile')}
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-gradient-to-r hover:from-green-500/10 hover:to-emerald-500/10 transition-all duration-200 cursor-pointer">
              <Settings size={16} className="mr-2" />
              {t('auth.settings')}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleLogout}
              className="hover:bg-gradient-to-r hover:from-red-500/10 hover:to-pink-500/10 transition-all duration-200 cursor-pointer text-red-600 dark:text-red-400"
            >
              <LogOut size={16} className="mr-2" />
              {t('auth.logout')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

export default Header

