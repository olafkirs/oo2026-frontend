import type { Athlete } from "../models/Athlete";
import ResultForm from "./ResultForm";

interface Props {
  sportlased: Athlete[];
  onKustuta: (id: number) => void;
  onLisaTulemus: (athleteId: number, spordiala: string, tulemus: number) => void;
}

function AthleteList({ sportlased, onKustuta, onLisaTulemus }: Props) {
  return (
    <div>
      {sportlased.map((s) => (
        <div key={s.id} style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "0.5rem" }}>
          <strong>{s.nimi}</strong> ({s.riik})
          <button onClick={() => onKustuta(s.id)} style={{ marginLeft: "1rem", color: "red" }}>
            Kustuta
          </button>
          <ResultForm athleteId={s.id} onLisa={onLisaTulemus} />
          
          {s.tulemused && s.tulemused.length > 0 && (
            <ul>
              {s.tulemused.map((t: any) => (
                <li key={t.id}>{t.spordiala}: {t.tulemus}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default AthleteList;