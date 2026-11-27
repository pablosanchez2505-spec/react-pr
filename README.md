# M10.2. JSX con React — Proyecto de Demostración para el Aula

**Autor:** Pablo Sánchez Nadela · Desarrollo de Interfaces (DAM)

**Aplicación desplegada:** _(pega aquí tu URL de Vercel)_ 

## Mejoras implementadas (sprint de 10 tickets)

1. Selector de tema claro/oscuro en la cabecera y pie corporativo con año dinámico.
2. Input controlado con validación reactiva y saludo en tiempo real.
3. Calculadora fiscal: IVA seleccionable (21/10/4 %), descuento 0–50 % y desglose completo.
4. Corrección de la «trampa del 0», botón «Marcar todas como leídas» y estado vacío.
5. Buscador en tiempo real, control de duplicados y contador «Mostrando X de Y módulos».
6. Historial de los últimos 5 eventos, «Limpiar historial» y 3 payloads XSS de prueba.
7. Buscador y ordenación (nota ↑↓, nombre A–Z) en expedientes, con estado vacío.
8. Alta dinámica de expedientes con formulario controlado.
9. Componente reutilizable `ResumenKPIs` (total, nota media, % aprobados).
10. Persistencia en `localStorage`, botón «Restablecer datos iniciales» y build limpio.

Proyecto educativo en **React 18 + Vite** diseñado para explicar paso a paso todas las características de **JSX (JavaScript XML)** directamente desde Visual Studio Code.

## Puesta en marcha rápida (3 pasos)

1. Abre esta carpeta en **Visual Studio Code**.
2. Abre una terminal integrada (`Ctrl + ñ` o `Ctrl + \``) y ejecuta:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Se abrirá automáticamente en `http://localhost:5173`.

## Guion sugerido para la exposición en clase

Cada pestaña de la aplicación corresponde a un archivo numerado dentro de `src/components/`, con comentarios guiados (`[CLAVE EXPOSICIÓN]`):

1. `01_SintaxisYFragmentos.jsx` — Nodo raíz único, Fragmentos (`<>...</>`), cierre obligatorio, `className`, `htmlFor` y componentes en Mayúscula.
2. `02_ExpresionesYEstilos.jsx` — Llaves `{ }` (expresiones vs. sentencias), estilos en línea `style={{ }}` en `camelCase` y valores ignorados por React.
3. `03_RenderizadoCondicional.jsx` — *Early return*, operador ternario (`? :`), operador `&&` y demostración en vivo de la **trampa del `0`**.
4. `04_ListasYKeys.jsx` — Transformación de arrays con `.map()` y la importancia real de la prop `key` en el algoritmo de reconciliación.
5. `05_EventosYSeguridadXSS.jsx` — Eventos `onClick={fn}` vs. `onClick={() => fn(arg)}` y demostración práctica de protección automática contra **XSS**.
6. `06_DemoIntegradora.jsx` — Ejemplo completo integrando todas las reglas de JSX en un mini-panel de módulos.
