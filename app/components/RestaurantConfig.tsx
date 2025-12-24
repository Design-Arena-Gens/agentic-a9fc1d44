interface RestaurantConfigProps {
  config: {
    restaurantName: string
    cuisineType: string
    address: string
    phoneNumber: string
    openingHours: string
    closedDays: string
  }
  setConfig: (config: any) => void
}

export default function RestaurantConfig({ config, setConfig }: RestaurantConfigProps) {
  const handleChange = (field: string, value: string) => {
    setConfig({ ...config, [field]: value })
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-6">Restaurant Configuration</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white mb-2 font-medium">Restaurant Name</label>
          <input
            type="text"
            value={config.restaurantName}
            onChange={(e) => handleChange('restaurantName', e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:border-purple-400"
            placeholder="e.g., The Golden Fork"
          />
        </div>

        <div>
          <label className="block text-white mb-2 font-medium">Cuisine Type</label>
          <input
            type="text"
            value={config.cuisineType}
            onChange={(e) => handleChange('cuisineType', e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:border-purple-400"
            placeholder="e.g., Italian & Mediterranean"
          />
        </div>

        <div>
          <label className="block text-white mb-2 font-medium">Address</label>
          <input
            type="text"
            value={config.address}
            onChange={(e) => handleChange('address', e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:border-purple-400"
            placeholder="e.g., 123 Main Street, CA"
          />
        </div>

        <div>
          <label className="block text-white mb-2 font-medium">Phone Number</label>
          <input
            type="text"
            value={config.phoneNumber}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:border-purple-400"
            placeholder="e.g., (555) 123-4567"
          />
        </div>

        <div>
          <label className="block text-white mb-2 font-medium">Opening Hours</label>
          <textarea
            value={config.openingHours}
            onChange={(e) => handleChange('openingHours', e.target.value)}
            rows={3}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:border-purple-400"
            placeholder="e.g., Mon-Fri: 11am-10pm"
          />
        </div>

        <div>
          <label className="block text-white mb-2 font-medium">Closed Days</label>
          <input
            type="text"
            value={config.closedDays}
            onChange={(e) => handleChange('closedDays', e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:border-purple-400"
            placeholder="e.g., None or Closed on Mondays"
          />
        </div>
      </div>
    </div>
  )
}
