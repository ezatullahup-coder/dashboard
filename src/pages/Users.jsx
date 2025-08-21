import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '../components/ui/button'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { useToast } from '../contexts/ToastContext'
import DeleteConfirmationModal from '../components/ui/delete-confirmation-modal'
import DataTable from '../components/ui/data-table'

// Mock data for demo
const mockUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    status: 'active',
    role: 'admin',
    created_at: '2024-01-15T10:30:00Z',
    last_login: '2024-03-15T14:30:00Z',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    status: 'active',
    role: 'user',
    created_at: '2024-01-20T14:45:00Z',
    last_login: '2024-03-14T09:15:00Z',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    status: 'inactive',
    role: 'user',
    created_at: '2024-02-01T09:15:00Z',
    last_login: '2024-02-28T16:45:00Z',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice@example.com',
    status: 'active',
    role: 'moderator',
    created_at: '2024-02-10T16:20:00Z',
    last_login: '2024-03-15T11:20:00Z',
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie@example.com',
    status: 'active',
    role: 'user',
    created_at: '2024-02-15T12:10:00Z',
    last_login: '2024-03-13T13:25:00Z',
  },
  {
    id: 6,
    name: 'Diana Prince',
    email: 'diana@example.com',
    status: 'inactive',
    role: 'user',
    created_at: '2024-02-20T08:30:00Z',
    last_login: '2024-02-25T10:15:00Z',
  },
]

const Users = () => {
  const { t } = useTranslation()
  const { success, error } = useToast()
  const queryClient = useQueryClient()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [deletingUser, setDeletingUser] = useState(null)
  const [users, setUsers] = useState(mockUsers)

  // Mock query for users
  const { isLoading, error: queryError } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      return users
    },
  })

  // Mock create user mutation
  const createUserMutation = useMutation({
    mutationFn: async (userData) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      const newUser = {
        id: Date.now(),
        ...userData,
        created_at: new Date().toISOString(),
        last_login: null,
      }
      setUsers(prev => [...prev, newUser])
      return newUser
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['users'])
      setIsCreateModalOpen(false)
      success(t('crud.create_success'), t('crud.user_created_successfully'))
    },
    onError: (err) => {
      error(t('common.error'), err.response?.data?.message || t('crud.create_error'))
    },
  })

  // Mock update user mutation
  const updateUserMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      setUsers(prev => prev.map(user => 
        user.id === id ? { ...user, ...data } : user
      ))
      return { id, data }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['users'])
      setEditingUser(null)
      success(t('crud.update_success'), t('crud.user_updated_successfully'))
    },
    onError: (err) => {
      error(t('common.error'), err.response?.data?.message || t('crud.update_error'))
    },
  })

  // Mock delete user mutation
  const deleteUserMutation = useMutation({
    mutationFn: async (id) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      setUsers(prev => prev.filter(user => user.id !== id))
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['users'])
      setDeletingUser(null)
      success(t('crud.delete_success'), t('crud.user_deleted_successfully'))
    },
    onError: (err) => {
      error(t('common.error'), err.response?.data?.message || t('crud.delete_error'))
    },
  })

  // Mock bulk delete mutation
  const bulkDeleteMutation = useMutation({
    mutationFn: async (ids) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      setUsers(prev => prev.filter(user => !ids.includes(user.id)))
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['users'])
      success(t('crud.delete_success'), `${t('crud.users_deleted_successfully')}`)
    },
    onError: (err) => {
      error(t('common.error'), err.response?.data?.message || t('crud.delete_error'))
    },
  })

  // Table columns configuration
  const columns = [
    {
      key: 'name',
      header: t('common.name'),
      sortable: true,
      filterable: true,
      render: (value, row) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
            <span className="text-white text-sm font-medium">
              {value.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-muted-foreground">ID: {row.id}</div>
          </div>
        </div>
      )
    },
    {
      key: 'email',
      header: t('common.email'),
      sortable: true,
      filterable: true,
      render: (value) => (
        <div className="flex items-center space-x-2">
          <span className="text-blue-600 dark:text-blue-400">{value}</span>
        </div>
      )
    },
    {
      key: 'role',
      header: t('common.role'),
      sortable: true,
      filterable: true,
      render: (value) => {
        const roleColors = {
          admin: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
          moderator: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
          user: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
        }
        return (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleColors[value] || roleColors.user}`}>
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </span>
        )
      }
    },
    {
      key: 'status',
      header: t('common.status'),
      sortable: true,
      filterable: true,
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'active' 
            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
            : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    },
    {
      key: 'created_at',
      header: t('common.created_at'),
      sortable: true,
      filterable: false,
      render: (value) => (
        <div className="text-sm">
          <div className="font-medium">{new Date(value).toLocaleDateString()}</div>
          <div className="text-muted-foreground">{new Date(value).toLocaleTimeString()}</div>
        </div>
      )
    },
    {
      key: 'last_login',
      header: t('common.last_login'),
      sortable: true,
      filterable: false,
      render: (value) => (
        <div className="text-sm">
          {value ? (
            <>
              <div className="font-medium">{new Date(value).toLocaleDateString()}</div>
              <div className="text-muted-foreground">{new Date(value).toLocaleTimeString()}</div>
            </>
          ) : (
            <span className="text-muted-foreground italic">Never</span>
          )}
        </div>
      )
    }
  ]

  if (queryError) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-red-600 dark:text-red-400">{t('common.error')}</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
          {t('navigation.users')}
        </h1>
        <p className="text-muted-foreground dark:text-gray-300">
          Manage all users in the system with advanced filtering, sorting, and bulk operations
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end">
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus size={16} className="mr-2" />
          {t('crud.create_new')}
        </Button>
      </div>

      {/* Advanced Data Table */}
      <DataTable
        data={users}
        columns={columns}
        title={t('navigation.users')}
        description="User management system"
        searchable={true}
        sortable={true}
        filterable={true}
        exportable={true}
        importable={false}
        pagination={true}
        pageSize={10}
        pageSizeOptions={[5, 10, 20, 50]}
        onRowEdit={(user) => setEditingUser(user)}
        onRowDelete={(user) => setDeletingUser(user)}
        onBulkDelete={(ids) => bulkDeleteMutation.mutate(ids)}
        loading={isLoading}
        emptyMessage={t('crud.no_items_found')}
      />

      {/* Create/Edit Modal */}
      {(isCreateModalOpen || editingUser) && (
        <UserModal
          user={editingUser}
          onClose={() => {
            setIsCreateModalOpen(false)
            setEditingUser(null)
          }}
          onSubmit={(data) => {
            if (editingUser) {
              updateUserMutation.mutate({ id: editingUser.id, data })
            } else {
              createUserMutation.mutate(data)
            }
          }}
          isLoading={createUserMutation.isPending || updateUserMutation.isPending}
        />
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={!!deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={() => deleteUserMutation.mutate(deletingUser?.id)}
        itemName={deletingUser?.name}
        isLoading={deleteUserMutation.isPending}
        title={t('crud.delete_user')}
        message={t('crud.delete_user_confirmation')}
      />
    </div>
  )
}

// User Modal Component
const UserModal = ({ user, onClose, onSubmit, isLoading }) => {
  const { t } = useTranslation()
  const { error } = useToast()
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    role: user?.role || 'user',
    status: user?.status || 'active',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = { ...formData }
    if (!user) {
      // Only include password for new users
      if (!data.password) {
        error(t('common.error'), 'Password is required for new users')
        return
      }
    } else {
      // Remove password if not changed for existing users
      if (!data.password) {
        delete data.password
      }
    }
    onSubmit(data)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div 
        className="bg-background dark:bg-gray-900 p-6 rounded-xl w-full max-w-md border-0 shadow-2xl dark:border-gray-700"
        style={{
          animation: 'zoomIn 0.2s ease-out'
        }}
      >
        <h2 className="text-xl font-semibold mb-4 dark:text-gray-100">
          {user ? t('crud.edit_item') : t('crud.create_new')} {t('navigation.users').slice(0, -1)}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">{t('common.name')}</label>
            <input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">{t('common.email')}</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">
              {user ? 'New Password (leave blank to keep current)' : t('auth.password')}
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required={!user}
              className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">{t('common.role')}</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            >
              <option value="user">User</option>
              <option value="moderator">Moderator</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">{t('common.status')}</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            >
              <option value="active">{t('common.active')}</option>
              <option value="inactive">{t('common.inactive')}</option>
            </select>
          </div>
          <div className="flex space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? t('common.loading') : t('common.save')}
            </Button>
          </div>
        </form>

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

export default Users

