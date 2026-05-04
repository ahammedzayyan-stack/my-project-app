import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Footer from './Components/Footer'
import Home from './Components/Home'
import Order from './Components/Order'
import Topbar from './Components/Topbar'
import View from './Components/View'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Topbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/view/:id' element={<View />} />
      <Route path='/order/:id' element={<Order />} />
    </Routes>
      <Footer />
    </>
  )
}

export default App
