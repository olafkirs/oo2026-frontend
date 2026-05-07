import { useEffect, useState } from "react";
import type { Athlete } from "../models/Athlete";
import AthleteForm from "../components/AthleteForm";
import AthleteList from "../components/AthleteList";

function HomePage() {
  const [sportlased, setSportlased] = useState<Athlete[]>([]);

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

  return (
    <div>
      <h1>Kümnevõistlus</h1>
      <AthleteForm onLisa={lisaSportlane} />
      <AthleteList sportlased={sportlased} onKustuta={kustutaSportlane} />
    </div>
  );
}

export default HomePage;