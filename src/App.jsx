import React from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

export default function App() {
  const [generatedDieNums, setGeneratedDieNums] =
    React.useState(generateAllNewDice());

  let gameWon = false;

  if (
    generatedDieNums.every((die) => die.isHeld) &&
    generatedDieNums.every((die) => die.value === generatedDieNums[0].value)
  ) {
    gameWon = true;
  }

  function hold(id) {
    setGeneratedDieNums((prevDieNums) =>
      prevDieNums.map((die) => {
        return die.id === id ? { ...die, isHeld: !die.isHeld } : die;
      }),
    );
  }

  function rollDice() {
    if (!gameWon) {
      setGeneratedDieNums((prevDieNums) =>
        prevDieNums.map((die) => {
          return die.isHeld
            ? die
            : { ...die, value: Math.ceil(Math.random() * 6) };
        }),
      );
    } else {
      setGeneratedDieNums(generateAllNewDice());
    }
  }

  function generateAllNewDice() {
    return Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid(),
      }));
  }

  const diceElements = generatedDieNums.map((dieObject) => (
    <Die
      hold={hold}
      id={dieObject.id}
      key={dieObject.id}
      value={dieObject.value}
      isHeld={dieObject.isHeld}
    ></Die>
  ));

  return (
    <main>
      {gameWon && <Confetti />}
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="container">{diceElements}</div>
      <button className="roll-dice" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}
