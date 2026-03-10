import React from 'react'

const Top = () => {
  return (
    <div className="bg-gradient-to-r from-teal-300 to-blue-300 p-6 rounded-2xl shadow-md flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-lg mb-2">
                Overall Summary
              </h2>

              <div className="flex gap-16">
                <div>
                  <p>Total Due</p>
                  <p className="text-2xl font-bold bg-white px-2 rounded">
                    80,000
                  </p>
                </div>

                <div>
                  <p>Total Paid</p>
                  <p className="text-xl">220,000</p>
                </div>

                <div>
                  <p>Next Due Date</p>
                  <p>October 15, 2024</p>
                </div>
              </div>
            </div>

            <button className="bg-yellow-500 text-white px-6 py-3 rounded-full shadow-md hover:scale-105 transition">
              Pay Total Due
            </button>
          </div>
  )
}

export default Top
