import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useLanguageStore } from '../../stores/languageStore'
import { cn } from '../../lib/utils'
import {
  LayoutDashboard,
  Users,
  Building2,
  Briefcase,
  FileText,
  Calendar,
  GraduationCap,
  BookOpen,
  Award,
  Tag,
  ClipboardList,
  HelpCircle,
  UserCheck,
  FileSpreadsheet,
  MessageSquare,
  FileQuestion,
  Send,
  Paperclip,
  Star,
  Megaphone,
  MapPin,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const navigationItems = [
  { name: 'dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'users', icon: Users, path: '/users' },
  { name: 'companies', icon: Building2, path: '/companies' },
  { name: 'jobs', icon: Briefcase, path: '/jobs' },
  { name: 'functional_areas', icon: FileText, path: '/functional-areas' },
  { name: 'contract_types', icon: Calendar, path: '/contract-types' },
  { name: 'experience_levels', icon: Award, path: '/experience-levels' },
  { name: 'genders', icon: Users, path: '/genders' },
  { name: 'categories', icon: Tag, path: '/categories' },
  { name: 'job_types', icon: Briefcase, path: '/job-types' },
  { name: 'applications', icon: ClipboardList, path: '/applications' },
  { name: 'job_seeker_profiles', icon: UserCheck, path: '/job-seeker-profiles' },
  { name: 'experiences', icon: Award, path: '/experiences' },
  { name: 'educations', icon: GraduationCap, path: '/educations' },
  { name: 'skills', icon: BookOpen, path: '/skills' },
  { name: 'job_seeker_skills', icon: Award, path: '/job-seeker-skills' },
  { name: 'featured_job_payments', icon: Star, path: '/featured-job-payments' },
  { name: 'tags', icon: Tag, path: '/tags' },
  { name: 'job_tags', icon: Tag, path: '/job-tags' },
  { name: 'tests', icon: HelpCircle, path: '/tests' },
  { name: 'test_questions', icon: FileQuestion, path: '/test-questions' },
  { name: 'test_options', icon: ClipboardList, path: '/test-options' },
  { name: 'test_results', icon: FileSpreadsheet, path: '/test-results' },
  { name: 'test_result_answers', icon: FileSpreadsheet, path: '/test-result-answers' },
  { name: 'mentors', icon: Users, path: '/mentors' },
  { name: 'mentor_sessions', icon: MessageSquare, path: '/mentor-sessions' },
  { name: 'resumes', icon: FileText, path: '/resumes' },
  { name: 'rfps', icon: Send, path: '/rfps' },
  { name: 'rfp_attachments', icon: Paperclip, path: '/rfp-attachments' },
  { name: 'rfp_questions', icon: FileQuestion, path: '/rfp-questions' },
  { name: 'rfp_proposals', icon: Send, path: '/rfp-proposals' },
  { name: 'rfp_proposal_attachments', icon: Paperclip, path: '/rfp-proposal-attachments' },
  { name: 'rfp_reviews', icon: Star, path: '/rfp-reviews' },
  { name: 'advertisements', icon: Megaphone, path: '/advertisements' },
  { name: 'advertisement_positions', icon: MapPin, path: '/advertisement-positions' },
  { name: 'advertisement_position_assignment', icon: Settings, path: '/advertisement-position-assignments' },
]

const Sidebar = ({ isCollapsed, toggleCollapse }) => {
  const { t } = useTranslation()
  const { direction } = useLanguageStore()
  const location = useLocation()
  const isRTL = direction === 'rtl'

  return (
    <div className={cn(
      "flex flex-col bg-background border-r transition-all duration-300 shadow-lg h-full",
      isCollapsed ? "w-16" : "w-64",
      // RTL border handling
      isRTL ? "border-l border-r-0" : "border-r border-l-0"
    )}>
      {/* Header */}
      <div className={cn(
        "flex items-center p-4 border-b bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900",
        isRTL ? "justify-between" : "justify-between"
      )}>
        {!isCollapsed && (
          <h2 className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            {t('common.dashboard')}
          </h2>
        )}
        <button
          onClick={toggleCollapse}
          className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 border border-gray-200 dark:border-gray-700"
        >
          {isCollapsed ? (
            isRTL ? <ChevronLeft size={16} /> : <ChevronRight size={16} />
          ) : (
            isRTL ? <ChevronRight size={16} /> : <ChevronLeft size={16} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-2">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={cn(
                    "group flex items-center px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden",
                    isActive
                      ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg transform scale-105"
                      : "text-muted-foreground hover:text-foreground hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 dark:hover:from-gray-800 dark:hover:to-gray-700 hover:shadow-md hover:transform hover:scale-105"
                  )}
                >
                  {/* Hover background effect */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                  )}
                  
                  {/* Icon with modern styling */}
                  <div className={cn(
                    "relative z-10 flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-300",
                    isActive
                      ? "bg-white/20 backdrop-blur-sm"
                      : "group-hover:bg-gradient-to-r group-hover:from-blue-500/20 group-hover:to-indigo-500/20 group-hover:backdrop-blur-sm"
                  )}>
                    <Icon size={18} className="flex-shrink-0" />
                  </div>
                  
                  {/* Text with modern styling */}
                  {!isCollapsed && (
                    <span className={cn(
                      "relative z-10 group-hover:font-semibold transition-all duration-300",
                      isRTL ? "mr-3" : "ml-3"
                    )}>
                      {t(`navigation.${item.name}`)}
                    </span>
                  )}
                  
                  {/* Shiny hover effect */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 -translate-x-full group-hover:translate-x-full"></div>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar

