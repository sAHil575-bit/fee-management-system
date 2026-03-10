import { Pencil, Search, Trash } from 'lucide-react'
import React from 'react'

const Table = () => {
  return (
    <div className="bg-white flex-1 p-6 ">

          {/* Search Bar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 h-10 w-72 bg-gray-100 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 h-10 rounded-xl shadow-lg">
              Submit
            </button>
          </div>

          {/* Table */}
          <table className="w-full border">
            <thead>
              <tr className="bg-red-500 text-white">
                <th className="border px-3">SN</th>
                <th className="border px-3">Name</th>
                <th className="border px-3">Email</th>
                <th className="border px-3">Class</th>
                <th className="border px-3">Phone</th>
                <th className="border px-3">Total Fee</th>
                <th className="border px-3">Due</th>
                <th className="border px-3">Paid</th>
                <th className="border px-3 py-2">Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {[1,2,3,4,5].map((i) => (
                <tr key={i} className="text-center">
                  <td className="border">1</td>
                  <td className="border">Ram</td>
                  <td className="border">ram123@gmail.com</td>
                  <td className="border">10</td>
                  <td className="border">9876543212</td>
                  <td className="border">50000</td>
                  <td className="border">15000</td>
                  <td className="border">35000</td>
                  <td className="border text-orange-600 font-semibold">
                    Pending
                  </td>
                  <td className="border flex gap-4 justify-center p-1">
                    <p className="bg-green-400 p-1 rounded-md text-white">
                        <Pencil className=""/>
                    </p>
                    <p className="bg-red-400 p-1 rounded-md text-white">
                        <Trash className=""/>

                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
  )
}

export default Table
