import React, { useState } from 'react'
import agenticData from '../data/agenticData'
import TopicCard from '../components/TopicCard'

export default function AgenticAI() {

  const [selectedTopic, setSelectedTopic] = useState(null)

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-blue-600 font-semibold text-sm">
            KNOWLEDGE LIBRARY
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-3">
            Agentic AI Explorer
          </h1>

          <p className="text-gray-500 mt-3">
            Explore concepts, architecture and technologies of Agentic AI.
          </p>
        </div>

        {/* Topic Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {agenticData.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              active={selectedTopic?.id === topic.id}
              onSelect={setSelectedTopic}
            />
          ))}

        </div>

        {/* Selected Topic */}
        {selectedTopic && (

          <div className="mt-10 bg-white border border-gray-200 rounded-2xl p-6 md:p-8">

            <div className="flex justify-between items-center gap-3">

              <span className="text-blue-600 text-sm font-semibold">
                {selectedTopic.category}
              </span>

              <button
                onClick={() => setSelectedTopic(null)}
                className="text-gray-400 hover:text-red-500"
              >
                ✕
              </button>

            </div>

            <h2 className="text-2xl font-bold mt-4">
              {selectedTopic.title}
            </h2>

            <p className="text-gray-500 mt-3">
              {selectedTopic.description}
            </p>

            <h3 className="font-semibold text-lg mt-8 mb-4">
              Topics covered
            </h3>

            <div className="grid sm:grid-cols-2 gap-3">

              {selectedTopic.subtopics.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 border border-gray-100 p-4 rounded-xl flex items-center gap-3"
                >
                  <span className="text-blue-600 font-semibold">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="text-gray-700">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

        )}

      </div>

    </div>
  )
}
