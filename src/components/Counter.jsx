import { useState } from "react";

const Counter = () => {
  let [number, setNumber] = useState(0);

  return (
    <>
      <h1 id="Header">{number}</h1>
      <button className="buttonCounter" onClick={() => setNumber(++number)}>
        increase
      </button>
      <button className="buttonCounter" onClick={() => setNumber(0)}>
        reset
      </button>
      <button className="buttonCounter" onClick={() => setNumber(--number)}>
        decrease
      </button>
    </>
  );
};

export default Counter;
