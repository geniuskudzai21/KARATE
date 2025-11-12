import React from 'react'
import { Link } from 'react-router-dom'

const Hero = ({ title, subtitle, showButtons = true }) => {
  return (
    <section className="bg-gradient-to-r from-gray-900 to-primary-900 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {title}
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
          {subtitle}
        </p>
        {showButtons && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary text-lg px-8 py-3">
              Join Now
            </Link>
            <Link to="/about" className="bg-white text-gray-900 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition duration-300 text-lg">
              Learn More
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default Hero
