import React from 'react'
import { Badge } from './badge'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'

// Example column configurations for different table types
export const tableExamples = {
  // Users table configuration
  users: {
    columns: [
      {
        key: 'name',
        header: 'Name',
        sortable: true,
        filterable: true,
        render: (value, row) => (
          <div className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={row.avatar} />
              <AvatarFallback>{value.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{value}</div>
              <div className="text-sm text-muted-foreground">ID: {row.id}</div>
            </div>
          </div>
        )
      },
      {
        key: 'email',
        header: 'Email',
        sortable: true,
        filterable: true,
        render: (value) => (
          <span className="text-blue-600 dark:text-blue-400">{value}</span>
        )
      },
      {
        key: 'role',
        header: 'Role',
        sortable: true,
        filterable: true,
        render: (value) => {
          const roleColors = {
            admin: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
            moderator: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
            user: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
          }
          return (
            <Badge className={roleColors[value] || roleColors.user}>
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </Badge>
          )
        }
      },
      {
        key: 'status',
        header: 'Status',
        sortable: true,
        filterable: true,
        render: (value) => (
          <Badge variant={value === 'active' ? 'default' : 'secondary'}>
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </Badge>
        )
      },
      {
        key: 'created_at',
        header: 'Created At',
        sortable: true,
        filterable: false,
        render: (value) => (
          <div className="text-sm">
            <div className="font-medium">{new Date(value).toLocaleDateString()}</div>
            <div className="text-muted-foreground">{new Date(value).toLocaleTimeString()}</div>
          </div>
        )
      }
    ]
  },

  // Products table configuration
  products: {
    columns: [
      {
        key: 'name',
        header: 'Product Name',
        sortable: true,
        filterable: true,
        render: (value, row) => (
          <div className="flex items-center space-x-3">
            <img 
              src={row.image} 
              alt={value} 
              className="h-10 w-10 rounded object-cover"
            />
            <div>
              <div className="font-medium">{value}</div>
              <div className="text-sm text-muted-foreground">SKU: {row.sku}</div>
            </div>
          </div>
        )
      },
      {
        key: 'category',
        header: 'Category',
        sortable: true,
        filterable: true,
        render: (value) => (
          <Badge variant="outline">{value}</Badge>
        )
      },
      {
        key: 'price',
        header: 'Price',
        sortable: true,
        filterable: false,
        render: (value) => (
          <span className="font-medium">${value.toFixed(2)}</span>
        )
      },
      {
        key: 'stock',
        header: 'Stock',
        sortable: true,
        filterable: false,
        render: (value) => (
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              value > 10 ? 'bg-green-500' : value > 0 ? 'bg-yellow-500' : 'bg-red-500'
            }`} />
            <span className={value === 0 ? 'text-red-600' : ''}>
              {value} units
            </span>
          </div>
        )
      },
      {
        key: 'status',
        header: 'Status',
        sortable: true,
        filterable: true,
        render: (value) => {
          const statusConfig = {
            active: { color: 'bg-green-100 text-green-800', text: 'Active' },
            inactive: { color: 'bg-gray-100 text-gray-800', text: 'Inactive' },
            draft: { color: 'bg-yellow-100 text-yellow-800', text: 'Draft' },
            archived: { color: 'bg-red-100 text-red-800', text: 'Archived' }
          }
          const config = statusConfig[value] || statusConfig.inactive
          return (
            <Badge className={config.color}>{config.text}</Badge>
          )
        }
      }
    ]
  },

  // Orders table configuration
  orders: {
    columns: [
      {
        key: 'order_id',
        header: 'Order ID',
        sortable: true,
        filterable: true,
        render: (value) => (
          <span className="font-mono text-sm bg-muted px-2 py-1 rounded">
            #{value}
          </span>
        )
      },
      {
        key: 'customer',
        header: 'Customer',
        sortable: true,
        filterable: true,
        render: (value, row) => (
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-muted-foreground">{row.customer_email}</div>
          </div>
        )
      },
      {
        key: 'total',
        header: 'Total',
        sortable: true,
        filterable: false,
        render: (value) => (
          <span className="font-medium text-lg">${value.toFixed(2)}</span>
        )
      },
      {
        key: 'status',
        header: 'Status',
        sortable: true,
        filterable: true,
        render: (value) => {
          const statusConfig = {
            pending: { color: 'bg-yellow-100 text-yellow-800', text: 'Pending' },
            processing: { color: 'bg-blue-100 text-blue-800', text: 'Processing' },
            shipped: { color: 'bg-purple-100 text-purple-800', text: 'Shipped' },
            delivered: { color: 'bg-green-100 text-green-800', text: 'Delivered' },
            cancelled: { color: 'bg-red-100 text-red-800', text: 'Cancelled' }
          }
          const config = statusConfig[value] || statusConfig.pending
          return (
            <Badge className={config.color}>{config.text}</Badge>
          )
        }
      },
      {
        key: 'created_at',
        header: 'Order Date',
        sortable: true,
        filterable: false,
        render: (value) => (
          <div className="text-sm">
            <div className="font-medium">{new Date(value).toLocaleDateString()}</div>
            <div className="text-muted-foreground">{new Date(value).toLocaleTimeString()}</div>
          </div>
        )
      }
    ]
  },

  // Jobs table configuration
  jobs: {
    columns: [
      {
        key: 'title',
        header: 'Job Title',
        sortable: true,
        filterable: true,
        render: (value, row) => (
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-muted-foreground">{row.company}</div>
          </div>
        )
      },
      {
        key: 'location',
        header: 'Location',
        sortable: true,
        filterable: true,
        render: (value) => (
          <div className="flex items-center space-x-2">
            <span>📍</span>
            <span>{value}</span>
          </div>
        )
      },
      {
        key: 'type',
        header: 'Type',
        sortable: true,
        filterable: true,
        render: (value) => {
          const typeConfig = {
            fulltime: { color: 'bg-blue-100 text-blue-800', text: 'Full Time' },
            parttime: { color: 'bg-green-100 text-green-800', text: 'Part Time' },
            contract: { color: 'bg-purple-100 text-purple-800', text: 'Contract' },
            freelance: { color: 'bg-orange-100 text-orange-800', text: 'Freelance' }
          }
          const config = typeConfig[value] || typeConfig.fulltime
          return (
            <Badge className={config.color}>{config.text}</Badge>
          )
        }
      },
      {
        key: 'salary',
        header: 'Salary',
        sortable: true,
        filterable: false,
        render: (value) => (
          <span className="font-medium">
            {value.min ? `$${value.min}k - $${value.max}k` : 'Not specified'}
          </span>
        )
      },
      {
        key: 'status',
        header: 'Status',
        sortable: true,
        filterable: true,
        render: (value) => {
          const statusConfig = {
            active: { color: 'bg-green-100 text-green-800', text: 'Active' },
            paused: { color: 'bg-yellow-100 text-yellow-800', text: 'Paused' },
            closed: { color: 'bg-red-100 text-red-800', text: 'Closed' },
            draft: { color: 'bg-gray-100 text-gray-800', text: 'Draft' }
          }
          const config = statusConfig[value] || statusConfig.draft
          return (
            <Badge className={config.color}>{config.text}</Badge>
          )
        }
      },
      {
        key: 'applications',
        header: 'Applications',
        sortable: true,
        filterable: false,
        render: (value) => (
          <div className="text-center">
            <div className="font-medium">{value}</div>
            <div className="text-xs text-muted-foreground">candidates</div>
          </div>
        )
      }
    ]
  }
}

// Usage examples for different table types
export const usageExamples = {
  // Basic usage
  basic: `
<DataTable
  data={data}
  columns={columns}
  title="My Table"
  description="Table description"
/>
  `,

  // With all features enabled
  full: `
<DataTable
  data={data}
  columns={columns}
  title="Advanced Table"
  description="Full-featured table"
  searchable={true}
  sortable={true}
  filterable={true}
  exportable={true}
  importable={true}
  pagination={true}
  pageSize={20}
  pageSizeOptions={[10, 20, 50, 100]}
  onRowClick={(row) => console.log('Row clicked:', row)}
  onRowEdit={(row) => handleEdit(row)}
  onRowDelete={(row) => handleDelete(row)}
  onBulkDelete={(ids) => handleBulkDelete(ids)}
  onImport={(data) => handleImport(data)}
  loading={isLoading}
  emptyMessage="No data found"
/>
  `,

  // Column configuration
  column: `
const columns = [
  {
    key: 'name',
    header: 'Name',
    sortable: true,
    filterable: true,
    render: (value, row) => (
      <div className="font-medium">{value}</div>
    )
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    filterable: true,
    render: (value) => (
      <Badge variant={value === 'active' ? 'default' : 'secondary'}>
        {value}
      </Badge>
    )
  }
]
  `
}

export default tableExamples
