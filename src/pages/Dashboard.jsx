import React from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Users, Building2, Briefcase, FileText, TrendingUp, TrendingDown } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const Dashboard = () => {
  const { t } = useTranslation()

  // Sample data for charts
  const chartData = [
    { name: 'Jan', users: 400, jobs: 240, applications: 180 },
    { name: 'Feb', users: 300, jobs: 139, applications: 221 },
    { name: 'Mar', users: 200, jobs: 980, applications: 290 },
    { name: 'Apr', users: 278, jobs: 390, applications: 480 },
    { name: 'May', users: 189, jobs: 480, applications: 380 },
    { name: 'Jun', users: 239, jobs: 380, applications: 430 },
  ]

  const stats = [
    {
      title: t('dashboard.total_users'),
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      darkBgGradient: 'from-blue-950/30 to-blue-900/20',
      iconColor: 'text-blue-600',
      darkIconColor: 'text-blue-400',
      iconBg: 'bg-blue-100',
      darkIconBg: 'bg-blue-900/40',
    },
    {
      title: t('dashboard.total_jobs'),
      value: '1,234',
      change: '+8.2%',
      trend: 'up',
      icon: Briefcase,
      gradient: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100',
      darkBgGradient: 'from-green-950/30 to-green-900/20',
      iconColor: 'text-green-600',
      darkIconColor: 'text-green-400',
      iconBg: 'bg-green-100',
      darkIconBg: 'bg-green-900/40',
    },
    {
      title: t('dashboard.total_companies'),
      value: '456',
      change: '+15.3%',
      trend: 'up',
      icon: Building2,
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      darkBgGradient: 'from-purple-950/30 to-purple-900/20',
      iconColor: 'text-purple-600',
      darkIconColor: 'text-purple-400',
      iconBg: 'bg-purple-100',
      darkIconBg: 'bg-purple-900/40',
    },
    {
      title: t('dashboard.total_applications'),
      value: '3,567',
      change: '-2.1%',
      trend: 'down',
      icon: FileText,
      gradient: 'from-orange-500 to-orange-600',
      bgGradient: 'from-orange-50 to-orange-100',
      darkBgGradient: 'from-orange-950/30 to-orange-900/20',
      iconColor: 'text-orange-600',
      darkIconColor: 'text-orange-400',
      iconBg: 'bg-orange-100',
      darkIconBg: 'bg-orange-900/40',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Demo Mode Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-200 dark:border-blue-800/50 rounded-xl p-4 shadow-sm">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
              <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-200">
              Demo Mode
            </h3>
            <div className="mt-1 text-sm text-blue-700 dark:text-blue-300">
              <p>
                This is a demo dashboard with mock data. All functionality works with simulated API calls.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
          {t('dashboard.welcome')}
        </h1>
        <p className="text-muted-foreground dark:text-gray-300">
          Here's what's happening with your job portal today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className={`group border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${stat.bgGradient} dark:${stat.darkBgGradient} dark:border-gray-800/50`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-100">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.iconBg} dark:${stat.darkIconBg} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`h-4 w-4 ${stat.iconColor} dark:${stat.darkIconColor}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                <div className="flex items-center text-xs text-gray-600 dark:text-gray-300">
                  {stat.trend === 'up' ? (
                    <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600 dark:text-red-400 mr-1" />
                  )}
                  <span className={stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                    {stat.change}
                  </span>
                  <span className="ml-1 text-gray-500 dark:text-gray-400">from last month</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20 dark:border-gray-800/50">
          <CardHeader>
            <CardTitle className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              {t('dashboard.chart_title')}
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Monthly overview of users, jobs, and applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                    color: 'hsl(var(--foreground))',
                  }}
                />
                <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }} />
                <Line type="monotone" dataKey="jobs" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }} />
                <Line type="monotone" dataKey="applications" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 dark:border-gray-800/50">
          <CardHeader>
            <CardTitle className="text-xl font-semibold bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent">
              Applications by Month
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Bar chart showing application trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                    color: 'hsl(var(--foreground))',
                  }}
                />
                <Bar dataKey="applications" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-gray-50/50 to-slate-50/50 dark:from-gray-950/20 dark:to-slate-950/20 dark:border-gray-800/50">
        <CardHeader>
          <CardTitle className="text-xl font-semibold bg-gradient-to-r from-gray-700 to-slate-700 dark:from-gray-200 dark:to-slate-200 bg-clip-text text-transparent">
            {t('dashboard.recent_activities')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'New job posted', company: 'Tech Corp', time: '2 hours ago', color: 'from-blue-500 to-blue-600' },
              { action: 'Application submitted', user: 'John Doe', time: '3 hours ago', color: 'from-green-500 to-green-600' },
              { action: 'Company registered', company: 'Startup Inc', time: '5 hours ago', color: 'from-purple-500 to-purple-600' },
              { action: 'Profile updated', user: 'Jane Smith', time: '1 day ago', color: 'from-orange-500 to-orange-600' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 group">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${activity.color} group-hover:scale-125 transition-transform duration-300`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                    {activity.action}
                    {activity.company && ` by ${activity.company}`}
                    {activity.user && ` by ${activity.user}`}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard

