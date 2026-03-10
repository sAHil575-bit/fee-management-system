import { Eye, Lock, Mail, MailCheckIcon, MailIcon } from 'lucide-react'
import React from 'react'

const Login = () => {
    
    
  return (
    <div className='bg-gray-200 h-screen w-screen flex items-center justify-center'>
      <div className='h-140 w-140 bg-white rounded-2xl shadow-xl'>
        <div className='flex justify-center items-center flex-col mt-8 '>
            <h1 className='text-3xl font-bold'>Welcome Back</h1>
            <h2 className='text-xl font-semibold text-gray-500'>Please login to your account</h2>
        </div>
        <div className='mt-8'>
            <p className='mx-8 mb-1'>Email</p>
            <div className='relative mt-2 mb-4 '>
                <Mail className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 mx-8'></Mail>
                <input type='text'  className='w-120 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-10 pr-10 outline-none focus:ring-2 focus:ring-blue-500 '></input>
                
            
            </div>
        </div>
        <div className='mt-6'>
            <p className='mx-8 mb-1'>Password</p>
            <div className='relative mt-2 mb-4 '>
                <Lock className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 mx-8'></Lock>
                <input type='text'  className='w-120 mx-8 h-12 bg-gray-100 rounded-lg border
            pl-10 pr-10 outline-none focus:ring-2 focus:ring-blue-500'></input>
             <Eye className="absolute ml-120 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
                
            
            </div>
        </div>
        <div className='flex items-center  mt-8  '>
                <input type='checkbox' className='ml-9 flex mt-0.5'/>
                <p className='ml-2'>Remember me</p>
                <p className='ml-58 text-blue-500 hover:underline cursor-pointer '>Forget password?</p>
        </div>
        <div className='flex justify-center mt-3'>
        <button type='submit' className='w-120 h-12 rounded-xl cursor-pointer hover:bg-blue-600 text-white font-semibold text-xl bg-blue-500'>Submit</button>
        </div>
         <div className='flex justify-center mt-10'><p>Don't have an account?
                <span className=' cursor-pointer text-blue-500 font-bold hover:underline'> Sign Up</span>
                </p></div>
      </div>
      
    </div>
  )
}

export default Login
