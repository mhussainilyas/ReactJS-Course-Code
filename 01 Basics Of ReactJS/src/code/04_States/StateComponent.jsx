import react, { useState } from "react";

export default function StateComponent() {
  const [count, setCount] = useState(0);

  function handleCountUpdate() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleCountUpdate}>Increment</button>
    </div>
  );
}
