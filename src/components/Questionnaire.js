import React, { useState } from "react";
import { Player } from "lottie-react";
// Example: import housingIcon from "../lottie/housing.json";
// Add more icons for each category as needed

const categoryIcons = {
  housing: null, // housingIcon,
  utilities: null,
  food: null,
  clothing: null,
  education: null,
  healthcare: null,
  entertainment: null,
  carehome: null,
  funeral: null,
};

const Questionnaire = ({ step, data, onAnswer }) => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-xl mx-auto p-8 rounded-xl shadow-2xl bg-gray-800 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-pink-400 flex items-center justify-center">
          {/* Lottie category icon */}
          <span className="w-10 h-10 mr-2">
            {/* {categoryIcons[data.id] && <Player autoplay loop src={categoryIcons[data.id]} />} */}
          </span>
          Step {step + 1}: {data.question}
        </h2>
        <div className="w-full">
          {data.options.map((opt, i) => (
            <button
              key={i}
              className={`bg-gray-700 hover:bg-pink-500 text-white font-bold py-2 px-4 rounded-full m-2 w-full transition duration-200 ${selected === i ? 'ring-4 ring-pink-400' : ''}`}
              onClick={() => {
                setSelected(i);
                setTimeout(() => onAnswer(opt), 900);
              }}
            >
              {opt.label} (£{opt.cost.toLocaleString()})
            </button>
          ))}
        </div>
        {selected !== null && (
          <div className="text-pink-300 font-semibold mt-4 mb-4">
            {data.options[selected].line}
          </div>
        )}
      </div>
    </div>
  );
};

export default Questionnaire;
