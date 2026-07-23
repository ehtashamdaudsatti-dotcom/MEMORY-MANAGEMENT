import React from "react";

function ProcessInput({
  memory,
  setMemory,
  processes,
  setProcesses,
  onRun,
  title,
}) {
  return (
    <div className="card">

      <h2>{title}</h2>

      <div>

        <label>Total Memory</label>

        <br />

        <input
          type="number"
          placeholder="Enter Total Memory"
          value={memory}
          onChange={(e) => setMemory(e.target.value)}
        />

      </div>

      <br />

      <div>

        <label>Processes</label>

        <br />

        <input
          type="text"
          placeholder="Example: 80,60,90,120"
          value={processes}
          onChange={(e) => setProcesses(e.target.value)}
        />

      </div>

      <br />

      <button onClick={onRun}>
        Run Simulation
      </button>

    </div>
  );
}

export default ProcessInput;