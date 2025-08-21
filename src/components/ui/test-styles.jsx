import React from 'react'

const TestStyles = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Tailwind CSS Test
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Primary Colors
            </h2>
            <div className="space-y-2">
              <div className="h-8 bg-blue-500 rounded"></div>
              <div className="h-8 bg-green-500 rounded"></div>
              <div className="h-8 bg-red-500 rounded"></div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Buttons
            </h2>
            <div className="space-y-2">
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded">
                Primary Button
              </button>
              <button className="w-full bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded">
                Secondary Button
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Typography
            </h2>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 dark:text-gray-400">Small text</p>
              <p className="text-base text-gray-700 dark:text-gray-300">Base text</p>
              <p className="text-lg font-medium text-gray-900 dark:text-white">Large text</p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Custom CSS Variables Test
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="h-16 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-medium">Primary</span>
            </div>
            <div className="h-16 bg-secondary rounded flex items-center justify-center">
              <span className="text-secondary-foreground font-medium">Secondary</span>
            </div>
            <div className="h-16 bg-accent rounded flex items-center justify-center">
              <span className="text-accent-foreground font-medium">Accent</span>
            </div>
            <div className="h-16 bg-destructive rounded flex items-center justify-center">
              <span className="text-destructive-foreground font-medium">Destructive</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestStyles
