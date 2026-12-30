import React from "react";
// Import default exported component
import DefaultExport from "./DefaultExport";

function DefaultImport() {
  return (
    <div>
      <h1>This is DefaultImport Component</h1>
      <DefaultExport />
    </div>
  );
}

export default DefaultImport;
