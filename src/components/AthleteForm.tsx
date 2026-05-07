import { useState } from "react";

interface Props {
  onLisa: (nimi: string, riik: string) => void;
}

function AthleteForm({ onLisa }: Props) {
  const [nimi, setNimi] = useState("");
  const [riik, setRiik] = useState("");

  return (
    <div>
      <input placeholder="Nimi" value={nimi} onChange={(e) => setNimi(e.target.value)} />
      <input placeholder="Riik" value={riik} onChange={(e) => setRiik(e.target.value)} />
      <button onClick={() => { onLisa(nimi, riik); setNimi(""); setRiik(""); }}>
        Lisa
      </button>
    </div>
  );
}

export default AthleteForm;