import { useState } from "react";
import distritos from "../data/distritos.json";
import useAhora from "../hooks/useAhora";
import { TIPOS_RIESGO, nombreDistrito, haceCuanto } from "../utils/riesgo";

const FORM_VACIO = { tipo: "", distritoId: "", ubicacion: "", descripcion: "" };
const MAX_DESCRIPCION = 300;

function validar(form) {
  const errores = {};
  if (!form.tipo) errores.tipo = "Elige el tipo de incidente.";
  if (!form.distritoId) errores.distritoId = "Elige un distrito.";
  if (form.ubicacion.trim().length < 5) errores.ubicacion = "Escribe una referencia (mínimo 5 caracteres).";
  if (form.descripcion.trim().length < 10) errores.descripcion = "Describe lo que ves (mínimo 10 caracteres).";
  return errores;
}

function recortar(texto, max = 70) {
  return texto.length > max ? `${texto.slice(0, max)}…` : texto;
}

export default function VistaReportar({ reportes, onAgregarReporte }) {
  const [form, setForm] = useState(FORM_VACIO);
  const [errores, setErrores] = useState({});
  const [foto, setFoto] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [ultimoId, setUltimoId] = useState(null);
  const ahora = useAhora();

  const cambiarCampo = (e) => {
    const { name, value } = e.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
    if (errores[name]) setErrores((anterior) => ({ ...anterior, [name]: undefined }));
  };

  const cambiarFoto = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    if (!archivo.type.startsWith("image/")) {
      setMensaje({ tipo: "error", texto: "El archivo debe ser una imagen (JPG, PNG…)." });
      return;
    }
    if (foto) URL.revokeObjectURL(foto.url);
    setFoto({ nombre: archivo.name, url: URL.createObjectURL(archivo) });
  };

  const quitarFoto = () => {
    if (foto) URL.revokeObjectURL(foto.url);
    setFoto(null);
  };

  const limpiar = () => {
    setForm(FORM_VACIO);
    setErrores({});
    setMensaje(null);
    quitarFoto();
  };

  const enviar = (e) => {
    e.preventDefault();
    const nuevosErrores = validar(form);
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      setMensaje({ tipo: "error", texto: "Completa los campos obligatorios marcados en rojo." });
      return;
    }

    const id = Date.now();
    onAgregarReporte({
      id,
      tipo: form.tipo,
      distritoId: form.distritoId,
      ubicacion: form.ubicacion.trim(),
      descripcion: form.descripcion.trim(),
      conFoto: Boolean(foto),
      fecha: id,
    });
    setUltimoId(id);
    setForm(FORM_VACIO);
    setErrores({});
    quitarFoto();
    setMensaje({ tipo: "ok", texto: "¡Reporte enviado! Ya aparece en la lista de reportes recientes." });
  };

  return (
    <section className="reportar-grid">
      <form className="card" onSubmit={enviar} noValidate>
        <h1 className="card-title">Reportar un incidente</h1>
        <p className="ayuda">Los campos con * son obligatorios</p>

        <label className="campo">
          <span>Tipo de incidente *</span>
          <select name="tipo" value={form.tipo} onChange={cambiarCampo} aria-invalid={!!errores.tipo}>
            <option value="">Seleccione</option>
            {Object.entries(TIPOS_RIESGO).map(([valor, texto]) => (
              <option key={valor} value={valor}>{texto}</option>
            ))}
          </select>
          {errores.tipo && <small className="error-campo">{errores.tipo}</small>}
        </label>

        <label className="campo">
          <span>Distrito *</span>
          <select name="distritoId" value={form.distritoId} onChange={cambiarCampo} aria-invalid={!!errores.distritoId}>
            <option value="">Seleccione</option>
            {distritos.map((d) => (
              <option key={d.id} value={d.id}>{d.nombre}</option>
            ))}
          </select>
          {errores.distritoId && <small className="error-campo">{errores.distritoId}</small>}
        </label>

        <label className="campo">
          <span>Ubicación o referencia *</span>
          <input
            name="ubicacion"
            value={form.ubicacion}
            onChange={cambiarCampo}
            placeholder="Ej.: altura del puente, cerca al colegio…"
            aria-invalid={!!errores.ubicacion}
          />
          {errores.ubicacion && <small className="error-campo">{errores.ubicacion}</small>}
        </label>

        <label className="campo">
          <span>Descripción *</span>
          <textarea
            name="descripcion"
            rows="4"
            maxLength={MAX_DESCRIPCION}
            value={form.descripcion}
            onChange={cambiarCampo}
            placeholder="Describe lo que estás viendo"
            aria-invalid={!!errores.descripcion}
          />
          <small className="contador-caracteres">{form.descripcion.length}/{MAX_DESCRIPCION}</small>
          {errores.descripcion && <small className="error-campo">{errores.descripcion}</small>}
        </label>

        <div className="campo">
          <span>Foto (opcional)</span>
          {foto ? (
            <div className="foto-preview">
              <img src={foto.url} alt="Vista previa de la foto del incidente" />
              <div>
                <p>{foto.nombre}</p>
                <button type="button" className="btn btn-outline btn-sm" onClick={quitarFoto}>Quitar foto</button>
              </div>
            </div>
          ) : (
            <label className="foto-drop">
              <input type="file" accept="image/*" onChange={cambiarFoto} />
              <span className="btn btn-outline btn-sm">Subir imagen</span>
            </label>
          )}
        </div>

        <div className="acciones">
          <button type="submit" className="btn btn-primary">Enviar reporte</button>
          <button type="button" className="btn btn-outline" onClick={limpiar}>Limpiar</button>
        </div>

        {mensaje && (
          <p className={`mensaje ${mensaje.tipo === "ok" ? "mensaje-ok" : "mensaje-error"}`} role="alert">
            {mensaje.texto}
          </p>
        )}
      </form>

      <aside className="card">
        <h2 className="card-title">
          Reportes recientes de la comunidad <span className="contador">{reportes.length}</span>
        </h2>
        <ul className="lista-items">
          {reportes.map((r) => (
            <li key={r.id} className={`item-reporte ${r.id === ultimoId ? "is-nuevo" : ""}`}>
              <span className="item-titulo">
                {TIPOS_RIESGO[r.tipo]} · {nombreDistrito(r.distritoId)}
                {r.id === ultimoId && <span className="etiqueta-nuevo">Nuevo</span>}
              </span>
              <span className="item-desc">
                {recortar(r.descripcion)} · {haceCuanto(r.fecha, ahora)}
                {r.conFoto && " · 📷 con foto"}
              </span>
              <span className="item-ubicacion">📍 {r.ubicacion}</span>
            </li>
          ))}
        </ul>
        <p className="ayuda">El nuevo reporte aparece arriba de esta lista al enviarlo.</p>
      </aside>
    </section>
  );
}
