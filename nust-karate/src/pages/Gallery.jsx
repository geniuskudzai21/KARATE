import React from 'react'
import Hero from '../components/Hero'
import GalleryGrid from '../components/GalleryGrid'

const Gallery = () => {
  // Sample gallery images data
  const galleryImages = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Karate Training ${i + 1}`,
    category: i % 3 === 0 ? 'Training' : i % 3 === 1 ? 'Competition' : 'Events'
  }))

  return (
    <div>
      <Hero 
        title="Gallery"
        subtitle="Explore moments from our training sessions, competitions, and events"
        showButtons={false}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button className="btn-primary">All Photos</button>
            <button className="btn-secondary">Training</button>
            <button className="btn-secondary">Competitions</button>
            <button className="btn-secondary">Events</button>
            <button className="btn-secondary">Achievements</button>
          </div>

          {/* Gallery Grid */}
          <GalleryGrid images={galleryImages} />

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-primary text-lg px-8 py-3">
              Load More Photos
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Gallery