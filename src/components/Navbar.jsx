
import React from "react";
import { BrainCircuit } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="flex items-center justify-between p-2 px-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex">
          <BrainCircuit size={28} strokeWidth={2.25} className="mr-1 mt-2" />
          <div>
            <p className="text-2xl font-bold">Ada</p>
            <p className="text-gray-600">Build your own perception</p>
          </div>
        </div>
        <ul className="flex items-center gap-2 text-1.5xl font-medium text-gray-500">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-black text-white"
                    : "hover:bg-gray-100 hover:text-blue-600"
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/ada"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-black text-white"
                    : "hover:bg-gray-100 hover:text-blue-600"
                }`
              }
            >
              Ada
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/agentic-ai"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-black text-white"
                    : "hover:bg-gray-100 hover:text-blue-600"
                }`
              }
            >
              AgenticAI
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}
