import React from "react";
// Import named exported component
import { NamedExport } from "./NamedExport";

export default function NamedImport() {
  return (
    <div>
      <h1>This is NamedImport Component</h1>
      <NamedExport />
    </div>
  );
}
