'use client'

import { useState } from 'react'
import PhoneAgent from './components/PhoneAgent'
import RestaurantConfig from './components/RestaurantConfig'

export default function Home() {
  const [config, setConfig] = useState({
    restaurantName: 'The Golden Fork',
    cuisineType: 'Italian & Mediterranean',
    address: '123 Main Street, Downtown, CA 94102',
    phoneNumber: '(555) 123-4567',
    openingHours: 'Monday-Friday: 11:00 AM - 10:00 PM\nSaturday-Sunday: 10:00 AM - 11:00 PM',
    closedDays: 'None - Open 7 days a week',
  })

  const [showConfig, setShowConfig] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            🍽️ Restaurant AI Phone Agent
          </h1>
          <p className="text-gray-300 text-lg">
            Professional AI-powered phone assistant for restaurants
          </p>
          <button
            onClick={() => setShowConfig(!showConfig)}
            className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            {showConfig ? 'Hide' : 'Show'} Restaurant Settings
          </button>
        </header>

        {showConfig && (
          <div className="mb-8">
            <RestaurantConfig config={config} setConfig={setConfig} />
          </div>
        )}

        <PhoneAgent config={config} />
      </div>
    </main>
  )
}
