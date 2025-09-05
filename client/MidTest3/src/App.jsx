import React, { useState } from "react";
import AppRoutes from "./routers";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div className="container">
      <AppRoutes />
      <Toaster />
    </div>
  );
}

export default App;
