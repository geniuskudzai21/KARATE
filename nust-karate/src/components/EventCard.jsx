import React from 'react'

const EventCard = ({ event }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
      <div className="h-48 bg-gray-300 relative">
        {/* Placeholder for event image */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
          <span className="text-white text-lg font-semibold">Event Image</span>
        </div>
        <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {event.category}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600">
            <span className="mr-2">📅</span>
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <span className="mr-2">⏰</span>
            <span>{event.time}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <span className="mr-2">📍</span>
            <span>{event.location}</span>
          </div>
        </div>
        <p className="text-gray-700 mb-4 line-clamp-2">{event.description}</p>
        <button className="btn-primary w-full">
          Register Now
        </button>
      </div>
    </div>
  )
}

export default EventCard