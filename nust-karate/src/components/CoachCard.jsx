import React from 'react'

const CoachCard = ({ coach }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
      <div className="h-64 bg-gray-300 flex items-center justify-center">
        <span className="text-gray-600">Coach Photo</span>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{coach.name}</h3>
        <p className="text-primary-600 font-semibold mb-1">{coach.rank}</p>
        <p className="text-gray-600 mb-2">{coach.specialization}</p>
        <p className="text-gray-700 mb-4">{coach.bio}</p>
        
        <div className="mb-4">
          <h4 className="font-semibold text-gray-900 mb-2">Achievements:</h4>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {coach.achievements.map((achievement, index) => (
              <li key={index} className="text-sm">{achievement}</li>
            ))}
          </ul>
        </div>
        
        <div className="bg-gray-100 rounded-lg p-3">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Experience:</span> {coach.experience}
          </p>
        </div>
      </div>
    </div>
  )
}

export default CoachCard