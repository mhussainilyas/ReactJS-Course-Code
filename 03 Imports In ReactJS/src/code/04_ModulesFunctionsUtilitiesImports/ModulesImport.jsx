import React from "react";
import addTwoNumbers, { multiplyTwoNumbers, name } from "./utilities";

function ModulesImport() {
  return (
    <div>
      <h1>ModulesImport</h1>
      <p>Sum result: {addTwoNumbers(10, 20)}</p>
      <p>Product result: {multiplyTwoNumbers(2, 4)}</p>
      <p>Name: {name}</p>
    </div>
  );
}

export default ModulesImport;
