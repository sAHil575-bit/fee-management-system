import { CircleUser, IndianRupee, Pencil, Search, Trash, Wallet } from 'lucide-react'
import React from 'react'
import Sidebar from '../features/admin/components/Sidebar'
import Card from '../features/admin/components/Card'
import { cardData } from '../Data'
import Nav from '../nav/Nav'
import AdminNav from '../features/admin/components/AdminNav'
import Table from '../features/admin/components/Table'
import UserTable from '../features/admin/components/UserTable'
import { useState } from 'react'



const AdminLayout = () => {
  const[item,setItem]=useState(true)
  return (
    <div className=' w-full h-full  mx-auto flex'>
      
      <Sidebar setItem={setItem}/>
      <div className=' h-full w-full '>
        <AdminNav/>



{/* //admin */}

{
  item ?(
    <>
<div className='bg-white w-full h-70 flex justify-around items-center  xl '>
                       
            {
                cardData?.map((obj,ind)=>{
                    return (
                    <Card {...obj} key={ind} />
                    )

                })
            }
        </div>

        <Table/>
        </>
  ):(
  <UserTable />
  )
}
       

        {/* user */}
      


        


      </div>
    </div>
  )
}

export default AdminLayout
