import React, { useState } from "react";
import Button from "./Button";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { RiResetLeftFill } from "react-icons/ri";
import { PiArrowsCounterClockwiseFill } from "react-icons/pi";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h1 className="counter-heading">
        <PiArrowsCounterClockwiseFill /> Counter App
      </h1>
      <h2 className="counter-value">{count.toString().padStart(2, "0")}</h2>
      <div className="counter-actions">
        <Button handleClickFunc={() => setCount(count + 1)}>
          <FaMinus /> Increment
        </Button>
        <Button handleClickFunc={() => setCount(0)}>
          <RiResetLeftFill /> Reset
        </Button>
        <Button handleClickFunc={() => setCount(count - 1)}>
          <FaPlus /> Decrement
        </Button>
      </div>
    </div>
  );
}

export default Counter;
