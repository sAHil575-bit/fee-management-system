import React from 'react'

const Profile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-teal-400 to-green-400 flex flex-col items-center p-10">

      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-purple-600">
          Student Profile Page 
        </h1>
        <p className="text-gray-800">
          A responsive student profile page design.
        </p>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">

          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="profile"
            className="w-28 h-28 rounded-full mx-auto border-4 border-gray-200"
          />

          <h2 className="text-xl font-semibold mt-4">
            Ishmam Ahasan Samin
          </h2>

          <div className="border-t mt-4 pt-4 text-left text-gray-600">
            <p><span className="font-semibold">Student ID:</span> 321000001</p>
            <p><span className="font-semibold">Class:</span> 4</p>
            <p><span className="font-semibold">Section:</span> A</p>
          </div>
        </div>


        {/* Right Section */}
        <div className="md:col-span-2 flex flex-col gap-6">

          {/* General Information */}
          <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-lg font-semibold mb-4">
              General Information
            </h2>

            <table className="w-full text-left border">
              <tbody>

                <tr className="border">
                  <td className="p-2 font-medium">Roll</td>
                  <td className="p-2">125</td>
                </tr>

                <tr className="border">
                  <td className="p-2 font-medium">Academic Year</td>
                  <td className="p-2">2020</td>
                </tr>

                <tr className="border">
                  <td className="p-2 font-medium">Gender</td>
                  <td className="p-2">Male</td>
                </tr>

                <tr className="border">
                  <td className="p-2 font-medium">Religion</td>
                  <td className="p-2">Group</td>
                </tr>

                <tr className="border">
                  <td className="p-2 font-medium">Blood</td>
                  <td className="p-2">B+</td>
                </tr>

              </tbody>
            </table>
          </div>


          {/* Other Information */}
          <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-lg font-semibold mb-3">
              Other Information
            </h2>

            <p className="text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Profile
