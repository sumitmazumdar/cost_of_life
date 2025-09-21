import React, { useState } from "react";
import { Player } from "lottie-react";
// import diceAnimation from "../lottie/dice.json";

function getDiceEvent(diceEvents) {
  let rand = Math.random();
  let acc = 0;
  for (let i = 0; i < diceEvents.length; i++) {
    acc += diceEvents[i].chance;
    if (rand < acc) return diceEvents[i];
  }
  return null;
}

const DiceRoll = ({ diceEvents, total, onResult }) => {
  const [rolled, setRolled] = useState(false);
  const [event, setEvent] = useState(null);
  const [anim, setAnim] = useState(true);

  const handleRoll = () => {
    setAnim(false);
    const result = getDiceEvent(diceEvents);
    setEvent(result);
    setRolled(true);
    let newTotal = total;
    if (result) {
      if (result.costMultiplier) newTotal = Math.round(newTotal * result.costMultiplier);
      if (result.costAdd) newTotal += result.costAdd;
    }
    setTimeout(() => onResult(result, newTotal), 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-xl mx-auto p-8 rounded-xl shadow-2xl bg-gray-800 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-pink-400">🎲 Dice Roll: Fate Decides</h2>
        <div className="flex flex-col items-center justify-center">
          {/* Lottie dice animation */}
          <div className="w-24 h-24 mb-4">
            {/* <Player autoplay loop src={diceAnimation} /> */}
            <span className={`w-20 h-20 bg-pink-500 rounded-full flex items-center justify-center text-4xl font-extrabold ${anim ? 'animate-bounce' : ''}`}>{rolled ? (event ? event.label : 'Safe!') : '🎲'}</span>
          </div>
          {!rolled && (
            <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-6 rounded-full" onClick={handleRoll}>
              Roll the Dice
            </button>
          )}
        </div>
        {rolled && event && (
          <div className="text-pink-300 font-semibold mt-4 mb-4">{event.line}</div>
        )}
      </div>
    </div>
  );
};

export default DiceRoll;
