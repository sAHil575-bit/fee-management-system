import { X } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const Signup = ({setshowReg,obj}) => {
     console.log(obj)
      const [values, setValues] = useState({
    name: "",
    email: "",
    class: "",
    phone: "",
    totalFee: "",
    due: "",
    paid: ""
  });

  const handleChanges=(e)=>{
     setValues({...values,[e.target.name]:e.target.value})
  }

 const handleSubmit = (e) => {
  e.preventDefault();

  const total = Number(values.totalFee);
  const Paid = Number(values.paid);

  if (Paid > total) {
    alert("Due amount cannot be greater than Total Fee");
    return;
  }

  const finalData = {
    ...values,
    due: total - Paid
  };

  console.log(finalData);
};

  useEffect(() => {
  if (obj) {
    setValues(obj);
  }
}, [obj]);

const due = values.totalFee - values.paid;

  return (
    <div className='bg-gray-200 h-screen w-screen flex items-center justify-center'>
        <div className='h-200 w-140 bg-white rounded-xl shadow-xl'>
          
            <div className='flex justify-center items-center flex-col mt-8 '>
          {/* Close Button */}
           <div className='ml-90 p-2 text-2xl'>
        <button onClick={()=>setshowReg(false)} className=" text-gray-600 hover:text-red-500">
          <X size={20} />
        </button>
        </div>
            <h1 className='text-3xl font-semibold'>{obj?"Edit Form":"Signup"}</h1>
            <form onSubmit={handleSubmit}>
            <div className='mt-10'>
               
                 <input 
                 name='name'
                 value={values.name}
                 onChange={handleChanges} required
                 type='text' placeholder='Full Name' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input value={values.email}
                 name='email'
                 onChange={handleChanges} required
                 type='email' placeholder='Email' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input value={values.class}
                 name='class'
                  onChange={handleChanges} required
                 type='text' placeholder='Class' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input value={values.phone} 
                 name='phone'
                  onChange={handleChanges}required
                 type='number' placeholder='Phone no' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input value={values.totalFee} 
                 name='totalFee'
                  onChange={handleChanges}required
                 type='number' placeholder='Total fee' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input value={values.paid} 
                 name='paid'
                  onChange={handleChanges} required
                 type='number' placeholder='Paid amount' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input value={due} 
                 name='due'
                  readOnly
                 type='number' placeholder='Due amount' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

             <div className='flex justify-center mt-7'>
        <button type='submit' className='w-120 h-12 rounded-xl cursor-pointer hover:bg-blue-600 text-white font-semibold text-xl bg-blue-500'>Submit</button>
        </div>
         <div className='flex justify-center mt-6'><p>Already have an account?
                <span className=' cursor-pointer text-blue-500 font-bold hover:underline'> Login</span>
                </p></div>
                </form>
        </div>
        
        </div>
      
    </div>
  )
}

export default Signup
