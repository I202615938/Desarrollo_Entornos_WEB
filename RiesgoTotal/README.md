# Riesgo Total

SPA en React para el monitoreo ciudadano ante huaicos e inundaciones en Lima.
Proyecto del curso **Desarrollo de Entornos Web** — Cibertec. Datos simulados con fines académicos.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abrir http://localhost:5173

## Vistas

| Vista | Qué hace |
|---|---|
| Inicio | Banner con el nivel de alerta más alto, mapa interactivo, alertas activas ("Ver todas") y accesos rápidos |
| Mapa de riesgo | Filtros por departamento, distrito y tipo de riesgo; resultado del distrito y puntos de evacuación en el mapa |
| Reportar | Formulario con validación, foto opcional con vista previa; el reporte aparece arriba de la lista |
| ¿Qué hacer? | Guía antes/durante/después (huaico o inundación) con checklist, mochila de emergencia y barras de progreso |
| Contactos | Números de emergencia con botón "Llamar" y contactos personales (agregar / eliminar con validación) |

## Estructura

```
src/
├── App.jsx            # Estado global y navegación entre vistas
├── components/        # Bloques reutilizables (Header, Footer, MapaLima, NivelBadge, LeyendaNiveles)
├── views/             # Una vista por pestaña
├── hooks/             # useLocalStorage (persistencia) y useAhora (hora actual)
├── utils/riesgo.js    # Niveles, tipos de riesgo y funciones de apoyo
└── data/              # Datos simulados en JSON / JS
```

## Conceptos de React usados

- Componentes reutilizables con props
- `useState` para formularios, filtros, pestañas y checklists
- `useEffect` en hooks personalizados (localStorage e intervalo de tiempo)
- Eventos: `onClick`, `onChange`, `onSubmit`, `onKeyDown`
- Renderizado condicional y listas con `map`
- Estado elevado (los reportes viven en `App` y se comparten entre Inicio y Reportar)
