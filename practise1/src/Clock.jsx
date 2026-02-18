import React, { useRef, useState } from "react";

const Clock = () => {
    const valueRef = useRef(null);
    const [initial, setInitial] = useState(0);
  const start = () => {
    if (valueRef.current !== null) return;
    valueRef.current = setInterval(() => {
      setInitial((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(valueRef.current); // clear the interval and  persist the value
     valueRef.current=null
  };
  const reset=()=>{
    clearInterval(valueRef.current)
    valueRef.current=null
    setInitial(0)
  }


  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        color: "red",
        fontSize: "30px",
      }}
    >
      <div>
        <h1 style={{ color: "black" }}>{initial}</h1>
        <button onClick={start}>start</button>
        <button onClick={stop}>stop</button>
        <button onClick={reset}>reset</button>
      </div>
    </div>
  );
};

export default Clock;
