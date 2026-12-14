import { useState } from "react";
import contactosEmergencia from "../data/contactos.json";
import useLocalStorage from "../hooks/useLocalStorage";

const REGEX_CELULAR = /^9\d{8}$/;

function formatearCelular(numero) {
  return numero.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
}

export default function VistaContactos() {
  const [misContactos, setMisContactos] = useLocalStorage("riesgo-total-contactos", []);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [errores, setErrores] = useState({});

  const agregar = (e) => {
    e.preventDefault();
    const numeroLimpio = telefono.replace(/\s/g, "");
    const nuevosErrores = {};

    if (nombre.trim().length < 2) nuevosErrores.nombre = "Escribe un nombre.";
    if (!REGEX_CELULAR.test(numeroLimpio)) {
      nuevosErrores.telefono = "Debe tener 9 dígitos y empezar con 9.";
    } else if (misContactos.some((c) => c.telefono === numeroLimpio)) {
      nuevosErrores.telefono = "Ese número ya está en tu lista.";
    }

    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setMisContactos([...misContactos, { id: Date.now(), nombre: nombre.trim(), telefono: numeroLimpio }]);
    setNombre("");
    setTelefono("");
  };

  const eliminar = (id) => {
    setMisContactos(misContactos.filter((c) => c.id !== id));
  };

  return (
    <section className="vista-contactos">
      <div className="section-banner">
        <div>
          <h1>Contactos de emergencia</h1>
          <p className="section-subtitle">Toca "Llamar" para marcar directamente desde el celular.</p>
        </div>
      </div>

      <div className="contactos-grid">
        {contactosEmergencia.map((c) => (
          <article key={c.id} className="card contacto-card">
            <img className="contacto-logo" src={import.meta.env.BASE_URL + c.imagen} alt={`Logo de ${c.nombre}`} />
            <h2>{c.nombre}</h2>
            <p className="contacto-numero">{c.numeroVisible ?? c.numero}</p>
            <p className="item-desc">{c.descripcion}</p>
            <a className="btn btn-primary" href={`tel:${c.numero}`}>Llamar</a>
          </article>
        ))}
      </div>

      <div className="card">
        <h2 className="card-title">Mis contactos personales</h2>
        <form className="form-contacto" onSubmit={agregar} noValidate>
          <label className="campo">
            <span>Nombre</span>
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej.: Mamá"
              aria-invalid={!!errores.nombre}
            />
            {errores.nombre && <small className="error-campo">{errores.nombre}</small>}
          </label>
          <label className="campo">
            <span>Teléfono</span>
            <input
              type="tel"
              inputMode="numeric"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="9XX XXX XXX"
              aria-invalid={!!errores.telefono}
            />
            {errores.telefono && <small className="error-campo">{errores.telefono}</small>}
          </label>
          <button type="submit" className="btn btn-primary">Agregar</button>
        </form>

        {misContactos.length === 0 ? (
          <p className="vacio">Aún no agregas contactos. Agrega a tu familia para llamarlos rápido en una emergencia.</p>
        ) : (
          <ul className="lista-items">
            {misContactos.map((c) => (
              <li key={c.id} className="item-contacto">
                <span>
                  <strong>{c.nombre}</strong> · {formatearCelular(c.telefono)}
                </span>
                <span className="item-acciones">
                  <a className="btn btn-outline btn-sm" href={`tel:${c.telefono}`}>Llamar</a>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => eliminar(c.id)}>
                    Eliminar
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="ayuda">Números referenciales con fines académicos. Verifícalos en las fuentes oficiales.</p>
    </section>
  );
}
