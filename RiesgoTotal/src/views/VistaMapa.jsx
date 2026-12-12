import { useState } from "react";
import MapaLima from "../components/MapaLima";
import NivelBadge from "../components/NivelBadge";
import LeyendaNiveles from "../components/LeyendaNiveles";
import distritos from "../data/distritos.json";
import { DEPARTAMENTOS, TIPOS_RIESGO, buscarDistrito } from "../utils/riesgo";

function cumpleFiltros(distrito, departamento, tipo) {
  const okDepartamento = distrito.departamento === departamento;
  const okTipo = tipo === "todos" || distrito.riesgos.includes(tipo);
  return okDepartamento && okTipo;
}

export default function VistaMapa({ distritoInicial, onNavegar }) {
  const inicial = distritoInicial ? buscarDistrito(distritoInicial) : null;

  const [departamento, setDepartamento] = useState(inicial?.departamento ?? "Lima");
  const [distritoId, setDistritoId] = useState(inicial?.id ?? "");
  const [tipo, setTipo] = useState("todos");
  const [error, setError] = useState("");

  const [resultadoId, setResultadoId] = useState(inicial?.id ?? null);
  const resultado = resultadoId ? buscarDistrito(resultadoId) : null;

  const opcionesDistrito = distritos.filter((d) => cumpleFiltros(d, departamento, tipo));
  const atenuados = distritos.filter((d) => !cumpleFiltros(d, departamento, tipo)).map((d) => d.id);

  const cambiarDepartamento = (valor) => {
    setDepartamento(valor);
    setDistritoId("");
  };

  const cambiarTipo = (valor) => {
    setTipo(valor);
    const actual = buscarDistrito(distritoId);
    if (actual && valor !== "todos" && !actual.riesgos.includes(valor)) setDistritoId("");
  };

  const buscar = (e) => {
    e.preventDefault();
    if (!distritoId) {
      setError("Selecciona un distrito para ver su nivel de riesgo.");
      return;
    }
    setError("");
    setResultadoId(distritoId);
  };

  const seleccionarEnMapa = (id) => {
    const d = buscarDistrito(id);
    setDepartamento(d.departamento);
    setTipo("todos");
    setDistritoId(id);
    setResultadoId(id);
    setError("");
  };

  return (
    <section className="vista-mapa">
      <form className="card filtros" onSubmit={buscar}>
        <label className="campo">
          <span>Departamento</span>
          <select value={departamento} onChange={(e) => cambiarDepartamento(e.target.value)}>
            {DEPARTAMENTOS.map((dep) => (
              <option key={dep} value={dep}>{dep}</option>
            ))}
          </select>
        </label>
        <label className="campo">
          <span>Distrito</span>
          <select
            value={distritoId}
            onChange={(e) => setDistritoId(e.target.value)}
            aria-invalid={error ? "true" : undefined}
          >
            <option value="">Seleccione su distrito</option>
            {opcionesDistrito.map((d) => (
              <option key={d.id} value={d.id}>{d.nombre}</option>
            ))}
          </select>
        </label>
        <label className="campo">
          <span>Tipo de riesgo</span>
          <select value={tipo} onChange={(e) => cambiarTipo(e.target.value)}>
            <option value="todos">Todos</option>
            <option value="huaico">Huaico</option>
            <option value="inundacion">Inundación</option>
          </select>
        </label>
        <button type="submit" className="btn btn-primary">Buscar</button>
        {error && <p className="mensaje mensaje-error filtros-error">{error}</p>}
      </form>

      <div className="mapa-grid">
        <div className="card">
          <MapaLima
            distritos={distritos}
            seleccionadoId={resultadoId}
            atenuados={atenuados}
            onSeleccionar={seleccionarEnMapa}
          />
        </div>

        <div className="mapa-panel">
          <article className="card">
            <h2 className="card-title">Resultado del distrito</h2>
            {resultado ? (
              <>
                <h3 className="resultado-nombre">{resultado.nombre}</h3>
                <div className="dato">
                  <strong>Nivel de riesgo:</strong> <NivelBadge nivel={resultado.nivel} />
                </div>
                <div className="dato">
                  <strong>Riesgo principal:</strong> {TIPOS_RIESGO[resultado.riesgoPrincipal]}
                </div>
                <p className="resultado-desc">{resultado.descripcion}</p>
                <button
                  type="button"
                  className="btn btn-outline btn-block"
                  onClick={() => onNavegar("que-hacer")}
                >
                  ¿Qué hacer ante un {TIPOS_RIESGO[resultado.riesgoPrincipal].toLowerCase()}?
                </button>
              </>
            ) : (
              <p className="vacio">Elige un distrito y presiona <strong>Buscar</strong>, o haz clic en un punto del mapa.</p>
            )}
          </article>

          {resultado && (
            <article className="card">
              <h2 className="card-title">Puntos de evacuación cercanos</h2>
              <ol className="lista-items">
                {resultado.evacuacion.map((punto, i) => (
                  <li key={punto.nombre} className="item-evacuacion">
                    <span className="evac-num" aria-hidden="true">{i + 1}</span>
                    <span>
                      <span className="item-titulo">{punto.nombre}</span>
                      <span className="item-desc">{punto.direccion} · {punto.distancia}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </article>
          )}

          <LeyendaNiveles />
        </div>
      </div>
    </section>
  );
}
