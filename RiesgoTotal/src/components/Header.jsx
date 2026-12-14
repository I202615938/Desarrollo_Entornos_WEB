import { useState } from "react";
import { NAV_ITEMS } from "../data/navegacion";

export default function Header({ vistaActiva, onSeleccionarVista }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const seleccionar = (id) => {
    onSeleccionarVista(id);
    setMenuAbierto(false);
  };

  return (
    <header className="site-header">
      <button type="button" className="brand-group" onClick={() => seleccionar("inicio")}>
        <img className="logo-img" src={`${import.meta.env.BASE_URL}img/logo-rt.png`} alt="" />
        <span className="app-name">Riesgo Total</span>
      </button>

      <button
        type="button"
        className="menu-toggle"
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        {menuAbierto ? "✕" : "☰"}
      </button>

      <nav className={`main-nav ${menuAbierto ? "is-open" : ""}`} aria-label="Navegación principal">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-btn ${vistaActiva === item.id ? "is-active" : ""}`}
            aria-current={vistaActiva === item.id ? "page" : undefined}
            onClick={() => seleccionar(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
