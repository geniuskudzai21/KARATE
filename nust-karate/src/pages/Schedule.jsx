import React from 'react'
import Hero from '../components/Hero'

const Schedule = () => {
  const weeklySchedule = [
    {
      day: 'Monday',
      sessions: [
        { time: '06:00 - 07:30', type: 'Advanced Training', level: 'Brown & Black Belts' },
        { time: '16:00 - 17:30', type: 'Beginner Class', level: 'White & Yellow Belts' },
        { time: '18:00 - 19:30', type: 'Intermediate Class', level: 'Green & Blue Belts' }
      ]
    },
    {
      day: 'Tuesday',
      sessions: [
        { time: '06:00 - 07:30', type: 'Kumite Training', level: 'All Levels' },
        { time: '16:00 - 17:30', type: 'Kids Class', level: 'Ages 8-12' },
        { time: '18:00 - 19:30', type: 'Adult Class', level: 'All Levels' }
      ]
    },
    {
      day: 'Wednesday',
      sessions: [
        { time: '06:00 - 07:30', type: 'Kata Practice', level: 'All Levels' },
        { time: '16:00 - 17:30', type: 'Beginner Class', level: 'White & Yellow Belts' },
        { time: '18:00 - 19:30', type: 'Sparring Session', level: 'Green Belt & Above' }
      ]
    },
    {
      day: 'Thursday',
      sessions: [
        { time: '06:00 - 07:30', type: 'Strength & Conditioning', level: 'All Levels' },
        { time: '16:00 - 17:30', type: 'Kids Class', level: 'Ages 8-12' },
        { time: '18:00 - 19:30', type: 'Mixed Level Class', level: 'All Levels' }
      ]
    },
    {
      day: 'Friday',
      sessions: [
        { time: '06:00 - 07:30', type: 'Open Dojo', level: 'All Levels' },
        { time: '16:00 - 17:30', type: 'Weapons Training', level: 'Blue Belt & Above' }
      ]
    },
    {
      day: 'Saturday',
      sessions: [
        { time: '09:00 - 11:00', type: 'Weekend Intensive', level: 'All Levels' },
        { time: '15:00 - 16:30', type: 'Family Class', level: 'All Ages' }
      ]
    }
  ]

  return (
    <div>
      <Hero 
        title="Training Schedule"
        subtitle="View our weekly class schedule and plan your training sessions"
        showButtons={false}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Schedule Table */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-primary-600 text-white p-6">
                <h2 className="text-2xl md:text-3xl font-bold text-center">
                  Weekly Training Schedule
                </h2>
                <p className="text-center text-primary-100 mt-2">
                  NUST Sports Complex - Karate Dojo
                </p>
              </div>

              <div className="p-6">
                {weeklySchedule.map((daySchedule, index) => (
                  <div key={daySchedule.day} className={`mb-6 ${index !== weeklySchedule.length - 1 ? 'border-b border-gray-200 pb-6' : ''}`}>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{daySchedule.day}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {daySchedule.sessions.map((session, sessionIndex) => (
                        <div key={sessionIndex} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-semibold text-gray-900">{session.time}</span>
                            <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full">
                              {session.level}
                            </span>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-1">
                            {session.type}
                          </h4>
                          <p className="text-sm text-gray-600">
                            Coach: Sensei {index % 2 === 0 ? 'Ahmed' : 'Maria'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Information */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Notes</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Please arrive 15 minutes before class for warm-up</li>
                  <li>• Wear proper karate gi (uniform)</li>
                  <li>• Bring water bottle and towel</li>
                  <li>• First class is free for new students</li>
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Registration</h3>
                <p className="text-blue-700 text-sm mb-3">
                  To join any class, please register at least 24 hours in advance through 
                  our online portal or contact the club administration.
                </p>
                <button className="btn-primary text-sm">
                  Register for Classes
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Schedule