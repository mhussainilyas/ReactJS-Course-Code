import React from "react";
import ChildComponent from "./ChildComponent";

function ParentComponent({ name, setName }) {
  return (
    <div>
      <h1>ParentComponent</h1>
      <ChildComponent name={name} setName={setName} />
    </div>
  );
}

export default ParentComponent;
