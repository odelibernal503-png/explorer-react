# 🌸 🌍 Explorer App | React & TypeScript 🎀

> Aplicación web moderna desarrollada para el **Laboratorio 3** de la carrera de Ingeniería en Desarrollo de Software en la Universidad de Oriente (UNIVO). Permite explorar información detallada de países de distintos continentes mediante búsqueda reactiva, filtros combinados por región, navegación dinámica con React Router y una interfaz totalmente adaptable.

---

## 🌷🚀 Tecnologías y Herramientas Utilizadas

- **React 18+:** Componentes funcionales y gestión de estado modular.
- **TypeScript:** Tipado estricto en interfaces (`Country`, `CountryDetail`), props, eventos y hooks personalizados.
- **React Router (`react-router-dom`):** Navegación SPA sin recarga completa y rutas dinámicas (`/country/:code`).
- **Tailwind CSS v4:** Diseño responsivo, tema claro/oscuro y estilizado limpio.
- **Vite:** Entorno de desarrollo rápido y empaquetado optimizado para producción.
- **pnpm:** Gestor de paquetes.

---

## ✨💖 Características Principales

- **Búsqueda y Filtro Combinados:** Filtrado en tiempo real por nombre de país y región geográfica (*Africa, Americas, Asia, Europe, Oceania*), con contador dinámico de resultados y botón para restablecer filtros.
- **Rutas Dinámicas y Vista de Detalle (`/country/:code`):** Navegación fluida hacia la ficha completa de cada país (población, región, subregión, capital, dominio TLD, monedas, idiomas y países fronterizos) con botón de regreso y soporte para apertura directa por URL.
- **Custom Hooks Reutilizables:** Lógica desacoplada en `useCountries`, `useSearch` y `useCountryDetail`.
- **Arquitectura Modular (Atomic Design):** Organización en átomos, moléculas, organismos (`Header`, `CountryGrid`, `SearchBar`, `RegionFilter`) y páginas (`HomePage`, `CountryDetailPage`).
- **Estados de Interfaz Completos:** Manejo visual claro para estados de carga, error con opción de reintentar y búsqueda sin coincidencias.
- **Diseño Adaptativo (Responsive):** Adaptación fluida desde dispositivos móviles (375 px) hasta pantallas de escritorio.

---

## 📸 Capturas de la Aplicación

### Vista del Listado y Filtros
![Vista del listado de países](./docs/captura1.png)

### Vista de Detalle de un País (`/country/:code`)
![Vista de detalle del país](./docs/captura2.png)

### Vista Responsiva en Teléfono
![Vista responsiva en teléfono](./docs/telefono.png)

### Catálogo Completo de Países
![Catálogo completo de países](./docs/localhost_5173.png)

---

## 📦 🌸 Instalación y Ejecución Local

1. **Clonar el repositorio:**
   git clone [https://github.com/odelibernal503-png/explorer-react.git](https://github.com/odelibernal503-png/explorer-react.git)


   ## Optimización de renderizado (Sesión 38)

- **Texto utilizado en la prueba:** `"el"` (buscador vacío al inicio y opción `"Todas las regiones"` seleccionada).
- **Captura Antes (commit `1 / 2` en React DevTools Profiler):** ![Profiler Antes](docs/profiler-antes.png)
- **Captura Después (commit `1 / 2` en React DevTools Profiler):** ![Profiler Después](docs/profiler-despues.png)
- **Cantidad de tarjetas renderizadas y resultado observado:**
  - **Antes:** se renderizaron **6** instancias de `CountryCard` en el primer commit (15.4 ms en total).
  - **Después:** se renderizaron **3** instancias de `CountryCard` y **3** omitieron el renderizado (barras grises en el Flamegraph, bajando el tiempo total a 6.5 ms). Esto ocurre porque las tarjetas que conservaron sus props (`country`, `onSelect` e `isInitiallyVisible`) reutilizaron su renderizado, mientras que las que subieron a los primeros lugares cambiaron su prop `isInitiallyVisible` de `false` a `true`.
- **Explicación técnica:**
  `useCallback` estabiliza la referencia de `onSelect` (`handleSelect` en `HomePage.tsx`) para que `CountryGrid` no envíe una función nueva en cada render y `React.memo` en `CountryCard.tsx` pueda omitir re-renders innecesarios. En `useSearch.ts`, `useMemo` ejecuta `filterCountries` solo cuando cambian `countries`, `query` o `region`. Aun con memoización, algunas tarjetas vuelven a renderizarse cuando cambian sus props, como ocurre con `isInitiallyVisible` al reordenarse los índices de los resultados filtrados.
- **Commit con los cambios:** [Ver commit en GitHub](https://github.com/odelibernal503-png/explorer-react/commit/REEMPLAZAR_HASH)