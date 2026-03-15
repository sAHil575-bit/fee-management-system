import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AlarmCheckIcon, Brain, Car, LogIn } from 'lucide-react'
import Login from './features/auth/Login'
import Signup from './features/auth/Signup'
import AdminLayout from './layouts/AdminLayout'
import UserLayout from './layouts/UserLayout'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Profile from './profile/Profile'
import Left from './features/user/components/Left'
import DueForm from './features/user/components/DueForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <BrowserRouter> */}
      <Routes>
        <Route path="/" element={<AdminLayout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/AdminLayout" element={<AdminLayout />} />
        <Route path="/UserLayout" element={<UserLayout />} />
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/profile/:id" element={<Profile/>}/>
      </Routes>
    {/* </BrowserRouter> */}
     {/* <Login/> */}
    {/* <Signup/> */}
    
    {/* <AdminLayout/> */}
    {/* <UserLayout/> */}
    {/* <Profile/> */}
    
    {/* <Left/> */}
    </>
  )
}

export default App
