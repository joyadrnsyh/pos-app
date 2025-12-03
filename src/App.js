import React from "react";
import { POSProvider } from "./context/POSContext";
import Dashboard from "./pages/Dashboard";

const App = () => {
  return (
    <POSProvider>
      <Dashboard />
    </POSProvider>
  );
};

export default App;
