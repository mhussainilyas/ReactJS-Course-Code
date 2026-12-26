import React from "react";

// Importing Jsx Component from another file
import UserDetail from "./UserDetail";
import UserImage from "./UserImage";

export default function MainComponent() {
  return (
    <div>
      <h1>Muhammad Hussain</h1>

      {/* Calling Child Components */}
      <UserDetail />
      <UserImage />
    </div>
  );
}
