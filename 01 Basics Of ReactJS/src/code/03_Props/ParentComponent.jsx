import React from "react";
import ChildComponent from "./ChildComponent";

function ParentComponent() {
  return (
    <div>
      <ChildComponent name="Hussain" age={21} isStudent={true} />
      <ChildComponent name="Suleman" age={22} isStudent={false} />
    </div>
  );
}

export default ParentComponent;
