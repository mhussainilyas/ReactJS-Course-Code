import React, { useEffect, useState } from "react";

function Hooks() {
  // useState hook - It manages component state
  const [count, setCount] = useState(0);

  // useEffect hook - It handles side effects
  useEffect(() => {
    document.title = `Count is: ${count}`;
  }, [count]);

  return (
    <div>
      <h1>Hussain</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Hooks;
