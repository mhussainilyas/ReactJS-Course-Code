import React from "react";

export default function Jsx() {
  // Variable: Stores user's name
  let name = "Hussain";

  // Function: Generates username
  function getUsername(name) {
    return `@${name.toLowerCase()}${name.length}`;
  }

  // JSX: Returns UI elements
  return (
    <div className="container">
      <h1>Your name is {name}</h1>
      <p>The username for your name is {getUsername(name)}</p>
    </div>
  );
}
