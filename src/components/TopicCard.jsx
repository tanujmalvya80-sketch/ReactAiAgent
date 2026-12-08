import React from 'react'
import { MoveRight } from 'lucide-react'

export default function TopicCard({ topic, onSelect, active }) {

  if (!topic) return null;

  return (
    <div
      onClick={() => onSelect(topic)}
      className={`p-5 rounded-2xl border cursor-pointer transition
        ${active
          ? 'bg-blue-50 border-blue-400'
          : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
        }`}
    >
      <span className="text-xs text-blue-600 font-semibold">
        {topic.category}
      </span>

      <h2 className="text-lg font-bold text-gray-800 mt-2">
        {topic.title}
      </h2>

      <p className="text-sm text-gray-500 mt-2 leading-6">
        {topic.description}
      </p>

      <p className="text-blue-600 text-sm font-medium mt-4 flex items-center gap-2">
        Explore topic <MoveRight size={16} />
      </p>
    </div>
  )
}