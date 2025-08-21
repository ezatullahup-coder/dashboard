import React, { useState, useMemo, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight,
  Download,
  Upload,
  Filter,
  X,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Menu
} from 'lucide-react'
import { Button } from './button'
import { Input } from './input'
import { Card, CardContent, CardHeader, CardTitle } from './card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu'

const DataTable = ({
  data = [],
  columns = [],
  title = '',
  description = '',
  searchable = true,
  sortable = true,
  filterable = true,
  exportable = true,
  importable = false,
  pagination = true,
  pageSize = 10,
  pageSizeOptions = [5, 10, 20, 50, 100],
  onRowClick,
  onRowEdit,
  onRowDelete,
  onBulkDelete,
  onImport,
  loading = false,
  emptyMessage = 'No data available',
  className = ''
}) => {
  const { t } = useTranslation()
  
  // State management
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSizeState, setPageSizeState] = useState(pageSize)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [filters, setFilters] = useState({})
  const [selectedRows, setSelectedRows] = useState(new Set())
  const [showFilters, setShowFilters] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  // Memoized filtered and sorted data
  const processedData = useMemo(() => {
    let result = [...data]

    // Apply search
    if (searchTerm) {
      result = result.filter(item =>
        Object.values(item).some(value =>
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== '') {
        result = result.filter(item => {
          const itemValue = item[key]
          if (typeof value === 'string') {
            return String(itemValue).toLowerCase().includes(value.toLowerCase())
          }
          return itemValue === value
        })
      }
    })

    // Apply sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.key]
        const bVal = b[sortConfig.key]
        
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
        return 0
      })
    }

    return result
  }, [data, searchTerm, filters, sortConfig])

  // Pagination
  const totalPages = Math.ceil(processedData.length / pageSizeState)
  const startIndex = (currentPage - 1) * pageSizeState
  const endIndex = startIndex + pageSizeState
  const paginatedData = processedData.slice(startIndex, pageSizeState)

  // Handlers
  const handleSort = useCallback((key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }, [])

  const handleFilter = useCallback((key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
    setCurrentPage(1)
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
    setSearchTerm('')
    setCurrentPage(1)
  }, [])

  const handleExport = useCallback((format = 'csv') => {
    if (format === 'csv') {
      const headers = columns.map(col => col.header).join(',')
      const rows = processedData.map(row =>
        columns.map(col => {
          const value = row[col.key]
          return typeof value === 'string' && value.includes(',') ? `"${value}"` : value
        }).join(',')
      ).join('\n')
      
      const csv = `${headers}\n${rows}`
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title || 'data'}.csv`
      a.click()
      window.URL.revokeObjectURL(url)
    }
  }, [processedData, columns, title])

  const handleImport = useCallback((event) => {
    const file = event.target.files[0]
    if (file && onImport) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const csv = e.target.result
        const lines = csv.split('\n')
        const headers = lines[0].split(',').map(h => h.trim())
        const rows = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))
          const row = {}
          headers.forEach((header, index) => {
            row[header] = values[index]
          })
          return row
        })
        onImport(rows)
      }
      reader.readAsText(file)
    }
  }, [onImport])

  const handleSelectAll = useCallback(() => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set())
    } else {
      setSelectedRows(new Set(paginatedData.map(row => row.id || row.key)))
    }
  }, [selectedRows, paginatedData])

  const handleRowSelect = useCallback((id) => {
    const newSelected = new Set(selectedRows)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedRows(newSelected)
  }, [selectedRows])

  const handleBulkDelete = useCallback(() => {
    if (onBulkDelete && selectedRows.size > 0) {
      onBulkDelete(Array.from(selectedRows))
      setSelectedRows(new Set())
    }
  }, [selectedRows, onBulkDelete])

  // Mobile card view for small screens
  const renderMobileCard = (row) => (
    <div key={row.id || row.key} className="bg-white dark:bg-gray-800 rounded-lg border p-4 mb-4 shadow-sm">
      {/* Row selection checkbox */}
      {(onRowEdit || onRowDelete || onBulkDelete) && (
        <div className="flex items-center justify-between mb-3">
          <input
            type="checkbox"
            checked={selectedRows.has(row.id || row.key)}
            onChange={() => handleRowSelect(row.id || row.key)}
            className="rounded border-gray-300"
          />
          <div className="flex items-center gap-2">
            {onRowEdit && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRowEdit(row)}
                className="p-2"
              >
                <Edit size={16} />
              </Button>
            )}
            {onRowDelete && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRowDelete(row)}
                className="p-2 text-red-600 hover:text-red-700"
              >
                <Trash2 size={16} />
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Card content */}
      <div className="space-y-3">
        {columns.map(col => (
          <div key={col.key} className="flex flex-col">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
              {col.header}
            </span>
            <div className="text-sm">
              {col.render ? col.render(row[col.key], row) : (
                <span className={col.className || ''}>
                  {row[col.key]}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <Card className={`${className}`}>
      <CardHeader className="pb-4">
        <div className="flex flex-col space-y-4">
          {/* Title and Description */}
          <div>
            <CardTitle className="text-xl font-semibold">{title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {description} • {processedData.length} {t('common.entries')}
            </p>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="flex lg:hidden justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden"
            >
              <Menu size={16} className="mr-2" />
              {t('common.menu')}
            </Button>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2">
            {importable && (
              <div className="relative">
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleImport}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Button variant="outline" size="sm">
                  <Upload size={16} className="mr-2" />
                  {t('common.import')}
                </Button>
              </div>
            )}
            
            {exportable && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Download size={16} className="mr-2" />
                    {t('common.export')}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => handleExport('csv')}>
                    Export as CSV
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="lg:hidden mb-6 p-4 bg-muted/50 rounded-lg space-y-4">
            {/* Mobile Actions */}
            <div className="flex flex-col sm:flex-row gap-2">
              {importable && (
                <div className="relative flex-1">
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleImport}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Button variant="outline" size="sm" className="w-full">
                    <Upload size={16} className="mr-2" />
                    {t('common.import')}
                  </Button>
                </div>
              )}
              
              {exportable && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleExport('csv')}
                  className="flex-1"
                >
                  <Download size={16} className="mr-2" />
                  {t('common.export')}
                </Button>
              )}
            </div>

            {/* Mobile Search */}
            {searchable && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                <Input
                  placeholder={t('common.search')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            )}

            {/* Mobile Filters Toggle */}
            {filterable && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="w-full"
              >
                <Filter size={16} className="mr-2" />
                {t('common.filters')}
                {Object.keys(filters).filter(key => filters[key]).length > 0 && (
                  <span className="ml-2 px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                    {Object.keys(filters).filter(key => filters[key]).length}
                  </span>
                )}
              </Button>
            )}
          </div>
        )}

        {/* Desktop Search and Filters */}
        <div className="hidden lg:flex flex-col sm:flex-row gap-4 mb-6">
          {searchable && (
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
              <Input
                placeholder={t('common.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          )}
          
          {filterable && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="shrink-0"
            >
              <Filter size={16} className="mr-2" />
              {t('common.filters')}
              {Object.keys(filters).filter(key => filters[key]).length > 0 && (
                <span className="ml-2 px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                  {Object.keys(filters).filter(key => filters[key]).length}
                </span>
              )}
            </Button>
          )}
          
          {(searchTerm || Object.keys(filters).some(key => filters[key])) && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X size={16} className="mr-2" />
              {t('common.clear')}
            </Button>
          )}
        </div>

        {/* Filters Panel */}
        {showFilters && filterable && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 p-4 bg-muted/50 rounded-lg">
            {columns
              .filter(col => col.filterable !== false)
              .map(col => (
                <div key={col.key}>
                  <label className="block text-sm font-medium mb-2">{col.header}</label>
                  <Input
                    placeholder={`Filter ${col.header}`}
                    value={filters[col.key] || ''}
                    onChange={(e) => handleFilter(col.key, e.target.value)}
                    className="w-full"
                  />
                </div>
              ))}
          </div>
        )}

        {/* Bulk Actions */}
        {selectedRows.size > 0 && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-muted/50 rounded-lg mb-4 gap-3">
            <span className="text-sm text-muted-foreground">
              {selectedRows.size} {t('common.selected')}
            </span>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleBulkDelete}
              className="w-full sm:w-auto"
            >
              {t('common.delete_selected')}
            </Button>
          </div>
        )}

        {/* Mobile Card View */}
        <div className="lg:hidden">
          {loading ? (
            <div className="text-center py-8">
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <span className="ml-2">{t('common.loading')}</span>
              </div>
            </div>
          ) : paginatedData.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {emptyMessage}
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedData.map((row, index) => renderMobileCard(row))}
            </div>
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  {onRowEdit || onRowDelete || onBulkDelete ? (
                    <th className="text-left p-3">
                      <input
                        type="checkbox"
                        checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                        onChange={handleSelectAll}
                        className="rounded border-gray-300"
                      />
                    </th>
                  ) : null}
                  
                  {columns.map(col => (
                    <th key={col.key} className="text-left p-3 font-medium">
                      {sortable && col.sortable !== false ? (
                        <button
                          onClick={() => handleSort(col.key)}
                          className="flex items-center gap-2 hover:text-primary transition-colors"
                        >
                          {col.header}
                          {sortConfig.key === col.key ? (
                            sortConfig.direction === 'asc' ? (
                              <ArrowUp size={16} />
                            ) : (
                              <ArrowDown size={16} />
                            )
                          ) : (
                            <ArrowUpDown size={16} className="text-muted-foreground" />
                          )}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  ))}
                  
                  {(onRowEdit || onRowDelete) && (
                    <th className="text-left p-3 font-medium">{t('common.actions')}</th>
                  )}
                </tr>
              </thead>
              
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={columns.length + (onRowEdit || onRowDelete ? 2 : 1)} className="text-center py-8">
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        <span className="ml-2">{t('common.loading')}</span>
                      </div>
                    </td>
                  </tr>
                ) : paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length + (onRowEdit || onRowDelete ? 2 : 1)} className="text-center py-8 text-muted-foreground">
                      {emptyMessage}
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((row, index) => (
                    <tr
                      key={row.id || row.key || index}
                      className={`border-b hover:bg-muted/50 transition-colors ${
                        onRowClick ? 'cursor-pointer' : ''
                      }`}
                      onClick={() => onRowClick && onRowClick(row)}
                    >
                      {onRowEdit || onRowDelete || onBulkDelete ? (
                        <td className="p-3">
                          <input
                            type="checkbox"
                            checked={selectedRows.has(row.id || row.key)}
                            onChange={() => handleRowSelect(row.id || row.key)}
                            className="rounded border-gray-300"
                            onClick={(e) => e.stopPropagation()}
                          />
                        </td>
                      ) : null}
                      
                      {columns.map(col => (
                        <td key={col.key} className="p-3">
                          {col.render ? col.render(row[col.key], row) : (
                            <span className={col.className || ''}>
                              {row[col.key]}
                            </span>
                          )}
                        </td>
                      ))}
                      
                      {(onRowEdit || onRowDelete) && (
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            {onRowEdit && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onRowEdit(row)
                                }}
                              >
                                <Edit size={14} />
                              </Button>
                            )}
                            
                            {onRowDelete && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onRowDelete(row)
                                }}
                              >
                                <Trash2 size={14} />
                              </Button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {pagination && totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-6 gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {t('common.showing')} {startIndex + 1}-{Math.min(endIndex, processedData.length)} {t('common.of')} {processedData.length}
              </span>
              
              <select
                value={pageSizeState}
                onChange={(e) => {
                  setPageSizeState(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className="border rounded px-2 py-1 text-sm"
              >
                {pageSizeOptions.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center gap-1 sm:gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="p-2 sm:px-3"
              >
                <ChevronsLeft size={16} />
                <span className="hidden sm:inline ml-1">First</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => prev - 1)}
                disabled={currentPage === 1}
                className="p-2 sm:px-3"
              >
                <ChevronLeft size={16} />
                <span className="hidden sm:inline ml-1">Prev</span>
              </Button>
              
              <span className="text-sm text-muted-foreground px-2 text-center min-w-[60px]">
                {currentPage} / {totalPages}
              </span>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => prev + 1)}
                disabled={currentPage === totalPages}
                className="p-2 sm:px-3"
              >
                <span className="hidden sm:inline mr-1">Next</span>
                <ChevronRight size={16} />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="p-2 sm:px-3"
              >
                <span className="hidden sm:inline mr-1">Last</span>
                <ChevronsRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default DataTable
