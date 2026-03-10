import React from 'react'

const Left = () => {
  return (
    <div className="w-72 rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-b from-pink-500 to-teal-400 p-6 text-white">
            <div className="w-24 h-24 mx-auto rounded-xl bg-white mb-4 flex items-center justify-center">
              <img
                src="https://i.pravatar.cc/150"
                alt="profile"
                className="rounded-xl"
              />
            </div>

            <p className="mt-4">
              <strong>Name:</strong> Peach Cat
            </p>

            <p>
              <strong>Email:</strong>
              <br />
              peachreach@xyz.com
            </p>

            <p className="mt-2">
              <strong>Class:</strong> 4
            </p>

            <span className="mt-4 inline-block bg-green-200 text-green-800 px-4 py-1 rounded-full text-sm">
              STATUS: ENROLLED
            </span>
          </div>
        </div>
  )
}

export default Left
