import React from "react";

const LandingPage = ({ onStart }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
    <div className="w-full max-w-xl mx-auto p-8 rounded-xl shadow-2xl bg-gray-800 flex flex-col items-center">
      <h1 className="text-3xl md:text-5xl font-extrabold mb-6 text-center">
        Think you can afford creating a life?<br />
        <span className="text-pink-500">Let’s test that.</span>
      </h1>
      <button
        className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg transition duration-200 mb-4"
        onClick={onStart}
      >
        Start the Experiment
      </button>
      <p className="text-gray-300 text-lg text-center mt-2">
        Warning: contains math, misery, and dice.
      </p>
    </div>
  </div>
);

export default LandingPage;
