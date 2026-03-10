import React from 'react'

const Signup = () => {
  return (
    <div className='bg-gray-200 h-screen w-screen flex items-center justify-center'>
        <div className='h-200 w-140 bg-white rounded-xl shadow-xl'>
            <div className='flex justify-center items-center flex-col mt-8 '>
            <h1 className='text-3xl font-semibold'>Sign Up</h1>
            <div className='mt-10'>
                 <input type='text' placeholder='Full Name' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input type='email' placeholder='Email' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input type='text' placeholder='Class' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input type='number' placeholder='Phone no' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input type='number' placeholder='Total fee' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input type='number' placeholder='Due ammount' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

            <div className='mt-7'>
                 <input type='number' placeholder='Paid amount' className='w-100 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-7 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
            </div>

             <div className='flex justify-center mt-7'>
        <button type='submit' className='w-120 h-12 rounded-xl cursor-pointer hover:bg-blue-600 text-white font-semibold text-xl bg-blue-500'>Submit</button>
        </div>
         <div className='flex justify-center mt-6'><p>Already have an account?
                <span className=' cursor-pointer text-blue-500 font-bold hover:underline'> Login</span>
                </p></div>
        </div>
        </div>
      
    </div>
  )
}

export default Signup
