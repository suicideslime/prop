import React from 'react'
import { useRouter } from 'next/router'
function NoBooking() {
  const router = useRouter()
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Properties</h1>
            <p className="mt-2 text-gray-600">
              Manage your properties and view their performance
            </p>
          </div>
          <button
            onClick={() => router.push('/home/host/properties/new')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add New Property
          </button>
        </div>
      </div>
    </div>
  )
}

export default NoBooking