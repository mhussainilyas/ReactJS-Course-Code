import React from "react";

function Button({ children, handleClickFunc }) {
  return (
    <>
      <button onClick={handleClickFunc}>{children}</button>
    </>
  );
}

export default Button;
