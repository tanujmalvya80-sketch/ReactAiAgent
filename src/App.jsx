import React from 'react'
import Navbar from './components/Navbar.jsx'
import Ada from './pages/Ada.jsx'
import Home from './pages/Home.jsx'
import AgenticAI from './pages/AgenticAI.jsx'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

export default function App() {

  return (
    <div>
      <BrowserRouter>
      <Navbar/>

        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/ada" element={<Ada/>}/>
          <Route path="/agentic-ai" element={<AgenticAI/>}/>
        </Routes>

      </BrowserRouter>

    </div>
  )
}
