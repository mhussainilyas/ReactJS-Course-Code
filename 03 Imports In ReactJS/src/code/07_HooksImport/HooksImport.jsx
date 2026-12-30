import React, { useEffect, useState } from "react";

export default function HooksImport() {
  const [name, setName] = useState("Hussain");

  useEffect(() => {
    console.log(name);
  }, [name]);

  return (
    <div>
      <h1>HooksImport</h1>
      <p>Hye! {name}, how are you ?</p>
      <button onClick={() => setName("Suleman")}>Update Name</button>
      <button onClick={() => setName("Hussain")}>Reset Name</button>
    </div>
  );
}
