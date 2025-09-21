import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import Questionnaire from "./components/Questionnaire";
import DiceRoll from "./components/DiceRoll";
import Results from "./components/Results";

const STEPS_BEFORE_DICE = 5;

function App() {
  const [questions, setQuestions] = useState(null);
  const [step, setStep] = useState(-1); // -1 = landing
  const [answers, setAnswers] = useState([]);
  const [total, setTotal] = useState(0);
  const [diceEvent, setDiceEvent] = useState(null);

  useEffect(() => {
    fetch("/data/questions.json")
      .then((res) => res.json())
      .then((data) => setQuestions(data));
  }, []);

  if (!questions) return <div className="text-center p-8">Loading...</div>;

  if (step === -1) {
    return <LandingPage onStart={() => setStep(0)} />;
  }

  if (step < STEPS_BEFORE_DICE) {
    return (
      <Questionnaire
        step={step}
        data={questions.steps[step]}
        onAnswer={(opt) => {
          setAnswers([...answers, opt]);
          setTotal(total + opt.cost);
          setStep(step + 1);
        }}
      />
    );
  }

  if (step === STEPS_BEFORE_DICE) {
    return (
      <DiceRoll
        diceEvents={questions.diceEvents}
        total={total}
        onResult={(event, newTotal) => {
          setDiceEvent(event);
          setTotal(newTotal);
          setStep(step + 1);
        }}
      />
    );
  }

  return (
    <Results
      answers={answers}
      diceEvent={diceEvent}
      total={total}
      verdicts={questions.finalVerdicts}
      onRestart={() => {
        setStep(-1);
        setAnswers([]);
        setTotal(0);
        setDiceEvent(null);
      }}
    />
  );
}

export default App;
