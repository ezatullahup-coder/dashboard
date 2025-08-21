# DataTable Component

A modern, professional, and fully functional data table component with advanced features for React applications.

## Features

- ✅ **Sorting** - Click column headers to sort data
- ✅ **Filtering** - Advanced filtering with individual column filters
- ✅ **Search** - Global search across all columns
- ✅ **Pagination** - Configurable page sizes and navigation
- ✅ **Export** - Export data to CSV format
- ✅ **Import** - Import data from CSV files
- ✅ **Bulk Operations** - Select multiple rows for bulk actions
- ✅ **Row Actions** - Edit, delete, and custom row actions
- ✅ **Responsive** - Mobile-friendly design
- ✅ **Customizable** - Highly configurable columns and rendering
- ✅ **Loading States** - Built-in loading indicators
- ✅ **Empty States** - Customizable empty state messages

## Basic Usage

```jsx
import DataTable from './components/ui/data-table'

const MyComponent = () => {
  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'status', header: 'Status' }
  ]

  const data = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'inactive' }
  ]

  return (
    <DataTable
      data={data}
      columns={columns}
      title="Users"
      description="User management system"
    />
  )
}
```

## Advanced Usage

```jsx
<DataTable
  data={users}
  columns={columns}
  title="Advanced Users Table"
  description="Full-featured user management"
  searchable={true}
  sortable={true}
  filterable={true}
  exportable={true}
  importable={true}
  pagination={true}
  pageSize={20}
  pageSizeOptions={[10, 20, 50, 100]}
  onRowClick={(row) => handleRowClick(row)}
  onRowEdit={(row) => handleEdit(row)}
  onRowDelete={(row) => handleDelete(row)}
  onBulkDelete={(ids) => handleBulkDelete(ids)}
  onImport={(data) => handleImport(data)}
  loading={isLoading}
  emptyMessage="No users found"
/>
```

## Column Configuration

### Basic Column
```jsx
{
  key: 'name',
  header: 'Name',
  sortable: true,
  filterable: true
}
```

### Advanced Column with Custom Rendering
```jsx
{
  key: 'status',
  header: 'Status',
  sortable: true,
  filterable: true,
  render: (value, row) => (
    <Badge variant={value === 'active' ? 'default' : 'secondary'}>
      {value}
    </Badge>
  )
}
```

### Column Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `key` | string | required | Unique identifier for the column |
| `header` | string | required | Display name for the column header |
| `sortable` | boolean | true | Whether the column can be sorted |
| `filterable` | boolean | true | Whether the column can be filtered |
| `render` | function | undefined | Custom render function for cell content |
| `className` | string | undefined | Additional CSS classes for the column |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | array | [] | Array of data objects to display |
| `columns` | array | [] | Column configuration array |
| `title` | string | '' | Table title displayed in header |
| `description` | string | '' | Table description displayed in header |
| `searchable` | boolean | true | Enable global search functionality |
| `sortable` | boolean | true | Enable column sorting |
| `filterable` | boolean | true | Enable column filtering |
| `exportable` | boolean | true | Enable data export functionality |
| `importable` | boolean | false | Enable data import functionality |
| `pagination` | boolean | true | Enable pagination |
| `pageSize` | number | 10 | Default page size |
| `pageSizeOptions` | array | [5, 10, 20, 50, 100] | Available page size options |
| `onRowClick` | function | undefined | Callback when a row is clicked |
| `onRowEdit` | function | undefined | Callback when edit button is clicked |
| `onRowDelete` | function | undefined | Callback when delete button is clicked |
| `onBulkDelete` | function | undefined | Callback for bulk delete operations |
| `onImport` | function | undefined | Callback for data import |
| `loading` | boolean | false | Show loading state |
| `emptyMessage` | string | 'No data available' | Message when no data is available |
| `className` | string | '' | Additional CSS classes |

## Event Handlers

### Row Click
```jsx
onRowClick={(row) => {
  console.log('Row clicked:', row)
  // Navigate to detail page, open modal, etc.
}}
```

### Row Edit
```jsx
onRowEdit={(row) => {
  setEditingItem(row)
  setIsEditModalOpen(true)
}}
```

### Row Delete
```jsx
onRowDelete={(row) => {
  setDeletingItem(row)
  setIsDeleteModalOpen(true)
}}
```

### Bulk Delete
```jsx
onBulkDelete={(ids) => {
  // ids is an array of selected row IDs
  if (confirm(`Delete ${ids.length} items?`)) {
    deleteItems(ids)
  }
}}
```

### Data Import
```jsx
onImport={(importedData) => {
  // importedData is an array of objects from CSV
  console.log('Imported data:', importedData)
  // Process and save imported data
}}
```

## Styling and Customization

### Custom CSS Classes
```jsx
<DataTable
  className="my-custom-table"
  // ... other props
/>
```

### Custom Column Styling
```jsx
{
  key: 'price',
  header: 'Price',
  className: 'text-right font-mono',
  render: (value) => `$${value.toFixed(2)}`
}
```

### Custom Cell Rendering
```jsx
{
  key: 'avatar',
  header: 'Avatar',
  render: (value, row) => (
    <div className="flex items-center space-x-3">
      <img src={value} alt={row.name} className="w-8 h-8 rounded-full" />
      <span>{row.name}</span>
    </div>
  )
}
```

## Examples for Different Data Types

### Users Table
```jsx
const userColumns = [
  {
    key: 'name',
    header: 'Name',
    render: (value, row) => (
      <div className="flex items-center space-x-3">
        <Avatar>
          <AvatarImage src={row.avatar} />
          <AvatarFallback>{value.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-muted-foreground">{row.email}</div>
        </div>
      </div>
    )
  },
  {
    key: 'role',
    header: 'Role',
    render: (value) => (
      <Badge variant={value === 'admin' ? 'destructive' : 'secondary'}>
        {value}
      </Badge>
    )
  }
]
```

### Products Table
```jsx
const productColumns = [
  {
    key: 'name',
    header: 'Product',
    render: (value, row) => (
      <div className="flex items-center space-x-3">
        <img src={row.image} alt={value} className="w-10 h-10 rounded" />
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-muted-foreground">SKU: {row.sku}</div>
        </div>
      </div>
    )
  },
  {
    key: 'price',
    header: 'Price',
    render: (value) => (
      <span className="font-mono">${value.toFixed(2)}</span>
    )
  }
]
```

## Performance Considerations

- The component uses `useMemo` and `useCallback` for optimal performance
- Large datasets are automatically paginated
- Search and filtering are debounced for better UX
- Consider implementing virtual scrolling for very large datasets (1000+ rows)

## Accessibility Features

- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- High contrast support
- Responsive design for mobile devices

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11+ (with polyfills)
- Mobile browsers

## Dependencies

- React 16.8+
- Lucide React (for icons)
- Tailwind CSS (for styling)
- React i18next (for internationalization)

## Troubleshooting

### Common Issues

1. **Columns not rendering**: Check that `columns` array is properly defined
2. **Sorting not working**: Ensure `sortable={true}` and data has proper values
3. **Filters not working**: Check that `filterable={true}` and column keys match data
4. **Export not working**: Verify that `exportable={true}` and data is not empty

### Performance Tips

1. Use `useMemo` for expensive column render functions
2. Limit the number of filterable columns for large datasets
3. Consider server-side pagination for very large datasets
4. Use `loading={true}` during data fetching operations

## Contributing

This component is designed to be extensible. You can:

1. Add new column types
2. Implement additional export formats
3. Add more filtering options
4. Customize the styling system
5. Add new bulk operations

## License

This component is part of the dashboard project and follows the same license terms.
