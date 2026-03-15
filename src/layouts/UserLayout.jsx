import React, { useState } from "react";
import Left from "../features/user/components/Left";
import Top from "../features/user/components/Top";
import Bottom from "../features/user/components/Bottom";
import DueForm from "../features/user/components/DueForm";

const fee=[
  {
    TotalDue :5000,
    TotalPaid:4000,
    DueDate:"January"
  }
]



const Profile = () => {
  const[showForm,setshowForm]=useState(false)
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#f5f7fa] to-[#dbeafe]  flex flex-col">
      <h1 className="text-3xl font-bold text-center mb-6">
        Student profile
      </h1>

      {/* MAIN FLEX CONTAINER */}
      <div className="max-w-7xl mx-auto flex gap-6">
        
        {/* LEFT PROFILE CARD */}
        
        <Left/>

        {/* RIGHT CONTENT */}
        <div className="flex-1 space-y-6">

          {/* SUMMARY CARD */}
          
          <Top setshowForm={setshowForm} abc={fee}/>

          {/* PAYMENT TABLE */}
          
          <Bottom/>
        </div>
      </div>
      {
      showForm &&(
<div className="h-screen w-screen absolute">
        <DueForm setshowForm={setshowForm} obj={fee[0].TotalDue}/>
        </div>
      )}
      
    </div>
  );
};

export default Profile;