import React from 'react'
import Hero from '../components/Hero'
import ContactForm from '../components/ContactForm'

const Contact = () => {
  return (
    <div>
      <Hero 
        title="Contact Us"
        subtitle="Get in touch with our team for any inquiries or to join our club"
        showButtons={false}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 text-xl">📍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Visit Our Dojo</h3>
                    <p className="text-gray-600 mt-1">
                      NUST Sports Complex<br />
                      H-12 Campus<br />
                      Islamabad, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 text-xl">📞</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Call Us</h3>
                    <p className="text-gray-600 mt-1">
                      +92 51 123 4567<br />
                      +92 300 123 4567
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 text-xl">✉️</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email Us</h3>
                    <p className="text-gray-600 mt-1">
                      karate@nust.edu.pk<br />
                      info@nustkarate.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 text-xl">🕒</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Training Hours</h3>
                    <p className="text-gray-600 mt-1">
                      Monday - Saturday<br />
                      6:00 AM - 8:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8">
                <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {['Facebook', 'Instagram', 'Twitter', 'YouTube'].map((platform) => (
                    <button
                      key={platform}
                      className="w-10 h-10 bg-gray-200 hover:bg-primary-600 hover:text-white rounded-lg flex items-center justify-center transition duration-300"
                    >
                      {platform[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Find Us at NUST</h2>
            <div className="bg-gray-300 rounded-lg h-64 flex items-center justify-center">
              <span className="text-gray-600 text-lg">Interactive Map of NUST Campus</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
