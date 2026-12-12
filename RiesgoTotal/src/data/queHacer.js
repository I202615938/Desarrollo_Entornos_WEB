import antesHuaico from "../assets/que-hacer/antes-huaico.webp";
import duranteHuaico from "../assets/que-hacer/durante-huaico.webp";
import despuesHuaico from "../assets/que-hacer/despues-huaico.webp";
import antesInundacion from "../assets/que-hacer/antes-inundacion.webp";
import duranteInundacion from "../assets/que-hacer/durante-inundacion.webp";
import despuesInundacion from "../assets/que-hacer/despues-inundacion.webp";
import mochilaEmergencia from "../assets/que-hacer/mochila-emergencia.webp";

export const IMAGEN_MOCHILA = mochilaEmergencia;

export const MOCHILA_ITEMS = [
  "Agua embotellada y alimentos no perecibles",
  "Linterna y pilas de repuesto",
  "Radio portátil",
  "Botiquín de primeros auxilios y medicinas básicas",
  "Cargador portátil / batería externa",
  "Silbato y abrigo / manta ligera",
  "Copia de documentos importantes en bolsa sellada",
  "Gel antibacterial, mascarillas y artículos de higiene",
];

export const GUIAS_POR_EVENTO = {
  huaico: {
    titulo: "¿Qué hacer ante un huaico o inundación?",
    subtitulo: "Guía preventiva para huaicos y activación de quebradas",
    imagenes: {
      antes: antesHuaico,
      durante: duranteHuaico,
      despues: despuesHuaico,
    },
    columnas: {
      antes: [
        "Identifica zonas altas y rutas de evacuación alejadas de quebradas y cauces.",
        "No construyas ni arrojes residuos en el cauce de ríos o quebradas.",
        "Ten lista tu mochila de emergencia y ten cargados tus equipos.",
        "Mantente atento a avisos meteorológicos e informes oficiales.",
      ],
      durante: [
        "Evacúa de inmediato hacia zonas altas si escuchas ruido de piedras o agua turbia.",
        "No cruces quebradas, torrentes ni puentes inestables a pie o en vehículo.",
        "Aléjate de taludes, laderas inestables y postes o cables caídos.",
        "Usa silbato o linterna si necesitas pedir ayuda y mantén la calma.",
      ],
      despues: [
        "Espera la indicación de autoridades antes de volver a tu vivienda.",
        "Revisa daños estructurales en paredes, pisos y conexiones eléctricas o de gas.",
        "Evita el contacto con lodo o agua contaminada y no consumas agua sin hervir/tratar.",
        "Registra y reporta daños o incidentes en tu zona de forma segura.",
      ],
    },
  },
  inundacion: {
    titulo: "¿Qué hacer ante un huaico o inundación?",
    subtitulo: "Guía preventiva para lluvias intensas e inundaciones",
    imagenes: {
      antes: antesInundacion,
      durante: duranteInundacion,
      despues: despuesInundacion,
    },
    columnas: {
      antes: [
        "Limpia canaletas, desagües y sumideros cerca de tu vivienda.",
        "Coloca objetos de valor o documentos en partes altas o bolsas impermeables.",
        "Ubica los puntos altos seguros y rutas libres de aniego en tu sector.",
        "Ten lista tu mochila de emergencia y números de auxilio a la mano.",
      ],
      durante: [
        "Sube a pisos superiores o zonas elevadas si el agua comienza a ingresar.",
        "Corta la energía eléctrica si el agua alcanza tomacorrientes o zonas bajas.",
        "No camines ni conduzcas por calles inundadas o con corriente oculta.",
        "Evita tocar equipos eléctricos con las manos o pies mojados.",
      ],
      despues: [
        "No reconectes la electricidad hasta verificar que todo esté seco y seguro.",
        "Ventila y limpia pisos y superficies afectadas con agua y desinfectante.",
        "Desecha alimentos que hayan estado en contacto con agua de inundación.",
        "Reporta aniegos persistentes, vías bloqueadas o riesgos sanitarios.",
      ],
    },
  },
};
