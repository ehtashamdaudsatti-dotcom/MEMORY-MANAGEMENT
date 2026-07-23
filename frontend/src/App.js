import React from "react";

import "./App.css";

import MFTSimulator from "./components/MFTSimulator";
import MVTSimulator from "./components/MVTSimulator";

function App() {

  return (

    <div className="container">

      <h1>

        Memory Management Simulator

      </h1>

      <MFTSimulator />

      <MVTSimulator />

    </div>

  );

}

export default App;