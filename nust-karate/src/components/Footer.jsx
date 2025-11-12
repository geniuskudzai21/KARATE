import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">K</span>
              </div>
              <div>
                <h2 className="text-lg font-bold">NUST Karate</h2>
                <p className="text-sm text-gray-400">Discipline • Strength • Honor</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Promoting karate excellence and personal development at NUST since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition">About Us</Link></li>
              <li><Link to="/events" className="text-gray-400 hover:text-white transition">Events</Link></li>
              <li><Link to="/coaches" className="text-gray-400 hover:text-white transition">Coaches</Link></li>
              <li><Link to="/schedule" className="text-gray-400 hover:text-white transition">Schedule</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/gallery" className="text-gray-400 hover:text-white transition">Gallery</Link></li>
              <li><Link to="/news" className="text-gray-400 hover:text-white transition">News</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition">Contact</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Join Now</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-400">
              <li>NUST Sports Complex</li>
              <li>Islamabad, Pakistan</li>
              <li>Email: karate@nust.edu.pk</li>
              <li>Phone: +92 51 123 4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2024 NUST Karate Club. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;