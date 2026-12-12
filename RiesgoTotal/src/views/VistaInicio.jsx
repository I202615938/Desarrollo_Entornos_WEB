import { useState } from "react";
import MapaLima from "../components/MapaLima";
import NivelBadge from "../components/NivelBadge";
import distritos from "../data/distritos.json";
import useAhora from "../hooks/useAhora";
import { NIVELES, TIPOS_RIESGO, nivelMaximo, nombreDistrito, haceCuanto, formatearHora } from "../utils/riesgo";

const ALERTAS_VISIBLES = 4;

export default function VistaInicio({ alertas, totalReportes, onNavegar }) {
  const [mostrarTodas, setMostrarTodas] = useState(false);
  const ahora = useAhora();

  const nivelActual = nivelMaximo(alertas);
  const ultimaActualizacion = Math.max(...alertas.map((a) => a.fecha));

  const alertasOrdenadas = [...alertas].sort((a, b) => b.fecha - a.fecha);
  const alertasMostradas = mostrarTodas ? alertasOrdenadas : alertasOrdenadas.slice(0, ALERTAS_VISIBLES);

  return (
    <section className="vista-inicio">
      <div className={`alerta-banner nivel-${nivelActual}`} role="status">
        <span className="alerta-icono" aria-hidden="true">!</span>
        <div>
          <h1>Nivel de alerta actual: {NIVELES[nivelActual].label}</h1>
          <p>
            {NIVELES[nivelActual].mensaje} · Actualizado a las {formatearHora(ultimaActualizacion)}
          </p>
        </div>
      </div>

      <div className="inicio-grid">
        <div className="card">
          <h2 className="card-title">Mapa de zonas de riesgo</h2>
          <MapaLima distritos={distritos} onSeleccionar={(id) => onNavegar("mapa", id)} />
        </div>

        <aside className="card">
          <h2 className="card-title">
            Alertas activas <span className="contador">{alertas.length}</span>
          </h2>
          <ul className="lista-items">
            {alertasMostradas.map((alerta) => (
              <li key={alerta.id}>
                <button type="button" className="item-alerta" onClick={() => onNavegar("mapa", alerta.distritoId)}>
                  <span className="item-titulo">
                    {nombreDistrito(alerta.distritoId)} · {TIPOS_RIESGO[alerta.tipo]}
                  </span>
                  <span className="item-meta">
                    <NivelBadge nivel={alerta.nivel} /> {haceCuanto(alerta.fecha, ahora)}
                  </span>
                  <span className="item-desc">{alerta.mensaje}</span>
                </button>
              </li>
            ))}
          </ul>
          {alertas.length > ALERTAS_VISIBLES && (
            <button type="button" className="btn btn-outline btn-block" onClick={() => setMostrarTodas(!mostrarTodas)}>
              {mostrarTodas ? "Ver menos" : `Ver todas (${alertas.length})`}
            </button>
          )}
        </aside>
      </div>

      <div className="accesos-grid">
        <article className="card acceso">
          <span className="acceso-icono" aria-hidden="true">📢</span>
          <h2>Reportar incidente</h2>
          <p>¿Viste algo? Avísanos. Ya hay {totalReportes} reportes de la comunidad.</p>
          <button type="button" className="btn btn-primary" onClick={() => onNavegar("reportar")}>
            Reportar
          </button>
        </article>
        <article className="card acceso">
          <span className="acceso-icono" aria-hidden="true">🧭</span>
          <h2>¿Qué hacer?</h2>
          <p>Qué hacer antes, durante y después de un huaico o inundación.</p>
          <button type="button" className="btn btn-outline" onClick={() => onNavegar("que-hacer")}>
            Ver guía
          </button>
        </article>
        <article className="card acceso">
          <span className="acceso-icono" aria-hidden="true">📞</span>
          <h2>Contactos de emergencia</h2>
          <p>105 · 116 · 115 · INDECI</p>
          <button type="button" className="btn btn-outline" onClick={() => onNavegar("contactos")}>
            Ver contactos
          </button>
        </article>
      </div>
    </section>
  );
}
