import React, { useState } from "react";
import api from "../services/api";
import ResultTable from "./ResultTable";
import ProcessInput from "./ProcessInput";
function MVTSimulator() {

  const [memory, setMemory] = useState("");
  const [processes, setProcesses] = useState("");
  const [result, setResult] = useState([]);

  const handleRun = async () => {

    try {

      const response = await api.post("/mvt", {
        memory: Number(memory),
        processes: processes
          .split(",")
          .map(Number),
      });

      setResult(response.data.data);

    } catch {

      alert("Server Error");

    }

  };

  return (

    <div className="card">

      <h2>MVT Simulation</h2>

      <input
        type="number"
        placeholder="Total Memory"
        value={memory}
        onChange={(e) =>
          setMemory(e.target.value)
        }
      />

      <br /><br />

     <ProcessInput
  title="MVT Simulation"
  memory={memory}
  setMemory={setMemory}
  processes={processes}
  setProcesses={setProcesses}
  onRun={handleRun}
/>

      <ResultTable data={result} />

    </div>

  );

}

export default MVTSimulator;