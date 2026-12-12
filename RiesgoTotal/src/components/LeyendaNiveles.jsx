import { NIVELES } from "../utils/riesgo";
import NivelBadge from "./NivelBadge";

export default function LeyendaNiveles() {
  return (
    <div className="leyenda">
      <strong>Leyenda:</strong>
      {Object.keys(NIVELES).map((nivel) => (
        <NivelBadge key={nivel} nivel={nivel} />
      ))}
    </div>
  );
}
