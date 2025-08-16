import React from 'react'

export default function Lecture({name,link}) {
  return (
    <div className=''>
        <div className=" max-w-md bg-blue-100 p-6 border border-blue-200 hover:scale-102 transition-all rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{name}</h2>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Visit Link
      </a>
    </div>
      
    </div>
  )
}
