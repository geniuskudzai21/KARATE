import React from 'react'

const GalleryGrid = ({ images }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((image, index) => (
        <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition duration-300">
          <div className="aspect-square bg-gray-300 flex items-center justify-center">
            <span className="text-gray-600">Gallery Image {index + 1}</span>
          </div>
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition duration-300 flex items-center justify-center">
            <button className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition duration-300 bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold">
              View
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default GalleryGrid