import React from 'react'
import { useParams } from 'react-router-dom'
import { students } from '../Data';
const Profile = () => {
  const{id}=useParams();
  

const temp =students
  const student = temp.find((obj)=>obj.id==id);
  console.log(student)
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
            {student?.name}
          </h2>

          <div className="border-t mt-4 pt-4 text-left text-gray-600">
            <p><span className="font-semibold">Student ID:</span> {student?.id}</p>
            <p><span className="font-semibold">Class:</span> {student?.class}</p>
            <p><span className="font-semibold">Email:</span> {student?.email}</p>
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
                  <td className="p-2 font-medium">ID:</td>
                  <td className="p-2">{student?.id}</td>
                </tr>

                <tr className="border">
                  <td className="p-2 font-medium">Name:</td>
                  <td className="p-2">{student?.name}</td>
                </tr>

                <tr className="border">
                  <td className="p-2 font-medium">Email:</td>
                  <td className="p-2">{student?.email}</td>
                </tr>

                <tr className="border">
                  <td className="p-2 font-medium">Class:</td>
                  <td className="p-2">{student?.class}</td>
                </tr>

                <tr className="border">
                  <td className="p-2 font-medium">Phone:</td>
                  <td className="p-2">{student?.phone}</td>
                </tr>

                 <tr className="border">
                  <td className="p-2 font-medium">Total Fee:</td>
                  <td className="p-2">{student?.totalFee}</td>
                </tr>

                 <tr className="border">
                  <td className="p-2 font-medium">Due:</td>
                  <td className="p-2">{student?.due}</td>
                </tr>

                 <tr className="border">
                  <td className="p-2 font-medium">Paid:</td>
                  <td className="p-2">{student?.paid}</td>
                </tr>

                 <tr className="border">
                  <td className="p-2 font-medium">Status:</td>
                  <td className="p-2">{student?.status}</td>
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
