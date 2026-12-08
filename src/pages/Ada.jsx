import React from "react";
import { useState } from "react";
import adaAi from '../../ada.js'
import { Send } from "lucide-react";
import { BorderBeam } from 'border-beam';


export default function Ada() {

  let [output, setOutput] = useState("");
  let [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    let prompt = e.target.Input.value;
    console.log(prompt);
    setLoading(true);
    adaAi(prompt).then((res) => {
      setOutput(res);
      setLoading(false);
    });
  }

  // return (
  //   <div>
  //     {/* ai textarea */}
  //    <form onSubmit={handleSubmit}>
  //       <textarea name="Input" placeholder="Ask something..."></textarea>
  //       <button type="submit">ask</button>
  //    </form>

  // {/* this is output message */}
  //    <div className="output">
  //     <p>{loading ? "Loading..." : output}</p>
  //    </div>
  //   </div>
  // );



return (
  <div className="min-h-[80vh] bg-white px-5 md:px-10 py-10">
    <div className="max-w-3xl mx-auto space-y-6">

      {/* AI Input Box */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">

        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Ask Ada AI
        </h2>

        <p className="text-sm text-gray-500 mb-5">
          Ask anything and let Ada help you find the answer.
        </p>

        <form
          onSubmit={handleSubmit}
          className="relative border border-gray-200 rounded-xl bg-gray-50 focus-within:border-blue-300 focus-within:bg-white transition-all"
        >
          <textarea
            name="Input"

            style={{ resize: "none" }}
            placeholder="Ask Ada anything..."
            className="bg-amber-50 w-full resize-none min-h-[120px] p-4 pb-14 bg-transparent text-sm text-gray-800 outline-none resize-y placeholder:text-gray-400 focus-within:placeholder:text-gray-500 transition-all"
          />

          <button
            type="submit"
            disabled={loading}
            className="absolute bottom-3 right-3 p-2.5 rounded-lg bg-gray-900 text-white hover:bg-blue-600 disabled:opacity-50 transition-all duration-200"
            >
            <Send size={18} />
          </button>
        </form>
      </div>

      {/* AI Output Box */}
      {(loading || output) && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">

          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            <h3 className="text-base font-medium text-gray-800">
              Ada's Response
            </h3>
          </div>

          <p className="text-sm text-gray-700 leading-7 whitespace-pre-wrap">
            {loading ? "Ada is thinking..." : output}
          </p>

        </div>
      )}

    </div>
  </div>
)


}
