import { useState } from "react";
import { GUIAS_POR_EVENTO, MOCHILA_ITEMS, IMAGEN_MOCHILA } from "../data/queHacer";
import useLocalStorage from "../hooks/useLocalStorage";
import VisorImagen from "../components/VisorImagen";

const NOMBRE_EVENTO = { huaico: "huaico", inundacion: "inundación" };

function BarraProgreso({ marcados, total, texto, unidad }) {
  const porcentaje = total === 0 ? 0 : Math.round((marcados / total) * 100);
  return (
    <div className="progreso">
      <div className="progreso-texto">
        <span>{texto}</span>
        <strong>{marcados} de {total} {unidad} ({porcentaje}%)</strong>
      </div>
      <div className="progreso-barra" role="progressbar" aria-valuenow={porcentaje} aria-valuemin={0} aria-valuemax={100}>
        <div style={{ width: `${porcentaje}%` }} />
      </div>
    </div>
  );
}

export default function VistaQueHacer() {
  const [tipoEvento, setTipoEvento] = useState("huaico");
  const [checkedPasos, setCheckedPasos] = useLocalStorage("riesgo-total-pasos", {});
  const [checkedMochila, setCheckedMochila] = useLocalStorage("riesgo-total-mochila", {});
  const [imagenAmpliada, setImagenAmpliada] = useState(null);

  const guia = GUIAS_POR_EVENTO[tipoEvento];

  const totalPasos = Object.values(guia.columnas).flat().length;
  const pasosMarcados = Object.keys(checkedPasos).filter(
    (clave) => clave.startsWith(`${tipoEvento}-`) && checkedPasos[clave]
  ).length;
  const mochilaMarcada = Object.values(checkedMochila).filter(Boolean).length;

  const togglePaso = (key) => {
    setCheckedPasos((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleMochila = (index) => {
    setCheckedMochila((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const columnasConfig = [
    { key: "antes", titulo: "Antes", items: guia.columnas.antes },
    { key: "durante", titulo: "Durante", items: guia.columnas.durante },
    { key: "despues", titulo: "Después", items: guia.columnas.despues },
  ];

  return (
    <section className="que-hacer-view">
      <div className="section-banner">
        <div>
          <h1>{guia.titulo}</h1>
          <p className="section-subtitle">{guia.subtitulo}</p>
        </div>

        <div className="event-switcher" role="group" aria-label="Tipo de evento">
          <button
            type="button"
            className={`switch-btn ${tipoEvento === "huaico" ? "is-selected" : ""}`}
            onClick={() => setTipoEvento("huaico")}
          >
            Huaico
          </button>
          <button
            type="button"
            className={`switch-btn ${tipoEvento === "inundacion" ? "is-selected" : ""}`}
            onClick={() => setTipoEvento("inundacion")}
          >
            Inundación
          </button>
        </div>
      </div>

      <BarraProgreso
        marcados={pasosMarcados}
        total={totalPasos}
        unidad="pasos"
        texto={`¿Qué tan preparado estás ante ${tipoEvento === "huaico" ? "un huaico" : "una inundación"}?`}
      />

      <div className="phases-grid">
        {columnasConfig.map((col) => (
          <article key={col.key} className="phase-card">
            <h2>{col.titulo}</h2>

            <button
              type="button"
              className="infografia-btn"
              onClick={() =>
                setImagenAmpliada({
                  src: guia.imagenes[col.key],
                  titulo: `${col.titulo} de un ${NOMBRE_EVENTO[tipoEvento]}`,
                })
              }
            >
              <img src={guia.imagenes[col.key]} alt={`Infografía: qué hacer ${col.titulo.toLowerCase()} de un ${NOMBRE_EVENTO[tipoEvento]}`} />
              <span className="infografia-ampliar" aria-hidden="true">🔍 Ampliar</span>
            </button>

            <ul className="checklist">
              {col.items.map((texto, idx) => {
                const checkId = `${tipoEvento}-${col.key}-${idx}`;
                return (
                  <li key={checkId} className="checklist-row">
                    <label>
                      <input
                        type="checkbox"
                        checked={!!checkedPasos[checkId]}
                        onChange={() => togglePaso(checkId)}
                      />
                      <span>{texto}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>

      <div className="mochila-section">
        <figure className="mochila-media">
          <button
            type="button"
            className="infografia-btn"
            onClick={() => setImagenAmpliada({ src: IMAGEN_MOCHILA, titulo: "Mochila de emergencia" })}
          >
            <img
              src={IMAGEN_MOCHILA}
              alt="Ilustración de la mochila de emergencia con agua, botiquín, linterna, radio, silbato, manta, ropa extra y otros artículos"
            />
            <span className="infografia-ampliar" aria-hidden="true">🔍 Ampliar</span>
          </button>
          <figcaption>
            {mochilaMarcada === MOCHILA_ITEMS.length ? "¡Mochila lista! 🎉" : "Arma tu mochila de emergencia"}
          </figcaption>
        </figure>

        <div className="mochila-box">
          <h2>Mochila de emergencia</h2>
          <BarraProgreso marcados={mochilaMarcada} total={MOCHILA_ITEMS.length} unidad="artículos" texto="Artículos listos" />
          <ul className="mochila-grid">
            {MOCHILA_ITEMS.map((item, idx) => (
              <li key={item} className="checklist-row">
                <label>
                  <input
                    type="checkbox"
                    checked={!!checkedMochila[idx]}
                    onChange={() => toggleMochila(idx)}
                  />
                  <span>{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {imagenAmpliada && <VisorImagen imagen={imagenAmpliada} onCerrar={() => setImagenAmpliada(null)} />}
    </section>
  );
}
