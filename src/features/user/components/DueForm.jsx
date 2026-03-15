import { X } from 'lucide-react'
import React, { useState } from 'react'

const DueForm = ({setshowForm,obj}) => {
    const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (amount === "") {
      setError("Please enter amount");
      return;
    }
    

    setError("");
    alert("Form Submitted");
  };
  return (
    
  
      <div className="flex items-center justify-center min-h-screen bg-gray-200">
      
      {/* Modal Box */}
      <div className="relative w-96 bg-white rounded-xl shadow-lg p-6">

        {/* Close Button */}
        <button onClick={()=>setshowForm(false)} className="absolute top-3 right-3 text-gray-600 hover:text-red-500">
          <X size={20} />
        </button>

        {/* Title */}
        <h2 className="text-center text-xl font-semibold mb-6">
          Pay Due
        </h2>

        {/* Fee Title */}
        <form onSubmit={handleSubmit}>
         <div className="flex items-center gap-3 mb-6">
          <label className="text-gray-700">Total Due:</label>
          <span className='font-semibold text-xl'>{obj}</span>

        </div>

        {/* Input Field */}
        <div className="flex items-center gap-3 ">
          <label className="text-gray-700">Pay Due:</label>
          
          <input
            type="number" min={0}
             value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="flex-1 border  border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ml-2"
          />
          
        </div>
          {/* Error Message */}
          {error && (
            <p  className="text-red-500 text-sm mt-1 text-center">{error}</p>
          )}

        {/* Submit Button */}
        <div className="flex justify-center mt-5">
          <button className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 ">
            Submit
          </button>
        </div>
</form>
      </div>
    </div>
  )
}

export default DueForm
