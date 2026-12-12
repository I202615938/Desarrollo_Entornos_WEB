import distritos from "../data/distritos.json";

export const NIVELES = {
  bajo: { label: "Bajo", orden: 1, mensaje: "Sin alertas importantes. Mantente informado." },
  medio: { label: "Medio", orden: 2, mensaje: "Mantente atento a los avisos oficiales." },
  alto: { label: "Alto", orden: 3, mensaje: "Prepárate para evacuar si las autoridades lo indican." },
  "muy-alto": { label: "Muy alto", orden: 4, mensaje: "Peligro inminente: sigue las indicaciones y evacúa zonas de quebrada." },
};

export const TIPOS_RIESGO = {
  huaico: "Huaico",
  inundacion: "Inundación",
  desborde: "Desborde de río",
  otro: "Otro",
};

export const DEPARTAMENTOS = [...new Set(distritos.map((d) => d.departamento))];

export function buscarDistrito(id) {
  return distritos.find((d) => d.id === id);
}

export function nombreDistrito(id) {
  return buscarDistrito(id)?.nombre ?? "Distrito desconocido";
}

export function nivelMaximo(alertas) {
  if (alertas.length === 0) return "bajo";
  return alertas.reduce((max, a) =>
    NIVELES[a.nivel].orden > NIVELES[max].orden ? a.nivel : max,
    "bajo"
  );
}

export function haceCuanto(fecha, ahora) {
  const minutos = Math.max(0, Math.floor((ahora - fecha) / 60000));
  if (minutos < 1) return "justo ahora";
  if (minutos < 60) return `hace ${minutos} min`;
  const horas = Math.floor(minutos / 60);
  if (horas < 24) return `hace ${horas} h`;
  return `hace ${Math.floor(horas / 24)} d`;
}

export function formatearHora(fecha) {
  return new Date(fecha).toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
}
