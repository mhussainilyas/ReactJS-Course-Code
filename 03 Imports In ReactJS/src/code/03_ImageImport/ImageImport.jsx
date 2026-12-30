import React from "react";
import NeonReactBlueImg from "../../assets/NeonReactBlueImg.jpg";

export default function ImageImport() {
  return (
    <div>
      <h1>This is ImageImport Component</h1>

      {/* Import image using relative path */}
      <img src="./src/assets/NeonReactBlueImg.jpg" alt="image..." />

      {/* Access image from public folder */}
      <img src="/NeonReactOrangeImg.jpg" alt="image..." />

      {/* Import image using ES6 import (Recommended) */}
      <img src={NeonReactBlueImg} alt="image..." />
    </div>
  );
}
