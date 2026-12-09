
import React from 'react'
import {useNavigate} from 'react-router-dom'
import robotImage from '../assets/ai-generated-small-ai-robot-character-png.webp'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[75vh] flex items-center px-8 md:px-14 py-10 bg-white overflow-hidden">

      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 w-full">

        {/* Left Content */}
        <div className="writingPage max-w-xl">

          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight text-gray-800">
            Put your Growth on Repeate with{' '}
            <span className="text-blue-500">Intelligent</span>{' '}
            <span className="text-gray-700">Ai Systems.</span>
          </h1>

          <p className="mt-5 text-base text-gray-500 leading-relaxed">
            Welcome to our intelligent AI systems! experience the power of AI-driven growth.
          </p>

          <div className="mt-8 inline-flex flex-wrap items-center gap-5 px-5 py-3 rounded-xl border border-gray-200 bg-gray-50">

            <h3 className="text-base font-medium text-gray-700">
              Start Interacting with Our AI.
            </h3>

            <button onClick={() => navigate('/ada')} className="btn px-6 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-blue-600 transition-colors duration-300 cursor-pointer">
              Get Started
            </button>

          </div>
        </div>

        {/* Right Robot */}
        <div className="relative flex justify-center items-center min-h-[350px]">

          {/* Blue Glow */}
          <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-blue-400/20 blur-[90px]"></div>

          <img
            src={robotImage}
            alt="AI Assistant Robot"
            className="relative z-10 w-64 md:w-80 lg:w-[390px] h-auto object-contain drop-shadow-[0_15px_25px_rgba(59,130,246,0.15)] hover:scale-105 transition-transform duration-500"
          />

        </div>

      </div>
    </div>
  )
}
