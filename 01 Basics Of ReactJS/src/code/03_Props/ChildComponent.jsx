import React from "react";

function ChildComponent(props) {
  return (
    <div>
      <h1>This is Child Component</h1>
      <h2>Name is {props.name}</h2>
      <p>You are {props.age} years old</p>
      <button disabled={!props.isStudent}>Enrollment</button>
    </div>
  );
}

export default ChildComponent;
