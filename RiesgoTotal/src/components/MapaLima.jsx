import { NIVELES } from "../utils/riesgo";

const DESPLAZAMIENTOS = [
  { dx: -28, dy: -26 },
  { dx: 30, dy: -18 },
  { dx: 6, dy: 32 },
];

export default function MapaLima({ distritos, seleccionadoId, atenuados = [], onSeleccionar }) {
  const seleccionado = distritos.find((d) => d.id === seleccionadoId);

  const manejarTecla = (e, id) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSeleccionar(id);
    }
  };

  return (
    <figure className="mapa">
      <svg viewBox="0 0 600 400" role="img" aria-label="Mapa esquemático de zonas de riesgo en Lima">
        <rect x="0" y="0" width="600" height="400" className="mapa-tierra" />
        <path d="M0 0 H45 C30 90 25 160 35 230 C45 300 70 350 120 400 H0 Z" className="mapa-oceano" />
        <text x="12" y="300" className="mapa-texto-oceano">Océano Pacífico</text>

        <path d="M590 20 C470 35 330 20 230 50 S110 110 40 135" className="mapa-rio" />
        <path d="M595 130 C540 150 470 175 420 200 S330 215 250 205 S120 195 45 192" className="mapa-rio" />
        <path d="M595 270 C510 285 450 300 390 300 S300 330 250 350 S170 385 140 400" className="mapa-rio" />
        <text x="470" y="30" className="mapa-texto-rio">Río Chillón</text>
        <text x="455" y="170" className="mapa-texto-rio">Río Rímac</text>
        <text x="470" y="270" className="mapa-texto-rio">Río Lurín</text>

        {seleccionado && (
          <circle
            cx={seleccionado.mapa.x}
            cy={seleccionado.mapa.y}
            r="52"
            className={`mapa-zona nivel-${seleccionado.nivel}`}
          />
        )}

        {distritos.map((d) => {
          const activo = d.id === seleccionadoId;
          const atenuado = atenuados.includes(d.id);
          return (
            <g
              key={d.id}
              className={`mapa-marcador nivel-${d.nivel} ${activo ? "is-activo" : ""} ${atenuado ? "is-atenuado" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={`${d.nombre}: riesgo ${NIVELES[d.nivel].label}`}
              onClick={() => onSeleccionar(d.id)}
              onKeyDown={(e) => manejarTecla(e, d.id)}
            >
              <circle cx={d.mapa.x} cy={d.mapa.y} r={activo ? 11 : 8} />
              <text x={d.mapa.x} y={d.mapa.y - 15} textAnchor="middle">
                {d.nombre}
              </text>
            </g>
          );
        })}

        {seleccionado &&
          seleccionado.evacuacion.map((punto, i) => (
            <g key={punto.nombre} className="mapa-evacuacion">
              <rect
                x={seleccionado.mapa.x + DESPLAZAMIENTOS[i].dx - 7}
                y={seleccionado.mapa.y + DESPLAZAMIENTOS[i].dy - 7}
                width="14"
                height="14"
                rx="3"
              />
              <text x={seleccionado.mapa.x + DESPLAZAMIENTOS[i].dx} y={seleccionado.mapa.y + DESPLAZAMIENTOS[i].dy + 4} textAnchor="middle">
                {i + 1}
              </text>
            </g>
          ))}
      </svg>
      <figcaption>
        Mapa referencial (no a escala). Haz clic en un distrito para ver su detalle.
        {seleccionado && " Los cuadros verdes numerados son puntos de evacuación."}
      </figcaption>
    </figure>
  );
}
