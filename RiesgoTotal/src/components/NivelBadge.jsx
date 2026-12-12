import { NIVELES } from "../utils/riesgo";

export default function NivelBadge({ nivel, prefijo = "" }) {
  return (
    <span className={`nivel-badge nivel-${nivel}`}>
      <span className="nivel-dot" aria-hidden="true" />
      {prefijo}
      {NIVELES[nivel].label}
    </span>
  );
}
