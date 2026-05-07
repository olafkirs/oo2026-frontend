import { useEffect, useState } from "react";
import type { Athlete } from "../models/Athlete";
import AthleteForm from "../components/AthleteForm";
import AthleteList from "../components/AthleteList";

function HomePage() {
  const [sportlased, setSportlased] = useState<Athlete[]>([]);
  const [riikFilter, setRiikFilter] = useState("");

  const getSportlased = () => {
    fetch("http://localhost:8080/sportlased")
      .then((res) => res.json())
      .then((data) => setSportlased(data));
  };

  useEffect(() => {
    getSportlased();
  }, []);

  const lisaSportlane = (nimi: string, riik: string) => {
    fetch("http://localhost:8080/sportlased", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nimi, riik }),
    }).then(() => getSportlased());
  };

  const kustutaSportlane = (id: number) => {
    fetch(`http://localhost:8080/sportlased/${id}`, {
      method: "DELETE",
    }).then(() => getSportlased());
  };

  const filterRiigi = () => {
    fetch(`http://localhost:8080/sportlased/filter?riik=${riikFilter}`)
      .then((res) => res.json())
      .then((data) => setSportlased(data));
  };

  const sortPunktisumma = () => {
    fetch("http://localhost:8080/sportlased/sort")
      .then((res) => res.json())
      .then((data) => setSportlased(data));
  };

  const lisaTulemus = (athleteId: number, spordiala: string, tulemus: number) => {
  fetch(`http://localhost:8080/sportlased/${athleteId}/tulemused`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ spordiala, tulemus }),
  }).then(() => getSportlased());
};

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Kümnevõistlus</h1>

      <AthleteForm onLisa={lisaSportlane} />

      <div style={{ margin: "1rem 0" }}>
        <input
          placeholder="Filtreeri riigi järgi"
          value={riikFilter}
          onChange={(e) => setRiikFilter(e.target.value)}
        />
        <button onClick={filterRiigi} style={{ marginLeft: "0.5rem" }}>
          Filtreeri
        </button>
        <button onClick={getSportlased} style={{ marginLeft: "0.5rem" }}>
          Näita kõiki
        </button>
        <button onClick={sortPunktisumma} style={{ marginLeft: "0.5rem" }}>
          Sorteeri punktide järgi
        </button>
      </div>

      <AthleteList sportlased={sportlased} onKustuta={kustutaSportlane} onLisaTulemus={lisaTulemus} />
    </div>
  );
}

export default HomePage;