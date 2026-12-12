import { useEffect } from "react";

export default function VisorImagen({ imagen, onCerrar }) {
  useEffect(() => {
    const manejarTecla = (e) => {
      if (e.key === "Escape") onCerrar();
    };
    document.addEventListener("keydown", manejarTecla);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", manejarTecla);
      document.body.style.overflow = "";
    };
  }, [onCerrar]);

  return (
    <div className="visor-fondo" role="dialog" aria-modal="true" aria-label={imagen.titulo} onClick={onCerrar}>
      <figure className="visor-contenido" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="visor-cerrar" aria-label="Cerrar imagen" onClick={onCerrar} autoFocus>
          ✕
        </button>
        <img src={imagen.src} alt={imagen.titulo} />
        <figcaption>{imagen.titulo}</figcaption>
      </figure>
    </div>
  );
}
