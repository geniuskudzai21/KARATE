import React from 'react'
import Hero from '../components/Hero'
import CoachCard from '../components/CoachCard'
import { coaches } from '../assets/data/coaches'

const Coaches = () => {
  return (
    <div>
      <Hero 
        title="Our Coaches"
        subtitle="Meet our team of experienced and certified karate instructors"
        showButtons={false}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Certified Karate Instructors
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Learn from the best in the field with years of experience and proven track records
            </p>
          </div>

          {/* Coaches Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coaches.map(coach => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </div>

          {/* Become a Coach Section */}
          <div className="mt-16 bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Interested in Joining Our Coaching Team?
              </h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                We're always looking for passionate and qualified karate instructors to 
                join our team. If you have the experience and dedication to help others 
                grow in martial arts, we'd love to hear from you.
              </p>
              <button className="btn-primary text-lg px-8 py-3">
                Apply to Become a Coach
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Coaches