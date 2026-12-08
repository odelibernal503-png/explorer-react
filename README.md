# 🌸 🌍 Explorer App | React & TypeScript 🎀

Aplicación web moderna desarrollada para el Laboratorio 3 de la carrera de Ingeniería en Desarrollo de Software en la Universidad de Oriente (UNIVO). Permite explorar información detallada de países de distintos continentes mediante búsqueda reactiva, filtros combinados por región, navegación dinámica con React Router y una interfaz totalmente adaptable.

- **Demo en vivo (Vercel):** https://explorer-react-steel.vercel.app/
- **Repositorio:** https://github.com/odelibernal503-png/explorer-react

## 🌷🚀 Tecnologías y Herramientas Utilizadas
- **React 18+:** Componentes funcionales y gestión de estado modular.
- **TypeScript:** Tipado estricto en interfaces (`Country`, `CountryDetail`), props, eventos y hooks personalizados.
- **React Router (`react-router-dom`):** Navegación SPA sin recarga completa y rutas dinámicas (`/country/:code`).
- **Tailwind CSS v4:** Diseño responsivo, tema claro/oscuro y estilizado limpio.
- **Vite:** Entorno de desarrollo rápido y empaquetado optimizado para producción.
- **pnpm:** Gestor de paquetes.

## ✨💖 Características Principales
- **Búsqueda y Filtro Combinados:** Filtrado en tiempo real por nombre de país y región geográfica (`Africa`, `Americas`, `Asia`, `Europe`, `Oceania`), con contador dinámico de resultados y botón para restablecer filtros.
- **Rutas Dinámicas y Vista de Detalle (`/country/:code`):** Navegación fluida hacia la ficha completa de cada país (población, región, subregión, capital, dominio TLD, monedas, idiomas y países fronterizos) con botón de regreso y soporte para apertura directa por URL.
- **Custom Hooks Reutilizables:** Lógica desacoplada en `useCountries`, `useSearch` y `useCountryDetail`.
- **Arquitectura Modular (Atomic Design):** Organización en átomos (`Flag`, `Badge`), moléculas (`CountryCard`), organismos (`Header`, `CountryGrid`, `SearchBar`, `RegionFilter`) y páginas (`HomePage`, `CountryDetailPage`).
- **Estados de Interfaz Completos:** Manejo visual claro para estados de carga, error con opción de reintentar y búsqueda sin coincidencias.
- **Diseño Adaptativo (Responsive):** Adaptación fluida desde dispositivos móviles (`375 px`) hasta pantallas de escritorio.

## ⚡🚀 Rendimiento y Optimización (Sesión 38)
- Optimización de renderizado y carga diferida en tarjetas y vistas mediante `React.memo`, `useCallback` y `useMemo`.
- Evidencias y capturas de rendimiento documentadas en la carpeta `docs/`.

## ♿🔍 Accesibilidad y Cumplimiento WCAG 2.2 (Sesión 39)
Se auditaron las vistas con **axe DevTools** y **WAVE** (WebAIM), además de validar la navegación por teclado (`Tab`, `Shift + Tab`, flechas y `Enter`) y los estilos de foco (`focus-visible`):

- **Inicio (`/`):** pasó de **17 incidencias** iniciales (1 crítica por falta de nombre accesible en `<select>` y 16 graves de contraste de color) a **0 incidencias** automáticas en axe DevTools tras agregar `<label htmlFor="region-filter">` / `aria-label` en `RegionFilter` y ajustar el contraste en `CountryCard` (`Ver detalles`) y `HomePage` (`Limpiar filtros`, `Reintentar` y `Restablecer filtros`).
- **Búsqueda filtrada (ej. `"el"`):** corregido el contraste de `Limpiar filtros` sobre el fondo `#fdf2f2` (`text-orange-800` / `dark:text-orange-400`), quedando en **0 incidencias** en axe DevTools.
- **Vista de detalle (`/country/:code`, ej. `/country/SV` y `/country/FR`):** **0 incidencias** automáticas en axe DevTools.
- **WAVE (WebAIM):** **0 Errors** y **0 Contrast Errors** en el análisis de la aplicación.

## 📸 Capturas de la Aplicación
- Vista del Listado y Filtros
- Vista de Detalle de un País (`/country/:code`)
- Vista Responsiva en Teléfono
- Catálogo Completo de Países

## 📦 🌸 Instalación y Ejecución Local
1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/odelibernal503-png/explorer-react.git](https://github.com/odelibernal503-png/explorer-react.git)

   ver explorer-react: npm run dev