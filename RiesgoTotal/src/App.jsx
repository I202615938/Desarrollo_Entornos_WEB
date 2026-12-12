import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import VistaInicio from "./views/VistaInicio";
import VistaMapa from "./views/VistaMapa";
import VistaReportar from "./views/VistaReportar";
import VistaQueHacer from "./views/VistaQueHacer";
import VistaContactos from "./views/VistaContactos";
import useLocalStorage from "./hooks/useLocalStorage";
import alertasJson from "./data/alertas.json";
import reportesJson from "./data/reportes.json";

const MOMENTO_CARGA = Date.now();

const ALERTAS = alertasJson.map((a) => ({
  ...a,
  fecha: MOMENTO_CARGA - a.minutosAtras * 60000,
}));

function crearReportesIniciales() {
  return reportesJson.map((r) => ({
    ...r,
    fecha: MOMENTO_CARGA - r.minutosAtras * 60000,
  }));
}

export default function App() {
  const [vistaActiva, setVistaActiva] = useState("inicio");
  const [distritoMapa, setDistritoMapa] = useState(null);
  const [reportes, setReportes] = useLocalStorage("riesgo-total-reportes", crearReportesIniciales);

  const navegar = (vista, distritoId = null) => {
    setVistaActiva(vista);
    setDistritoMapa(distritoId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const agregarReporte = (reporte) => {
    setReportes((anteriores) => [reporte, ...anteriores]);
  };

  const renderBody = () => {
    switch (vistaActiva) {
      case "inicio":
        return <VistaInicio alertas={ALERTAS} totalReportes={reportes.length} onNavegar={navegar} />;
      case "mapa":
        return <VistaMapa key={distritoMapa ?? "sin-distrito"} distritoInicial={distritoMapa} onNavegar={navegar} />;
      case "reportar":
        return <VistaReportar reportes={reportes} onAgregarReporte={agregarReporte} />;
      case "que-hacer":
        return <VistaQueHacer />;
      case "contactos":
        return <VistaContactos />;
      default:
        return <VistaInicio alertas={ALERTAS} totalReportes={reportes.length} onNavegar={navegar} />;
    }
  };

  return (
    <div className="app-shell">
      <Header vistaActiva={vistaActiva} onSeleccionarVista={(vista) => navegar(vista)} />
      <main className="app-main">{renderBody()}</main>
      <Footer />
    </div>
  );
}
