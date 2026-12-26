import React from "react";

function ChildComponent({ name, setName }) {
  return (
    <div>
      <h1>ChildComponent</h1>
      <p>
        Current user name is <b>{name}</b>
      </p>
      <button onClick={() => setName("Suleman")}>Update User's Name</button>
      <button onClick={() => setName("Hussain")}>Reset User's Name</button>
    </div>
  );
}

export default ChildComponent;
