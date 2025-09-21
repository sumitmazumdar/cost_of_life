import React, { useEffect, useRef, useState } from "react";

const AVERAGE_SALARY = 30000; // GBP/year
const WORK_HOURS_PER_YEAR = 2000; // 40hr/week * 50 weeks

const Results = ({ answers, diceEvent, total, verdicts, onRestart }) => {
  const [animatedTotal, setAnimatedTotal] = React.useState(0);
  const intervalRef = useRef();
  const [payMethod, setPayMethod] = useState(null);
  const [yearsRequired, setYearsRequired] = useState(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setAnimatedTotal((prev) => {
        if (prev < total) {
          return Math.min(total, prev + Math.ceil((total - prev) / 20));
        } else {
          clearInterval(intervalRef.current);
          return total;
        }
      });
    }, 40);
    return () => clearInterval(intervalRef.current);
  }, [total]);

  useEffect(() => {
    if (payMethod === "time") {
      setYearsRequired((total / AVERAGE_SALARY).toFixed(1));
    }
  }, [payMethod, total]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-900">
      <div className="w-full max-w-xl mx-auto p-8 rounded-xl shadow-2xl bg-white flex flex-col items-center border border-gray-300">
        <div className="mb-4 text-2xl font-extrabold text-pink-600 text-center">Adoption Receipt</div>
        <div id="animatedTotal" className="mb-4 text-3xl font-mono font-bold text-green-700 bg-gray-50 p-2 rounded">
          Total Due: £{animatedTotal.toLocaleString()}
        </div>
        <ul className="text-left text-sm font-mono text-gray-700 mb-4 w-full border-t border-b border-gray-300 py-4">
          {answers.map((b, i) => (
            <li key={i} className="mb-2">
              <span className="font-bold">{b.label}</span> — £{b.cost.toLocaleString()}<br />
              <span className="text-pink-400">{b.line}</span>
            </li>
          ))}
          {diceEvent && (
            <li className="mb-2">
              <span className="font-bold">{diceEvent.label}</span> — {diceEvent.costMultiplier ? `×${diceEvent.costMultiplier}` : (diceEvent.costAdd ? `+£${diceEvent.costAdd.toLocaleString()}` : '')}<br />
              <span className="text-pink-400">{diceEvent.line}</span>
            </li>
          )}
        </ul>
        <div className="text-pink-600 text-lg font-bold mb-4">
          {verdicts[Math.floor(Math.random() * verdicts.length)]}
        </div>
        {!payMethod && (
          <div className="mb-4 w-full flex flex-col items-center">
            <div className="mb-2 text-base font-semibold">How would you like to pay?</div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full mb-2" onClick={() => setPayMethod("money")}>I have the money</button>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-6 rounded-full" onClick={() => setPayMethod("time")}>Pay with my time</button>
          </div>
        )}
        {payMethod === "money" && (
          <div className="text-green-700 font-bold text-lg mb-4">Congrats, you can afford it. Enjoy your lifetime subscription to misery!</div>
        )}
        {payMethod === "time" && (
          <div className="text-yellow-700 font-bold text-lg mb-4">
            You’ll need to work <span className="underline">{yearsRequired}</span> years at the average salary to pay for this child.<br />
            That’s <span className="underline">{(yearsRequired * WORK_HOURS_PER_YEAR).toLocaleString()}</span> hours of your life.<br />
            <span className="text-pink-600">Still want to sign?</span>
          </div>
        )}
        <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-6 rounded-full mb-2" onClick={onRestart}>
          Try Again
        </button>
      </div>
    </div>
  );
};

export default Results;
