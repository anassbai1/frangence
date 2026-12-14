import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from "../component/Header"
import PARS from "../component/pages/Parfums"
import { Routes, Route } from 'react-router';
import PPP from "../component/pages/Phomme"
import Error from "../component/pages/error"
import Simpleout from '../component/layout/simpleout'
import Details from '../component/details'
import Users from '../component/pages/users';
import Login from '../component/pages/login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route element={<Simpleout />}>
        <Route path="/" element={<PARS />} />
        <Route path="/parfum-homme" element={<PPP />} />
        <Route path="/parfum-homme/:id" element={<Details />} />
        <Route path="/login" element={<Login />} />
         <Route path="/users" element={<Users />} />
</Route>


        
        <Route element ={<Simpleout />}>
          <Route path="*" element={<Error />} />
        </Route>
 
        
      </Routes>

    
    </>
  )
}

export default App
