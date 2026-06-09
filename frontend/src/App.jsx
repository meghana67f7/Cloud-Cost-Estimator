import { useState } from "react";

function App() {
  const [provider, setProvider] = useState("AWS");
  const [instances, setInstances] = useState("");
  const [storage, setStorage] = useState("");
  const [bandwidth, setBandwidth] = useState("");

  return (
    <div style={{
      background: "#121212",
      minHeight: "100vh",
      color: "white",
      padding: "40px"
    }}>
      <h1>☁️ Cloud Cost Estimator</h1>

      <div style={{
        maxWidth: "500px",
        display: "flex",
        flexDirection: "column",
        gap: "15px"
      }}>
        <select
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
        >
          <option>AWS</option>
          <option>Azure</option>
          <option>GCP</option>
        </select>

        <input
          type="number"
          placeholder="Compute Instances"
          value={instances}
          onChange={(e) => setInstances(e.target.value)}
        />

        <input
          type="number"
          placeholder="Storage (GB)"
          value={storage}
          onChange={(e) => setStorage(e.target.value)}
        />

        <input
          type="number"
          placeholder="Bandwidth (GB)"
          value={bandwidth}
          onChange={(e) => setBandwidth(e.target.value)}
        />

        <button>
          Calculate Cost
        </button>
      </div>
    </div>
  );
}

export default App;