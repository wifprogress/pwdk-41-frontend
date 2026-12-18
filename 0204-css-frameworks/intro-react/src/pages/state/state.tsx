import { useState } from "react";

export default function StatePage() {
  const [counter, setCounter] = useState<number>(0);

  const addCounter = () => {
    setCounter((prev) => prev + 1);
  };

  const resetCounter = () => {
    setCounter(0);
  };

  return (
    <>
      <div className="flex justify-center items-center gap-4">
        <h1 className="text-2xl">{counter}</h1>
        <button className="btn bg-green-500 text-white" onClick={addCounter}>
          add 1
        </button>

        <button className="btn bg-red-500 text-black" onClick={resetCounter}>
          RESET
        </button>
      </div>
    </>
  );
}

// declarative function => component
// arrow function => logic
