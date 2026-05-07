import { useState } from "react";

interface Props {
  athleteId: number;
  onLisa: (athleteId: number, spordiala: string, tulemus: number) => void;
}

function ResultForm({ athleteId, onLisa }: Props) {
  const [spordiala, setSpordiala] = useState("100m");
  const [tulemus, setTulemus] = useState("");

  return (
    <div style={{ marginLeft: "1rem", display: "inline" }}>
      <select value={spordiala} onChange={(e) => setSpordiala(e.target.value)}>
        <option value="100m">100m</option>
        <option value="kaugushüpe">Kaugushüpe</option>
      </select>
      <input
        placeholder="Tulemus"
        value={tulemus}
        onChange={(e) => setTulemus(e.target.value)}
        style={{ width: "80px", marginLeft: "0.5rem" }}
      />
      <button
        onClick={() => { onLisa(athleteId, spordiala, parseFloat(tulemus)); setTulemus(""); }}
        style={{ marginLeft: "0.5rem" }}
      >
        Lisa tulemus
      </button>
    </div>
  );
}

export default ResultForm;