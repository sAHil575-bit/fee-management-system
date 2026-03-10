import React from 'react'
import { useNavigate } from 'react-router-dom';

  

 const Sidebar = ({setItem}) => {
  return (
     
    
      <div className="w-64 min-w-64 flex-shrink-0 bg-gray-300 h-screen">
        <h1 className="text-blue-500 text-xl font-bold mb-8">
          Fee Management
        </h1>

        <div className="space-y-2">
          <div 
           onClick={()=>setItem(true)}
          className="hover:bg-gray-400 cursor-pointer p-2 rounded">
            Dashboard
          </div>

          <div 
         onClick={()=>setItem(false)}
          className="hover:bg-gray-400 cursor-pointer p-2 rounded">
            Student Management
          </div>
        </div>
      </div>
    
  )
}

export default Sidebar
