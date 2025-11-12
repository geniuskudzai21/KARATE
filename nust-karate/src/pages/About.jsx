import React from 'react'
import Hero from '../components/Hero'

const About = () => {
  return (
    <div>
      <Hero 
        title="About NUST Karate"
        subtitle="Discover our legacy, values, and commitment to martial arts excellence"
        showButtons={false}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 mb-6">
                Founded in 2010, the NUST Karate Club has been at the forefront of promoting 
                martial arts excellence within the university community. What started as a 
                small group of passionate karate enthusiasts has grown into one of the most 
                active and respected sports clubs at NUST.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 mb-6">
                To provide comprehensive karate training that develops physical fitness, 
                mental discipline, and character building while preserving the traditional 
                values of martial arts.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">What We Offer</h3>
              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                <li>Beginner to advanced karate training programs</li>
                <li>Self-defense workshops and seminars</li>
                <li>Competition preparation and participation</li>
                <li>Belt grading and certification</li>
                <li>Physical conditioning and fitness training</li>
                <li>Leadership and character development</li>
              </ul>

              <div className="bg-gray-50 rounded-lg p-8 mb-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Training Philosophy</h4>
                <p className="text-gray-700 mb-4">
                  We believe karate is more than just a physical activity—it's a way of life. 
                  Our training emphasizes:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white text-2xl">💪</span>
                    </div>
                    <h5 className="font-semibold text-gray-900">Physical Excellence</h5>
                    <p className="text-sm text-gray-600">Strength, flexibility, and technique</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white text-2xl">🧠</span>
                    </div>
                    <h5 className="font-semibold text-gray-900">Mental Discipline</h5>
                    <p className="text-sm text-gray-600">Focus, patience, and perseverance</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white text-2xl">❤️</span>
                    </div>
                    <h5 className="font-semibold text-gray-900">Character Building</h5>
                    <p className="text-sm text-gray-600">Respect, humility, and integrity</p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Our Community</h3>
              <p className="text-gray-700">
                Whether you're looking to learn self-defense, get in shape, compete at 
                national levels, or simply be part of a supportive community, NUST Karate 
                Club welcomes students of all backgrounds and experience levels.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About