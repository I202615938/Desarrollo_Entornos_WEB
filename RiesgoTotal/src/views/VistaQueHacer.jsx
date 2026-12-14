import { useState } from "react";
import { GUIAS_POR_EVENTO, MOCHILA_ITEMS, IMAGEN_MOCHILA } from "../data/queHacer";
import VisorImagen from "../components/VisorImagen";

const NOMBRE_EVENTO = { huaico: "huaico", inundacion: "inundación" };


export default function VistaQueHacer() {
  const [tipoEvento, setTipoEvento] = useState("huaico");
  const [imagenAmpliada, setImagenAmpliada] = useState(null);

  const guia = GUIAS_POR_EVENTO[tipoEvento];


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

            <ul className="guide-list">
              {col.items.map((texto, idx) => (
                <li key= {`${tipoEvento}-${col.key}-${idx}`} className="guide-list-item">
                {texto}
                </li>
              ))}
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
        </figure>

        <div className="mochila-box">
          <h2>Mochila de emergencia</h2>
          <ul className="guide-list">
            {MOCHILA_ITEMS.map((item) => (
              <li key={item} className="guide-list-item">
                {item}
              </li>
               ))}
          </ul>
        </div>
      </div>

      {imagenAmpliada && <VisorImagen imagen={imagenAmpliada} onCerrar={() => setImagenAmpliada(null)} />}
    </section>
  );
}


      {imagenAmpliada && <VisorImagen imagen={imagenAmpliada} onCerrar={() => setImagenAmpliada(null)} />}
    </section>
  );
}
