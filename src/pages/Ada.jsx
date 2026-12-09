import React from "react";
import { useState } from "react";
import adaAi from "../../ada.js";
import { Send } from "lucide-react";
import { BookOpen } from "lucide-react";

export default function Ada() {
  let [output, setOutput] = useState("");
  let [loading, setLoading] = useState(false);
  let [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const prompt = new FormData(e.currentTarget).get("Input");
    setLoading(true);
    setError("");

    try {
      const roadmap = await adaAi(prompt);
      setOutput(roadmap);
    } catch (requestError) {
      setError(requestError.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    // Submit on Enter, but allow Shift + Enter for new lines
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevents adding a blank line
      e.currentTarget.form.requestSubmit(); // Triggers your form's onSubmit
    }
  };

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
              onKeyDown={handleKeyDown}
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
        {(loading || output || error) && (
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>

              <h3 className="text-base font-medium text-gray-800">
                Ada AI Response
              </h3>
            </div>

            {loading ? (
              <p className="text-gray-500">Ada is thinking...</p>
            ) : error ? (
              <p className="text-red-600" role="alert">{error}</p>
            ) : output ? (
              <div className="space-y-5">
                <h3 className="text-gray-600">{output.Greetings}</h3>

                <h1 className="text-2xl font-bold text-gray-900">
                  {output.Title}
                </h1>

                <p className="text-gray-600">{output.Description}</p>

                <div className="space-y-4">
                  {output.Steps?.map((step, index) => (
                    <div
                      key={index}
                      className="group bg-white border border-gray-200/80 rounded-2xl p-6
    shadow-sm hover:shadow-md hover:border-gray-400
    transition-all duration-300"
                    >
                      {/* Step Header */}
                      <div className="flex items-center gap-4 mb-4">
                        <span
                          className="w-10 h-10 flex items-center justify-center
        rounded-xl bg-gray-900 text-white text-sm font-bold
        shadow-sm"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <h2 className="font-bold text-lg text-gray-950 tracking-tight">
                          {step.Stepheading}
                        </h2>
                      </div>

                      {/* Step Description */}
                      <p className="text-[14px] text-gray-600 leading-7 pl-1">
                        {step.Stepbody}
                      </p>

                      {/* Resources */}
                      <div className="mt-5 pt-4 border-t border-gray-100 flex items-start gap-3">
                        <div className="bg-gray-100 rounded-lg p-2">
                          <BookOpen size={17} className="text-gray-800" />
                        </div>

                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                            Learning Resources
                          </h3>

                          <p className="text-sm font-medium text-gray-900 mt-1">
                            {step.ResourcesName}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
