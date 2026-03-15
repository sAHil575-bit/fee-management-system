import { Eye, Pencil, Search, Trash } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { students } from '../../../Data';
import Signup from '../../auth/Signup';

const Table = () => {
   const navigate = useNavigate();

  
  const[search,setSearch]=useState("")

  let filteredstudents=null;
  if(search){
    filteredstudents=students.filter(std=>
      std.name.toLowerCase().includes(search.toLowerCase()));
  }else{
    filteredstudents=students;
  }
  
  console.log(filteredstudents)

   const[showReg,setshowReg]=useState(false)
   const[editdata,seteditdata]=useState({});

  return (
    <div className="bg-white flex-1 p-6 flex flex-col">

          {/* Search Bar */}
          <div className="flex items-center gap-4 mb-6 ">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
              onChange={(e)=>setSearch(e.target.value)}
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 h-10 w-72 bg-gray-100 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500"
              />
              
            </div>
            
            <button 
            onClick={()=>{setshowReg(true),seteditdata(null)}}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 h-10 rounded-xl shadow-lg ml-[60%]">
             Add Student
            </button>
          </div>
          {/* Table */}
          <div className='overflow-y-scroll h-90'>
          <table className="w-full border ">
            {/* <thead className='sticky top-[0px] z-50 '> */}
              <thead>
              <tr className="bg-red-500 text-white ">
                <th className=" px-3">SN</th>
                <th className=" px-3">Name</th>
                <th className=" px-3">Email</th>
                <th className=" px-3">Class</th>
                <th className=" px-3">Phone</th>
                <th className=" px-3">Total Fee</th>
                <th className=" px-3">Due</th>
                <th className=" px-3">Paid</th>
                <th className=" px-3 py-2">Status</th>
                <th>Action</th>
              </tr>
            </thead>

           <tbody>
  {filteredstudents.map((student) => (
    <tr key={student.id} className="text-center">
      <td className="border">{student.id}</td>
      <td className="border">{student.name}</td>
      <td className="border">{student.email}</td>
      <td className="border">{student.class}</td>
      <td className="border">{student.phone}</td>
      <td className="border">{student.totalFee}</td>
      <td className="border">{student.due}</td>
      <td className="border">{student.paid}</td>
      <td className="border text-orange-600 font-semibold">
        {student.status}
      </td>

      <td className="border flex gap-4 justify-center p-1">
        <p    onClick={() => {setshowReg(true),seteditdata(student)}} className="bg-green-400 p-1 rounded-md text-white">
        
          <Pencil />
        </p>

        <p className="bg-red-400 p-1 rounded-md text-white">
          <Trash />
        </p>

        <p
          onClick={() => navigate(`/Profile/${student.id}`)}
          className="bg-gray-400 p-1 rounded-full text-white cursor-pointer"
        >
          <Eye />
        </p>
      </td>
    </tr>
  ))}
</tbody>
          </table>
          </div>
         {
        showReg &&(
        <div className="h-screen w-screen fixed inset-0">
        <Signup setshowReg={setshowReg} obj={editdata} />
        </div>
      )}
        </div>
  )
}

export default Table
