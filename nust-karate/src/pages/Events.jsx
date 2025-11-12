import React from 'react'
import Hero from '../components/Hero'
import EventCard from '../components/EventCard'
import { events } from '../assets/data/events'

const Events = () => {
  return (
    <div>
      <Hero 
        title="Events & Competitions"
        subtitle="Stay updated with our upcoming events, workshops, and tournaments"
        showButtons={false}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't miss out on our exciting lineup of events throughout the year
            </p>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          {/* Past Events Notice */}
          <div className="mt-16 text-center">
            <div className="bg-gray-100 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Past Events Archive
              </h3>
              <p className="text-gray-700 mb-4">
                Looking for information about previous events? Check out our event archives 
                with photos, results, and highlights from past competitions and workshops.
              </p>
              <button className="btn-secondary">
                View Event Archives
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Events