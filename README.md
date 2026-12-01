# 买卖 Mandarín Cantón

App web para aprender mandarín enfocado en **comprar, negociar y vender** en los mercados mayoristas de Cantón (Guangzhou). Sin instalaciones ni servidores: es solo `index.html` + CSS + JS.

## Qué incluye
- **Escenarios por niveles**: 3 completos (saludar y precio · descuento por cantidad y MOQ · tallas, colores y calidad) + 6 módulos en vista previa (comparar proveedores, reclamar, envío y aduana, pago, cerrar el trato, vender).
- Cada escenario: 📖 Frases (escuchar normal/lento, leer, repetir con micrófono) · 👂 Escuchar (quiz) · 🎤 Hablar (pronunciación con nota) · 🎭 Rol (diálogo tipo chat donde respondes tú, tocando o hablando).
- Traducciones en español, inglés o francés (Ajustes).
- 🃏 Tarjetas con repaso espaciado (números, precios, materiales, tallas, colores, comercio + tus frases guardadas con ⭐).
- 🏷️ Mini juego de regateo.
- ✍️ Pizarra: práctica de escritura en cuadrícula 米字格 con guía en fuente de pincel, dedo o lápiz (grosor por presión), orden de trazos y galería “Mis intentos”. Atajos: ← → palabra · B borrar · G guía · C siguiente carácter · clic derecho del lápiz = borrar · clic medio = guía.
- 🎨 Tema oscuro, claro o automático.
- ⚡ Reto diario (5–10 min) con racha, XP y niveles desde HSK 1.
- Progreso guardado en el navegador (exportable). Funciona sin conexión una vez abierta (service worker).

## Requisitos del navegador
- **Voz**: síntesis de voz del navegador en `zh-CN`. Si no suena en chino, instala una voz china (Android: Google TTS → Chino; iPhone: Accesibilidad → Contenido leído → Voces).
- **Micrófono**: reconocimiento de voz en Chrome (Android/PC) o Safari (iPhone/iPad). Si no está disponible, la app ofrece autoevaluación.

## Añadir contenido
Todo el contenido está en [`js/content.js`](js/content.js), documentado al inicio del archivo. Para un nuevo escenario copia un bloque de `scenarios`, cambia el `id` y escribe frases y (opcionalmente) un `dialogue`. Lo mismo para mazos (`decks`), rondas de regateo (`haggle`) y lecciones de escritura (`writing`). No hace falta tocar `app.js`.

## Usar localmente
Abre `index.html` en el navegador (el micrófono necesita `https`, por eso conviene usar la versión publicada en GitHub Pages).
