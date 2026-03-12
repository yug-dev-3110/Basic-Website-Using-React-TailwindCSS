import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

const features = [
  {
    title: "AI Code Completion",
    description:
      "Intelligent code suggestions powered by AI that learns from your coding patterns, Get real-time assistant with system, logic and best practice",
    codeSnippet: `async function handleSubmit(){
    // AI suggest next line
    const data = await fetch('/api/submit')
    // Auto-completed by AI
    }`,
    imagePosition: "left",
  },
  {
    title: "Automated Testing",
    description: "Generate comprehensive test suites automatically",
    codeSnippet: `async function handleSubmit(){
    // AI suggest next line
    const data = await fetch('/api/submit')
    // Auto-completed by AI
    }`,
    imagePosition: "right",
  },
  {
    title: "Smart Debugging",
    description: "Identify and fix before they reach production",
    codeSnippet: `async function handleSubmit(){
    // AI suggest next line
    const data = await fetch('/api/submit')
    // Auto-completed by AI
    }`,
    imagePosition: "left",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Your Complete Development
            </span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              WorkFLow
            </span>
          </h2>
        </div>
        <div className="space-y-16 sm:space-y-20 lg:space-y-32">
          {features.map((feature, key) => (
            <div
              key={key}
              className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 ${feature.imagePosition === "right" ? "lg:flex-row-reverse" : ""}`}
            >
              {/* image section */}
              <div className="flex-1 w-full">
                <div className="relative group">
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border bordre-gray-700/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 overflow-hidden group-hover:border-1 group-hover:border-blue-600/50 transition-all duration-300">
                    {/* IDE Interface */}
                    <div className="bg-gray-950 rounded-lg p-3 sm:p-4 font-mono text-xs sm:textsm">
                      <div className="flex items-center space-x-1 sm:space-x-2 mb-3 sm:mb-4">
                        <div className="flex items-center space-x-1 sm:space-x-2">
                          <div className="w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-red-500" />
                          <div className="w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-yellow-500" />
                          <div className="w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-green-500" />
                        </div>
                        <span className="text-gray-400 ml-2 sm:ml-4 text-xs sm:text-sm">
                          {feature.title}
                        </span>
                      </div>
                      <div>
                        <SyntaxHighlighter
                          language="javascript"
                          style={nightOwl}
                          customStyle={{
                            margin: 0,
                            paddingRight: "20vw",
                            borderRadius: "8px",
                            background: "transparent",
                            fontSize: "0.75rem",
                            lineHeight: 1.4,
                            height: "100%",
                            fontFamily: "arial",
                          }}
                          wrapLines={true}
                        >
                          {feature.codeSnippet}
                        </SyntaxHighlighter>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* text section */}
              <div className="flex-1 w-full">
                <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                  <h3 className="text-4xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-white">{feature.title}</h3>
                  <p className="text-gray-300 text-base text-xl sm:text-lg leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
