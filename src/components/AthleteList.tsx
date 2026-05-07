import type { Athlete } from "../models/Athlete";

interface Props {
  sportlased: Athlete[];
  onKustuta: (id: number) => void;
}

function AthleteList({ sportlased, onKustuta }: Props) {
  return (
    <div>
      {sportlased.map((s) => (
        <div key={s.id}>
          {s.nimi} ({s.riik})
          <button onClick={() => onKustuta(s.id)}>Kustuta</button>
        </div>
      ))}
    </div>
  );
}

export default AthleteList;