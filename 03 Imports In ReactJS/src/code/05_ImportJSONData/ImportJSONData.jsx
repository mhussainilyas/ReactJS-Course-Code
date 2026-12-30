import React from "react";
import data from "./data.json";

function ImportJSONData() {
  return (
    <div>
      <h1>ImportJSONData</h1>
      {data.map((user, index) => (
        <div key={index}>
          <p>User ID: {user.id}</p>
          <h2>Mr. {user.name}</h2>
          <p>{user.age} years old</p>
        </div>
      ))}
    </div>
  );
}

export default ImportJSONData;
