import { useEffect, useRef, useState } from "react";

const Stopwatch = () => {
  const [message, setMessage] = useState("");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(0);

  const handleStop = () => {
    setRunning(false);
    clearInterval(intervalID.current);
  };

  const intervalID = useRef(null);
  const handleStart = () => {
    intervalID.current = setInterval(() => {
      setElapsed(Date.now() - startRef.current);
    }, 10);
  };

  const hours = Math.floor(elapsed / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);
  const centiseconds = Math.floor((elapsed % 1000) / 10);

  return (
    <>
      <div className="stopwatchDiv">
        <h1 className="timeLabel">
          {String(hours).padStart(2, 0)}:{String(minutes).padStart(2, 0)}:
          {String(seconds).padStart(2, 0)}:{String(centiseconds).padStart(2, 0)}
        </h1>
      </div>

      <button
        className="startBtn"
        onClick={() => {
          if (running === true) {
            setMessage("Stop the timer first.");
            setTimeout(() => {
              setMessage("");
            }, 1000);
          } else {
            startRef.current = Date.now() - elapsed;
            handleStart();
            setRunning(true);
          }
        }}
      >
        Start
      </button>

      <button className="resetBtn" onClick={() => setElapsed(0)}>
        Reset
      </button>

      <button
        className="stopBtn"
        onClick={() => {
          setRunning(false);
          clearInterval(intervalID.current);
        }}
      >
        Stop
      </button>
      <h2>{message}</h2>
    </>
  );
};

export default Stopwatch;
