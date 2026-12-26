import React, { useState } from "react";
import ParentComponent from "./ParentComponent";

function GrandComponent() {
  const [name, setName] = useState("Hussain");

  return (
    <div>
      <h1>GrandComponent</h1>
      <ParentComponent name={name} setName={setName} />
    </div>
  );
}

export default GrandComponent;
