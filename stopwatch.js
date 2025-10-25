// ...existing code...
import React, { useState, useRef, useEffect } from "react";

function App() {
  const [timeMs, setTimeMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const startRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      // start from previously elapsed time to allow resume
      startRef.current = Date.now() - timeMs;
      intervalRef.current = setInterval(() => {
        setTimeMs(Date.now() - startRef.current);
      }, 100); // update 10x/s for reasonable smoothness
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(centiseconds).padStart(2, "0")}`;
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>⏱ Stopwatch</h1>
      <h2 style={{ fontSize: "3rem" }}>{formatTime(timeMs)}</h2>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setIsRunning((r) => !r)}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            fontSize: "16px",
            backgroundColor: isRunning ? "#f44336" : "#4CAF50",
            color: "white",
            border: "2px solid rgba(0,0,0,0.15)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {isRunning ? "Stop" : "Start"}
        </button>

        <button
          onClick={() => {
            setIsRunning(false);
            setTimeMs(0);
          }}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#2196F3",
            color: "white",
            border: "2px solid rgba(0,0,0,0.15)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
// ...existing code...