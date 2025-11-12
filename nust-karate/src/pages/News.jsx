import React from 'react'
import Hero from '../components/Hero'
import { news } from '../assets/data/news'

const News = () => {
  return (
    <div>
      <Hero 
        title="News & Updates"
        subtitle="Stay informed with the latest news, achievements, and announcements"
        showButtons={false}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* News List */}
            <div className="space-y-8">
              {news.map((newsItem) => (
                <article key={newsItem.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="md:flex">
                    <div className="md:flex-shrink-0 md:w-64">
                      <div className="h-48 md:h-full bg-gray-300 flex items-center justify-center">
                        <span className="text-gray-600">News Image</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-primary-100 text-primary-800 text-sm px-3 py-1 rounded-full">
                          {newsItem.category}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(newsItem.date).toLocaleDateString()}
                        </span>
                      </div>
                      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                        {newsItem.title}
                      </h2>
                      <p className="text-gray-700 mb-4">
                        {newsItem.excerpt}
                      </p>
                      <button className="text-primary-600 hover:text-primary-700 font-semibold transition duration-300">
                        Read More →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="mt-16 bg-gray-900 text-white rounded-2xl p-8">
              <div className="text-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Stay Updated
                </h3>
                <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                  Subscribe to our newsletter to receive the latest news, event updates, 
                  and training tips directly in your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button className="btn-primary whitespace-nowrap">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default News