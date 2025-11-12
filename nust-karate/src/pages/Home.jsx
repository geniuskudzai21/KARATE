import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import EventCard from '../components/EventCard'
import CoachCard from '../components/CoachCard'
import { events } from '../assets/data/events'
import { coaches } from '../assets/data/coaches'

const Home = () => {
  const featuredEvents = events.slice(0, 3)
  const featuredCoaches = coaches.slice(0, 2)

  return (
    <div>
      <Hero 
        title="NUST Karate Club"
        subtitle="Master the art of karate while building discipline, strength, and character. Join our community of dedicated martial artists."
      />

      {/* Featured Events */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join our exciting events and competitions throughout the year
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/events" className="btn-primary text-lg px-8 py-3">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                About NUST Karate
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                The NUST Karate Club has been fostering excellence in martial arts since 2010. 
                We provide comprehensive training programs for students of all levels, from 
                complete beginners to advanced practitioners.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our certified instructors are dedicated to helping you achieve your personal 
                goals while maintaining the traditional values of karate: respect, discipline, 
                and continuous self-improvement.
              </p>
              <Link to="/about" className="btn-primary text-lg px-8 py-3">
                Learn More About Us
              </Link>
            </div>
            <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center">
              <span className="text-gray-600 text-lg">About Us Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Coaches */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Coaches
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Learn from experienced and certified karate instructors
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {featuredCoaches.map(coach => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/coaches" className="btn-primary text-lg px-8 py-3">
              View All Coaches
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Begin Your Karate Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join the NUST Karate Club today and discover the transformative power of martial arts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition duration-300 text-lg">
              Get Started
            </Link>
            <Link to="/schedule" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition duration-300 text-lg">
              View Schedule
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
