# 买卖 Mandarín Cantón

App web para aprender mandarín enfocado en **comprar, negociar y vender** en los mercados mayoristas de Cantón (Guangzhou). Sin instalaciones ni servidores: es solo `index.html` + CSS + JS.

## Qué incluye
- **Escenarios por niveles** (precio, volumen/MOQ, tallas y calidad, números, envío, pago + vistas previas). Cada uno: 📖 Frases · 👂 Escuchar (quiz) · 🎤 Hablar (pronunciación con nota) · 🎭 Rol (diálogo **ramificado**: cada respuesta cambia el final).
- 🃏 **Tarjetas con repaso espaciado** (SM-2 simplificado: Otra vez / Difícil / Bien / Fácil) y contador **“Pendientes hoy”** en Inicio y en la barra inferior.
- 🔊 **Audio en chino** (voz del navegador `zh-CN`): normal (0.9) y lento 🐢 (0.6). Aviso con instrucciones si el dispositivo no tiene voz china.
- 🎙️ **Imitar**: la app dice la palabra en chino, suena un pitido, la repites y se graba tu voz (se detiene sola cuando terminas). Luego escuchas **tu grabación** y la comparas con el modelo (🔁 Comparar = modelo y tú seguidos) y te autoevalúas. Funciona con tus clases, escenarios y mazos, y con el botón 🎙️ de cada frase y tarjeta. La última grabación de cada palabra queda guardada en el teléfono.
- 📚 **Mis clases**: después de cada clase (p. ej. con Práctica AI) pegas la lista `汉字 | pinyin | español` y, si quieres, el audio de la clase (reproductor a 0.75× / 1× / 1.25×). Cada clase se vuelve un mazo de tarjetas y una lista para Imitar. También se pueden cargar en [`js/clases.js`](js/clases.js) para verlas en todos tus dispositivos.
- 🎵 **Tonos**: pinyin coloreado por tono en toda la app y quiz de pares mínimos (mǎi/mài, sì/shí, qián/qiàn, 四十/十四…).
- 📢 **Mostrar al vendedor**: la frase a pantalla completa en hanzi gigante + pinyin + español.
- ✍️ **Escribir**: orden de trazos con [hanzi-writer](https://hanziwriter.org) sobre cuadrícula 米字格, animación y modo práctica (números 一…万, 多少钱, 价, 贵, 便宜, 码, 色, 件, 条, 好, 不, 要, 我, 这个, 你好). Pizarra libre con lápiz/dedo.
- 🧮 **Calculadora de regateo**: precio × cantidad − descuento (%, ¥/unidad o ¥ total) → frases en chino listas para decir o mostrar, y conversión ¥ → pesos colombianos con tasa editable.
- 🛍️ **Mercado**: buscador de frases (español, pinyin sin tonos o 汉字), frases rápidas para mostrar en grande, calculadora y juego de regateo.
- 🏠 **Inicio** con “Tu plan de hoy” (reto, tarjetas pendientes, imitar y clase del día).
- 🏷️ Mini juego de regateo, ⚡ reto diario con racha y XP, tema claro/oscuro.
- 📴 **Sin conexión**: el service worker guarda la app, hanzi-writer y los trazos. Instálala con “Añadir a pantalla de inicio”.
- Progreso guardado en el navegador (`localStorage`, exportable).

## Requisitos del navegador
- **Voz**: síntesis de voz del navegador en `zh-CN`. Si no suena en chino, instala una voz china (Android: Google TTS → Chino; iPhone: Accesibilidad → Contenido leído → Voces).
- **Micrófono**: reconocimiento de voz en Chrome (Android/PC) o Safari (iPhone/iPad). Si no está disponible, la app ofrece autoevaluación.

## Añadir contenido
El contenido está en [`js/content.js`](js/content.js) (escenarios, mazos `decks`, regateo `haggle`, pizarra `writing`, caracteres de Escribir `escribir`) y los diálogos ramificados en [`js/dialogos.js`](js/dialogos.js), ambos documentados al inicio. No hace falta tocar `app.js`. Si cambias la lista `escribir`, el service worker descargará los nuevos trazos.

## Usar localmente
Abre `index.html` en el navegador (el micrófono necesita `https`, por eso conviene usar la versión publicada en GitHub Pages).
