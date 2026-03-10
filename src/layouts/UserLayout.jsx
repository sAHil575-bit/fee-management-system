import React from "react";
import Left from "../features/user/components/Left";
import Top from "../features/user/components/Top";
import Bottom from "../features/user/components/Bottom";
import DueForm from "../features/user/components/DueForm";



const Profile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#f5f7fa] to-[#dbeafe] p-6">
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
          
          <Top/>

          {/* PAYMENT TABLE */}
          
          <Bottom/>
        </div>
      </div>
      <DueForm/>
    </div>
  );
};

export default Profile;