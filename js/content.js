/* =====================================================================
   CONTENIDO DE LA APP  —  Mandarín para comerciar en Cantón
   ---------------------------------------------------------------------
   Este archivo es SOLO datos. Para agregar contenido no hace falta tocar
   app.js: copia un bloque existente, cámbialo y guarda.

   ▸ FRASE:   { zh, py, es, en, fr, note? }
       zh = caracteres chinos (es lo que lee la voz y lo que se compara
            con tu pronunciación), py = pinyin con tonos,
       es/en/fr = traducciones, note = nota opcional (en español).

   ▸ ESCENARIO (en CONTENT.scenarios):
       { id, icon, hsk, minLevel, title, desc, tips:[...],
         phrases:[FRASE...],
         dialogue:[ LÍNEA... ]   // opcional; sin diálogo = "vista previa"
       }
       LÍNEA del vendedor:  { who:'v', zh, py, es, en, fr }
       TU TURNO:            { who:'me', options:[ OPCIÓN... ] }
       OPCIÓN:  { zh, py, es, en, fr, q:'best'|'ok'|'bad', fb:'explicación' }

   ▸ MAZO DE TARJETAS (en CONTENT.decks): { id, icon, title, cards:[FRASE...] }

   ▸ RONDA DE REGATEO (en CONTENT.haggle):
       { ctx, zh, py, es, en, fr, options:[ {zh,py,es,en,fr, pts:0-3, fb} ] }

   Los "id" deben ser únicos y no cambiarse después (el progreso se guarda
   usando esos id).
   ===================================================================== */

window.CONTENT = {

/* ------------------------------------------------------------------ */
/*  NIVELES                                                            */
/* ------------------------------------------------------------------ */
levels: [
  { xp: 0,    name: 'Recién llegado',        hsk: 'HSK 1' },
  { xp: 100,  name: 'Comprador curioso',     hsk: 'HSK 1' },
  { xp: 250,  name: 'Regateador',            hsk: 'HSK 1+' },
  { xp: 500,  name: 'Mayorista',             hsk: 'HSK 2' },
  { xp: 900,  name: 'Negociador',            hsk: 'HSK 2+' },
  { xp: 1400, name: 'Importador',            hsk: 'HSK 3' },
  { xp: 2100, name: 'Comerciante de Cantón', hsk: 'HSK 3+' },
  { xp: 3000, name: 'Maestro del mercado',   hsk: 'HSK 4' }
],

/* ------------------------------------------------------------------ */
/*  ESCENARIOS                                                         */
/* ------------------------------------------------------------------ */
scenarios: [

/* ============ 1. SALUDAR Y PREGUNTAR EL PRECIO ============ */
{
  id: 'saludar-precio', icon: '👋', hsk: 1, minLevel: 1,
  title: 'Saludar y preguntar el precio',
  desc: 'Entra a un puesto del mercado mayorista, saluda, pregunta el precio y pide el precio al por mayor.',
  tips: [
    'En los mercados mayoristas de Cantón (Shisanhang 十三行, Baima 白马, Shahe 沙河…) al vendedor se le llama 老板 lǎobǎn, “jefe”.',
    'Entre ellos muchos hablan cantonés, pero el mandarín funciona perfectamente para comprar.',
    'Si no entiendes un número, pide que lo escriban en la calculadora o el móvil: 请写一下 qǐng xiě yíxià.',
    'El comercio en China vive en WeChat (微信): guarda el contacto de cada proveedor interesante.'
  ],
  phrases: [
    { zh: '你好！', py: 'Nǐ hǎo!', es: '¡Hola!', en: 'Hello!', fr: 'Bonjour !' },
    { zh: '老板，你好！', py: 'Lǎobǎn, nǐ hǎo!', es: '¡Hola, jefe!', en: 'Hello, boss!', fr: 'Bonjour, patron !',
      note: 'Forma normal y amable de dirigirse al vendedor o dueño del puesto.' },
    { zh: '我想看看。', py: 'Wǒ xiǎng kànkan.', es: 'Quiero echar un vistazo.', en: 'I\'d like to have a look.', fr: 'Je voudrais jeter un œil.' },
    { zh: '这个多少钱？', py: 'Zhège duōshao qián?', es: '¿Cuánto cuesta esto?', en: 'How much is this?', fr: 'Combien coûte ceci ?' },
    { zh: '一件多少钱？', py: 'Yí jiàn duōshao qián?', es: '¿Cuánto cuesta una pieza (prenda)?', en: 'How much for one piece?', fr: 'Combien pour une pièce ?',
      note: '件 jiàn es el clasificador para prendas de ropa.' },
    { zh: '太贵了！', py: 'Tài guì le!', es: '¡Es demasiado caro!', en: 'Too expensive!', fr: 'C\'est trop cher !' },
    { zh: '可以便宜一点吗？', py: 'Kěyǐ piányi yìdiǎn ma?', es: '¿Puede ser un poco más barato?', en: 'Can it be a bit cheaper?', fr: 'Ça peut être un peu moins cher ?' },
    { zh: '我是做批发的。', py: 'Wǒ shì zuò pīfā de.', es: 'Compro al por mayor (soy mayorista).', en: 'I buy wholesale.', fr: 'J\'achète en gros.' },
    { zh: '批发价多少？', py: 'Pīfā jià duōshao?', es: '¿Cuál es el precio al por mayor?', en: 'What\'s the wholesale price?', fr: 'Quel est le prix de gros ?' },
    { zh: '请写一下。', py: 'Qǐng xiě yíxià.', es: 'Por favor, escríbalo.', en: 'Please write it down.', fr: 'Écrivez-le, s\'il vous plaît.' },
    { zh: '请说慢一点。', py: 'Qǐng shuō màn yìdiǎn.', es: 'Por favor, hable más despacio.', en: 'Please speak more slowly.', fr: 'Parlez plus lentement, s\'il vous plaît.' },
    { zh: '我听不懂。', py: 'Wǒ tīng bu dǒng.', es: 'No entiendo (lo que oigo).', en: 'I don\'t understand.', fr: 'Je ne comprends pas.' },
    { zh: '可以加你的微信吗？', py: 'Kěyǐ jiā nǐ de Wēixìn ma?', es: '¿Puedo agregarte en WeChat?', en: 'Can I add you on WeChat?', fr: 'Je peux t\'ajouter sur WeChat ?' },
    { zh: '谢谢，再见！', py: 'Xièxie, zàijiàn!', es: '¡Gracias, adiós!', en: 'Thanks, goodbye!', fr: 'Merci, au revoir !' }
  ],
  dialogue: [
    { who: 'v', zh: '你好！随便看看。', py: 'Nǐ hǎo! Suíbiàn kànkan.', es: '¡Hola! Mire con libertad.', en: 'Hi! Feel free to look around.', fr: 'Bonjour ! Regardez librement.' },
    { who: 'me', options: [
      { zh: '老板，你好！我想看看。', py: 'Lǎobǎn, nǐ hǎo! Wǒ xiǎng kànkan.', es: '¡Hola, jefe! Quiero echar un vistazo.', en: 'Hello, boss! I\'d like to have a look.', fr: 'Bonjour, patron ! Je voudrais jeter un œil.', q: 'best', fb: 'Perfecto: saludas con 老板 y muestras interés.' },
      { zh: '谢谢，再见！', py: 'Xièxie, zàijiàn!', es: '¡Gracias, adiós!', en: 'Thanks, goodbye!', fr: 'Merci, au revoir !', q: 'bad', fb: 'Te estás despidiendo… ¡acabas de llegar!' },
      { zh: '太贵了！', py: 'Tài guì le!', es: '¡Demasiado caro!', en: 'Too expensive!', fr: 'Trop cher !', q: 'bad', fb: 'Todavía no sabes el precio. Primero saluda.' }
    ]},
    { who: 'v', zh: '好的。你要什么？', py: 'Hǎo de. Nǐ yào shénme?', es: 'Bien. ¿Qué busca?', en: 'OK. What are you looking for?', fr: 'D\'accord. Que cherchez-vous ?' },
    { who: 'me', options: [
      { zh: '这个多少钱？', py: 'Zhège duōshao qián?', es: '¿Cuánto cuesta esto?', en: 'How much is this?', fr: 'Combien coûte ceci ?', q: 'best', fb: '¡Directo al grano! La pregunta clave del mercado.' },
      { zh: '我听不懂。', py: 'Wǒ tīng bu dǒng.', es: 'No entiendo.', en: 'I don\'t understand.', fr: 'Je ne comprends pas.', q: 'ok', fb: 'Válido si no entendiste, pero intenta preguntar el precio.' },
      { zh: '可以便宜一点吗？', py: 'Kěyǐ piányi yìdiǎn ma?', es: '¿Puede ser más barato?', en: 'Can it be cheaper?', fr: 'Moins cher ?', q: 'bad', fb: 'Primero pregunta el precio, luego regatea.' }
    ]},
    { who: 'v', zh: '这个一百二十块一件。', py: 'Zhège yìbǎi èrshí kuài yí jiàn.', es: 'Esto cuesta 120 yuanes la pieza.', en: 'This one is 120 yuan per piece.', fr: 'Celui-ci, c\'est 120 yuans la pièce.' },
    { who: 'me', options: [
      { zh: '太贵了！我是做批发的。', py: 'Tài guì le! Wǒ shì zuò pīfā de.', es: '¡Demasiado caro! Compro al por mayor.', en: 'Too expensive! I buy wholesale.', fr: 'Trop cher ! J\'achète en gros.', q: 'best', fb: 'Excelente: muestras que eres mayorista y esperas mejor precio.' },
      { zh: '好的，我要一件。', py: 'Hǎo de, wǒ yào yí jiàn.', es: 'Vale, quiero una.', en: 'OK, I\'ll take one.', fr: 'D\'accord, j\'en prends une.', q: 'bad', fb: 'Como revendedor nunca aceptes el primer precio ni compres de a una.' },
      { zh: '请写一下。', py: 'Qǐng xiě yíxià.', es: 'Por favor, escríbalo.', en: 'Please write it down.', fr: 'Écrivez-le, s\'il vous plaît.', q: 'ok', fb: 'Útil si dudas del número. Pero aprovecha para decir que eres mayorista.' }
    ]},
    { who: 'v', zh: '批发的话，八十五块。你要多少件？', py: 'Pīfā dehuà, bāshíwǔ kuài. Nǐ yào duōshao jiàn?', es: 'Al por mayor, 85 yuanes. ¿Cuántas piezas quiere?', en: 'Wholesale, 85 yuan. How many pieces do you want?', fr: 'En gros, 85 yuans. Combien de pièces voulez-vous ?' },
    { who: 'me', options: [
      { zh: '可以便宜一点吗？', py: 'Kěyǐ piányi yìdiǎn ma?', es: '¿Puede ser un poco más barato?', en: 'Can it be a bit cheaper?', fr: 'Ça peut être un peu moins cher ?', q: 'best', fb: 'Bien: siempre se puede pedir un poco más.' },
      { zh: '批发价多少？', py: 'Pīfā jià duōshao?', es: '¿Cuál es el precio mayorista?', en: 'What\'s the wholesale price?', fr: 'Quel est le prix de gros ?', q: 'bad', fb: 'Ya te lo dijo: 85 es el precio al por mayor.' },
      { zh: '谢谢，再见！', py: 'Xièxie, zàijiàn!', es: '¡Gracias, adiós!', en: 'Thanks, goodbye!', fr: 'Merci, au revoir !', q: 'ok', fb: 'Irte puede presionar, pero sin dejar contacto pierdes al proveedor.' }
    ]},
    { who: 'v', zh: '已经很便宜了。', py: 'Yǐjīng hěn piányi le.', es: 'Ya está muy barato.', en: 'It\'s already very cheap.', fr: 'C\'est déjà très bon marché.' },
    { who: 'me', options: [
      { zh: '可以加你的微信吗？', py: 'Kěyǐ jiā nǐ de Wēixìn ma?', es: '¿Puedo agregarte en WeChat?', en: 'Can I add you on WeChat?', fr: 'Je peux t\'ajouter sur WeChat ?', q: 'best', fb: '¡Así se hace! Guardas el contacto y comparas con calma.' },
      { zh: '太贵了！', py: 'Tài guì le!', es: '¡Demasiado caro!', en: 'Too expensive!', fr: 'Trop cher !', q: 'ok', fb: 'Insistir vale, pero guarda el contacto para negociar después.' },
      { zh: '你好！', py: 'Nǐ hǎo!', es: '¡Hola!', en: 'Hello!', fr: 'Bonjour !', q: 'bad', fb: 'Ya se saludaron 😉' }
    ]},
    { who: 'v', zh: '可以，你扫我吧。', py: 'Kěyǐ, nǐ sǎo wǒ ba.', es: 'Claro, escanea mi código.', en: 'Sure, scan my code.', fr: 'Bien sûr, scanne mon code.' },
    { who: 'me', options: [
      { zh: '谢谢，再见！', py: 'Xièxie, zàijiàn!', es: '¡Gracias, adiós!', en: 'Thanks, goodbye!', fr: 'Merci, au revoir !', q: 'best', fb: 'Cierre amable. ¡Primer contacto conseguido!' },
      { zh: '我想看看。', py: 'Wǒ xiǎng kànkan.', es: 'Quiero echar un vistazo.', en: 'I\'d like to have a look.', fr: 'Je voudrais jeter un œil.', q: 'bad', fb: 'Eso se dice al llegar, no al despedirse.' },
      { zh: '一件多少钱？', py: 'Yí jiàn duōshao qián?', es: '¿Cuánto cuesta una pieza?', en: 'How much for one?', fr: 'Combien la pièce ?', q: 'bad', fb: 'Ya lo sabes: 85 yuanes al por mayor.' }
    ]}
  ]
},

/* ============ 2. DESCUENTO POR CANTIDAD Y MOQ ============ */
{
  id: 'cantidad-moq', icon: '📦', hsk: 1, minLevel: 1,
  title: 'Descuento por cantidad y pedido mínimo (MOQ)',
  desc: 'Pregunta el pedido mínimo, si puedes mezclar colores y modelos, y negocia el precio por volumen.',
  tips: [
    'MOQ se dice 起订量 qǐdìngliàng. Pregunta siempre si puedes mezclar colores (混色) y modelos (混款): baja mucho tu riesgo.',
    'Ojo con 折 zhé: funciona al revés. 打八折 = pagas el 80 % (20 % de descuento). 九五折 = 5 % de descuento.',
    'Da siempre una contraoferta con número concreto: “七十块可以吗？”.',
    '长期合作 chángqī hézuò (colaborar a largo plazo) es una frase mágica: al proveedor le interesa un cliente que vuelve.'
  ],
  phrases: [
    { zh: '起订量是多少？', py: 'Qǐdìngliàng shì duōshao?', es: '¿Cuál es el pedido mínimo (MOQ)?', en: 'What\'s the minimum order quantity (MOQ)?', fr: 'Quelle est la quantité minimale de commande ?' },
    { zh: '最少要多少件？', py: 'Zuì shǎo yào duōshao jiàn?', es: '¿Cuántas piezas como mínimo?', en: 'How many pieces at least?', fr: 'Combien de pièces au minimum ?' },
    { zh: '我要五百件。', py: 'Wǒ yào wǔbǎi jiàn.', es: 'Quiero 500 piezas.', en: 'I want 500 pieces.', fr: 'Je veux 500 pièces.' },
    { zh: '量大有优惠吗？', py: 'Liàng dà yǒu yōuhuì ma?', es: '¿Hay descuento por volumen?', en: 'Is there a discount for large quantities?', fr: 'Y a-t-il une remise sur la quantité ?' },
    { zh: '如果我要一千件，多少钱一件？', py: 'Rúguǒ wǒ yào yìqiān jiàn, duōshao qián yí jiàn?', es: 'Si quiero 1000 piezas, ¿cuánto cuesta cada una?', en: 'If I take 1,000 pieces, how much each?', fr: 'Si j\'en prends 1 000, combien la pièce ?' },
    { zh: '能不能再便宜一点？', py: 'Néng bu néng zài piányi yìdiǎn?', es: '¿Puede bajar un poco más?', en: 'Can you go a bit lower?', fr: 'Vous pouvez baisser encore un peu ?' },
    { zh: '最低价是多少？', py: 'Zuì dī jià shì duōshao?', es: '¿Cuál es el precio más bajo?', en: 'What\'s your lowest price?', fr: 'Quel est votre prix le plus bas ?' },
    { zh: '别家更便宜。', py: 'Bié jiā gèng piányi.', es: 'En otra tienda es más barato.', en: 'Other shops are cheaper.', fr: 'Ailleurs, c\'est moins cher.' },
    { zh: '可以混色吗？', py: 'Kěyǐ hùn sè ma?', es: '¿Puedo mezclar colores?', en: 'Can I mix colors?', fr: 'Je peux mélanger les couleurs ?' },
    { zh: '可以混款吗？', py: 'Kěyǐ hùn kuǎn ma?', es: '¿Puedo mezclar modelos?', en: 'Can I mix styles?', fr: 'Je peux mélanger les modèles ?' },
    { zh: '七十块可以吗？', py: 'Qīshí kuài kěyǐ ma?', es: '¿Le parece bien 70 yuanes?', en: 'Is 70 yuan OK?', fr: '70 yuans, ça va ?' },
    { zh: '这是我的最后价格。', py: 'Zhè shì wǒ de zuìhòu jiàgé.', es: 'Este es mi precio final.', en: 'This is my final price.', fr: 'C\'est mon dernier prix.' },
    { zh: '我们可以长期合作。', py: 'Wǒmen kěyǐ chángqī hézuò.', es: 'Podemos trabajar juntos a largo plazo.', en: 'We can work together long-term.', fr: 'Nous pouvons travailler ensemble sur le long terme.' },
    { zh: '好，成交！', py: 'Hǎo, chéngjiāo!', es: '¡Bien, trato hecho!', en: 'OK, deal!', fr: 'D\'accord, marché conclu !' }
  ],
  dialogue: [
    { who: 'v', zh: '这款很好卖，九十块一件。', py: 'Zhè kuǎn hěn hǎo mài, jiǔshí kuài yí jiàn.', es: 'Este modelo se vende muy bien, 90 yuanes la pieza.', en: 'This style sells really well, 90 yuan a piece.', fr: 'Ce modèle se vend très bien, 90 yuans la pièce.' },
    { who: 'me', options: [
      { zh: '起订量是多少？', py: 'Qǐdìngliàng shì duōshao?', es: '¿Cuál es el pedido mínimo?', en: 'What\'s the MOQ?', fr: 'Quelle est la quantité minimale ?', q: 'best', fb: 'Muy bien: antes de negociar, conoce el mínimo.' },
      { zh: '好，成交！', py: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'bad', fb: '¡Demasiado rápido! Aún no sabes el mínimo ni has negociado.' },
      { zh: '太贵了！', py: 'Tài guì le!', es: '¡Demasiado caro!', en: 'Too expensive!', fr: 'Trop cher !', q: 'ok', fb: 'Vale, pero primero averigua el pedido mínimo.' }
    ]},
    { who: 'v', zh: '起订量是三百件。', py: 'Qǐdìngliàng shì sānbǎi jiàn.', es: 'El pedido mínimo es de 300 piezas.', en: 'The MOQ is 300 pieces.', fr: 'Le minimum est de 300 pièces.' },
    { who: 'me', options: [
      { zh: '可以混色吗？', py: 'Kěyǐ hùn sè ma?', es: '¿Puedo mezclar colores?', en: 'Can I mix colors?', fr: 'Je peux mélanger les couleurs ?', q: 'best', fb: 'Clave para revender: varios colores con el mismo mínimo.' },
      { zh: '我要五百件。', py: 'Wǒ yào wǔbǎi jiàn.', es: 'Quiero 500 piezas.', en: 'I want 500 pieces.', fr: 'Je veux 500 pièces.', q: 'ok', fb: 'Te comprometes muy pronto. Primero pregunta las condiciones.' },
      { zh: '你好！', py: 'Nǐ hǎo!', es: '¡Hola!', en: 'Hello!', fr: 'Bonjour !', q: 'bad', fb: 'Ya estás en plena negociación 😄' }
    ]},
    { who: 'v', zh: '可以，一个颜色最少一百件。', py: 'Kěyǐ, yí ge yánsè zuì shǎo yìbǎi jiàn.', es: 'Sí, mínimo 100 piezas por color.', en: 'Yes, at least 100 pieces per color.', fr: 'Oui, au moins 100 pièces par couleur.' },
    { who: 'me', options: [
      { zh: '如果我要一千件，多少钱一件？', py: 'Rúguǒ wǒ yào yìqiān jiàn, duōshao qián yí jiàn?', es: 'Si quiero 1000 piezas, ¿cuánto cada una?', en: 'If I take 1,000, how much each?', fr: 'Si j\'en prends 1 000, combien la pièce ?', q: 'best', fb: 'Excelente: usas el volumen como palanca.' },
      { zh: '最少要多少件？', py: 'Zuì shǎo yào duōshao jiàn?', es: '¿Mínimo cuántas piezas?', en: 'How many at least?', fr: 'Combien au minimum ?', q: 'bad', fb: 'Ya te lo dijo: 300 en total, 100 por color.' },
      { zh: '量大有优惠吗？', py: 'Liàng dà yǒu yōuhuì ma?', es: '¿Hay descuento por volumen?', en: 'Any volume discount?', fr: 'Une remise sur la quantité ?', q: 'ok', fb: 'Buena idea; con una cifra concreta es aún más efectivo.' }
    ]},
    { who: 'v', zh: '一千件的话，八十块。', py: 'Yìqiān jiàn dehuà, bāshí kuài.', es: 'Con 1000 piezas, 80 yuanes.', en: 'For 1,000 pieces, 80 yuan.', fr: 'Pour 1 000 pièces, 80 yuans.' },
    { who: 'me', options: [
      { zh: '别家更便宜。七十块可以吗？', py: 'Bié jiā gèng piányi. Qīshí kuài kěyǐ ma?', es: 'En otra tienda es más barato. ¿70 yuanes?', en: 'Others are cheaper. Is 70 OK?', fr: 'Ailleurs c\'est moins cher. 70, ça va ?', q: 'best', fb: 'Comparación + contraoferta concreta: técnica de manual.' },
      { zh: '好的。', py: 'Hǎo de.', es: 'Vale.', en: 'OK.', fr: 'D\'accord.', q: 'bad', fb: 'Aún hay margen. ¡Haz una contraoferta!' },
      { zh: '能不能再便宜一点？', py: 'Néng bu néng zài piányi yìdiǎn?', es: '¿Puede bajar un poco más?', en: 'Can you go lower?', fr: 'Vous pouvez baisser ?', q: 'ok', fb: 'Bien, aunque sin cifra dejas que él decida cuánto baja.' }
    ]},
    { who: 'v', zh: '七十太低了，七十五吧。', py: 'Qīshí tài dī le, qīshíwǔ ba.', es: '70 es muy poco, digamos 75.', en: '70 is too low, let\'s say 75.', fr: '70, c\'est trop bas, disons 75.' },
    { who: 'me', options: [
      { zh: '我们可以长期合作。七十二，好吗？', py: 'Wǒmen kěyǐ chángqī hézuò. Qīshí\'èr, hǎo ma?', es: 'Podemos trabajar a largo plazo. ¿72, vale?', en: 'We can work long-term. 72, OK?', fr: 'On peut travailler sur le long terme. 72, d\'accord ?', q: 'best', fb: 'Ofreces futuro y te encuentras cerca del medio. ¡Muy profesional!' },
      { zh: '好，成交！', py: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'ok', fb: '75 es un buen precio (bajaste de 90), pero podías rascar un poco más.' },
      { zh: '你好！', py: 'Nǐ hǎo!', es: '¡Hola!', en: 'Hello!', fr: 'Bonjour !', q: 'bad', fb: 'No es momento de saludar 😅' }
    ]},
    { who: 'v', zh: '好吧，七十二。', py: 'Hǎo ba, qīshí\'èr.', es: 'Está bien, 72.', en: 'Alright, 72.', fr: 'Bon, d\'accord, 72.' },
    { who: 'me', options: [
      { zh: '好，成交！', py: 'Hǎo, chéngjiāo!', es: '¡Bien, trato hecho!', en: 'OK, deal!', fr: 'D\'accord, marché conclu !', q: 'best', fb: '¡Bajaste de 90 a 72 yuanes: un 20 % menos! 🎉' },
      { zh: '太贵了！', py: 'Tài guì le!', es: '¡Demasiado caro!', en: 'Too expensive!', fr: 'Trop cher !', q: 'bad', fb: 'Aceptó tu propia oferta. Seguir regateando ahora hace perder la confianza.' },
      { zh: '最低价是多少？', py: 'Zuì dī jià shì duōshao?', es: '¿Cuál es el precio más bajo?', en: 'What\'s the lowest price?', fr: 'Le prix le plus bas ?', q: 'bad', fb: 'Ya lo tienes: 72. ¡Cierra el trato!' }
    ]}
  ]
},

/* ============ 3. TALLAS, COLORES, VARIANTES Y CALIDAD ============ */
{
  id: 'tallas-calidad', icon: '👕', hsk: 2, minLevel: 2,
  title: 'Tallas, colores, variantes y calidad',
  desc: 'Pregunta colores, tallas y tela, comprueba la calidad, pide muestras y confirma si hay stock.',
  tips: [
    'Pide siempre muestras (样品 yàngpǐn) antes del pedido grande. Muchas veces el costo de la muestra se descuenta del pedido.',
    '现货 xiànhuò = en stock, listo para llevar. Si no hay, pregunta el plazo de entrega: 交货期 jiāohuòqī.',
    'Revisa costuras, hilos sueltos (线头 xiàntóu), cremalleras, etiquetas y que el color sea igual al de la muestra.',
    'Tallas chinas suelen ser más pequeñas: pide medidas (尺寸 chǐcun) y compara con tu mercado.'
  ],
  phrases: [
    { zh: '有什么颜色？', py: 'Yǒu shénme yánsè?', es: '¿Qué colores hay?', en: 'What colors are there?', fr: 'Quelles couleurs avez-vous ?' },
    { zh: '有黑色的吗？', py: 'Yǒu hēisè de ma?', es: '¿Hay en negro?', en: 'Do you have it in black?', fr: 'Vous l\'avez en noir ?' },
    { zh: '有哪些尺码？', py: 'Yǒu nǎxiē chǐmǎ?', es: '¿Qué tallas hay?', en: 'What sizes are available?', fr: 'Quelles tailles avez-vous ?' },
    { zh: '有大码吗？', py: 'Yǒu dà mǎ ma?', es: '¿Hay talla grande?', en: 'Do you have large sizes?', fr: 'Vous avez des grandes tailles ?' },
    { zh: '这是什么面料？', py: 'Zhè shì shénme miànliào?', es: '¿Qué tela es esta?', en: 'What fabric is this?', fr: 'C\'est quel tissu ?' },
    { zh: '是纯棉的吗？', py: 'Shì chún mián de ma?', es: '¿Es 100 % algodón?', en: 'Is it 100% cotton?', fr: 'C\'est 100 % coton ?' },
    { zh: '质量怎么样？', py: 'Zhìliàng zěnmeyàng?', es: '¿Qué tal es la calidad?', en: 'How is the quality?', fr: 'La qualité est comment ?' },
    { zh: '我要质量好一点的。', py: 'Wǒ yào zhìliàng hǎo yìdiǎn de.', es: 'Quiero uno de mejor calidad.', en: 'I want better quality.', fr: 'Je veux une meilleure qualité.' },
    { zh: '可以看看样品吗？', py: 'Kěyǐ kànkan yàngpǐn ma?', es: '¿Puedo ver una muestra?', en: 'Can I see a sample?', fr: 'Je peux voir un échantillon ?' },
    { zh: '样品多少钱？', py: 'Yàngpǐn duōshao qián?', es: '¿Cuánto cuesta la muestra?', en: 'How much is the sample?', fr: 'Combien coûte l\'échantillon ?' },
    { zh: '有现货吗？', py: 'Yǒu xiànhuò ma?', es: '¿Tiene en stock?', en: 'Do you have it in stock?', fr: 'Vous l\'avez en stock ?' },
    { zh: '这个有点儿问题。', py: 'Zhège yǒudiǎnr wèntí.', es: 'Esto tiene un pequeño problema.', en: 'There\'s a little problem with this.', fr: 'Il y a un petit problème avec ça.' },
    { zh: '可以印我的商标吗？', py: 'Kěyǐ yìn wǒ de shāngbiāo ma?', es: '¿Pueden imprimir mi logo / marca?', en: 'Can you print my logo?', fr: 'Vous pouvez imprimer mon logo ?' },
    { zh: '我先要两件样品。', py: 'Wǒ xiān yào liǎng jiàn yàngpǐn.', es: 'Primero quiero dos muestras.', en: 'First I want two samples.', fr: 'D\'abord, je veux deux échantillons.',
      note: '两 liǎng = “dos” delante de un clasificador (两件, 两个).' }
  ],
  dialogue: [
    { who: 'v', zh: '这款卫衣是新款。', py: 'Zhè kuǎn wèiyī shì xīnkuǎn.', es: 'Esta sudadera es un modelo nuevo.', en: 'This hoodie is a new style.', fr: 'Ce sweat est un nouveau modèle.' },
    { who: 'me', options: [
      { zh: '有什么颜色？', py: 'Yǒu shénme yánsè?', es: '¿Qué colores hay?', en: 'What colors are there?', fr: 'Quelles couleurs ?', q: 'best', fb: 'Bien: conoce las variantes antes de hablar de precio.' },
      { zh: '好，成交！', py: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'bad', fb: 'Ni has visto colores, tallas ni calidad…' },
      { zh: '这个多少钱？', py: 'Zhège duōshao qián?', es: '¿Cuánto cuesta?', en: 'How much?', fr: 'Combien ?', q: 'ok', fb: 'Válido, pero aquí practicamos las variantes primero.' }
    ]},
    { who: 'v', zh: '有黑色、白色和灰色。', py: 'Yǒu hēisè, báisè hé huīsè.', es: 'Hay negro, blanco y gris.', en: 'Black, white and grey.', fr: 'Il y a noir, blanc et gris.' },
    { who: 'me', options: [
      { zh: '有哪些尺码？', py: 'Yǒu nǎxiē chǐmǎ?', es: '¿Qué tallas hay?', en: 'What sizes are there?', fr: 'Quelles tailles ?', q: 'best', fb: 'Perfecto: después de colores, tallas.' },
      { zh: '有黑色的吗？', py: 'Yǒu hēisè de ma?', es: '¿Hay en negro?', en: 'Do you have black?', fr: 'Vous avez du noir ?', q: 'bad', fb: '¡Acaba de decir 黑色 hēisè! Escucha otra vez.' },
      { zh: '我听不懂。', py: 'Wǒ tīng bu dǒng.', es: 'No entiendo.', en: 'I don\'t understand.', fr: 'Je ne comprends pas.', q: 'ok', fb: 'Honesto 🙂 Pista: dijo negro, blanco y gris.' }
    ]},
    { who: 'v', zh: '从小码到加大码都有。', py: 'Cóng xiǎo mǎ dào jiā dà mǎ dōu yǒu.', es: 'Hay desde la talla S hasta la XL.', en: 'We have from small to extra large.', fr: 'Nous avons du S au XL.' },
    { who: 'me', options: [
      { zh: '这是什么面料？', py: 'Zhè shì shénme miànliào?', es: '¿Qué tela es?', en: 'What fabric is it?', fr: 'C\'est quel tissu ?', q: 'best', fb: 'Bien: el material define calidad y precio de reventa.' },
      { zh: '有大码吗？', py: 'Yǒu dà mǎ ma?', es: '¿Hay talla grande?', en: 'Any large sizes?', fr: 'Des grandes tailles ?', q: 'bad', fb: 'Dijo que hay hasta 加大码 (XL).' },
      { zh: '太贵了！', py: 'Tài guì le!', es: '¡Demasiado caro!', en: 'Too expensive!', fr: 'Trop cher !', q: 'bad', fb: 'Todavía no hay precio.' }
    ]},
    { who: 'v', zh: '是纯棉的，质量很好。', py: 'Shì chún mián de, zhìliàng hěn hǎo.', es: 'Es 100 % algodón, de muy buena calidad.', en: 'It\'s 100% cotton, very good quality.', fr: 'C\'est 100 % coton, très bonne qualité.' },
    { who: 'me', options: [
      { zh: '可以看看样品吗？', py: 'Kěyǐ kànkan yàngpǐn ma?', es: '¿Puedo ver una muestra?', en: 'Can I see a sample?', fr: 'Je peux voir un échantillon ?', q: 'best', fb: 'Nunca te fíes solo de las palabras: compruébalo con una muestra.' },
      { zh: '是纯棉的吗？', py: 'Shì chún mián de ma?', es: '¿Es 100 % algodón?', en: 'Is it 100% cotton?', fr: 'C\'est 100 % coton ?', q: 'bad', fb: 'Te lo acaba de decir: 纯棉.' },
      { zh: '质量怎么样？', py: 'Zhìliàng zěnmeyàng?', es: '¿Qué tal la calidad?', en: 'How\'s the quality?', fr: 'Et la qualité ?', q: 'ok', fb: 'Dijo 质量很好 (muy buena). Mejor pide verla.' }
    ]},
    { who: 'v', zh: '可以，样品五十块一件。', py: 'Kěyǐ, yàngpǐn wǔshí kuài yí jiàn.', es: 'Sí, la muestra cuesta 50 yuanes cada una.', en: 'Sure, samples are 50 yuan each.', fr: 'Oui, l\'échantillon coûte 50 yuans la pièce.' },
    { who: 'me', options: [
      { zh: '有现货吗？', py: 'Yǒu xiànhuò ma?', es: '¿Tiene en stock?', en: 'Is it in stock?', fr: 'C\'est en stock ?', q: 'best', fb: 'Muy bien: saber si hay stock define tus plazos.' },
      { zh: '样品多少钱？', py: 'Yàngpǐn duōshao qián?', es: '¿Cuánto la muestra?', en: 'How much is the sample?', fr: 'Combien l\'échantillon ?', q: 'bad', fb: 'Ya lo dijo: 50 yuanes.' },
      { zh: '可以印我的商标吗？', py: 'Kěyǐ yìn wǒ de shāngbiāo ma?', es: '¿Pueden imprimir mi logo?', en: 'Can you print my logo?', fr: 'Vous pouvez imprimer mon logo ?', q: 'ok', fb: 'Buena pregunta para después; ahora confirma el stock.' }
    ]},
    { who: 'v', zh: '有现货，今天就可以发货。', py: 'Yǒu xiànhuò, jīntiān jiù kěyǐ fāhuò.', es: 'Hay stock, se puede enviar hoy mismo.', en: 'In stock, we can ship today.', fr: 'En stock, on peut expédier aujourd\'hui.' },
    { who: 'me', options: [
      { zh: '好的，我先要两件样品。', py: 'Hǎo de, wǒ xiān yào liǎng jiàn yàngpǐn.', es: 'Bien, primero quiero dos muestras.', en: 'OK, first I\'ll take two samples.', fr: 'D\'accord, je prends d\'abord deux échantillons.', q: 'best', fb: '¡Compra inteligente! Pruebas antes del pedido grande. 🎉' },
      { zh: '我要五百件。', py: 'Wǒ yào wǔbǎi jiàn.', es: 'Quiero 500 piezas.', en: 'I want 500.', fr: 'J\'en veux 500.', q: 'ok', fb: 'Arriesgado sin ver la muestra, pero vale si confías en el proveedor.' },
      { zh: '你好！', py: 'Nǐ hǎo!', es: '¡Hola!', en: 'Hello!', fr: 'Bonjour !', q: 'bad', fb: 'Ya están en el cierre 🙂' }
    ]}
  ]
},

/* ============ VISTAS PREVIAS (frases clave, el diálogo llegará después) ============ */
{
  id: 'comparar', icon: '⚖️', hsk: 2, minLevel: 3,
  title: 'Comparar proveedores',
  desc: 'Averigua si es fábrica o intermediario, sus plazos y ventajas.',
  tips: ['工厂 gōngchǎng (fábrica) suele dar mejor precio que 贸易公司 màoyì gōngsī (empresa comercializadora), pero con mínimos más altos.'],
  phrases: [
    { zh: '你们是工厂还是贸易公司？', py: 'Nǐmen shì gōngchǎng háishi màoyì gōngsī?', es: '¿Son fábrica o empresa comercializadora?', en: 'Are you a factory or a trading company?', fr: 'Vous êtes une usine ou une société de négoce ?' },
    { zh: '我在比较几家供应商。', py: 'Wǒ zài bǐjiào jǐ jiā gōngyìngshāng.', es: 'Estoy comparando varios proveedores.', en: 'I\'m comparing several suppliers.', fr: 'Je compare plusieurs fournisseurs.' },
    { zh: '你们的价格比别家高。', py: 'Nǐmen de jiàgé bǐ bié jiā gāo.', es: 'Su precio es más alto que el de otros.', en: 'Your price is higher than others.', fr: 'Votre prix est plus élevé que les autres.' },
    { zh: '交货期多长？', py: 'Jiāohuòqī duō cháng?', es: '¿Cuál es el plazo de entrega?', en: 'What\'s the lead time?', fr: 'Quel est le délai de livraison ?' },
    { zh: '你们有什么优势？', py: 'Nǐmen yǒu shénme yōushì?', es: '¿Qué ventajas tienen ustedes?', en: 'What are your advantages?', fr: 'Quels sont vos avantages ?' }
  ]
},
{
  id: 'reclamar', icon: '⚠️', hsk: 2, minLevel: 3,
  title: 'Reclamar por calidad',
  desc: 'Explica defectos y pide cambio o reembolso con firmeza y respeto.',
  tips: ['Reclama con calma y con fotos. Perder los nervios hace “perder la cara” (丢面子) a ambos y complica la solución.'],
  phrases: [
    { zh: '质量有问题。', py: 'Zhìliàng yǒu wèntí.', es: 'Hay un problema de calidad.', en: 'There\'s a quality problem.', fr: 'Il y a un problème de qualité.' },
    { zh: '这些衣服有很多线头。', py: 'Zhèxiē yīfu yǒu hěn duō xiàntóu.', es: 'Esta ropa tiene muchos hilos sueltos.', en: 'These clothes have lots of loose threads.', fr: 'Ces vêtements ont beaucoup de fils qui dépassent.' },
    { zh: '颜色和样品不一样。', py: 'Yánsè hé yàngpǐn bù yíyàng.', es: 'El color no es igual al de la muestra.', en: 'The color is different from the sample.', fr: 'La couleur n\'est pas la même que l\'échantillon.' },
    { zh: '尺码不对。', py: 'Chǐmǎ bú duì.', es: 'La talla no es correcta.', en: 'The size is wrong.', fr: 'La taille n\'est pas bonne.' },
    { zh: '可以换货或者退款吗？', py: 'Kěyǐ huàn huò huòzhě tuìkuǎn ma?', es: '¿Pueden cambiar la mercancía o devolver el dinero?', en: 'Can you exchange the goods or refund?', fr: 'Vous pouvez échanger ou rembourser ?' }
  ]
},
{
  id: 'envio-aduana', icon: '🚢', hsk: 2, minLevel: 4,
  title: 'Envío y aduana',
  desc: 'Marítimo o aéreo, costo del flete, tiempos y documentos.',
  tips: ['Lo normal es que el proveedor entregue en el almacén de tu agente de carga (货代 huòdài) en Cantón, y el agente consolida y envía.'],
  phrases: [
    { zh: '可以帮我发货吗？', py: 'Kěyǐ bāng wǒ fāhuò ma?', es: '¿Pueden enviarme la mercancía?', en: 'Can you ship the goods for me?', fr: 'Vous pouvez m\'expédier la marchandise ?' },
    { zh: '海运还是空运？', py: 'Hǎiyùn háishi kōngyùn?', es: '¿Marítimo o aéreo?', en: 'Sea freight or air freight?', fr: 'Fret maritime ou aérien ?' },
    { zh: '运费多少？', py: 'Yùnfèi duōshao?', es: '¿Cuánto cuesta el flete?', en: 'How much is shipping?', fr: 'Combien coûte le transport ?' },
    { zh: '多久能到？', py: 'Duō jiǔ néng dào?', es: '¿En cuánto tiempo llega?', en: 'How long does it take to arrive?', fr: 'Ça arrive en combien de temps ?' },
    { zh: '请把货送到货代仓库。', py: 'Qǐng bǎ huò sòng dào huòdài cāngkù.', es: 'Lleve la mercancía al almacén de mi agente de carga.', en: 'Please deliver the goods to my forwarder\'s warehouse.', fr: 'Livrez la marchandise à l\'entrepôt de mon transitaire.' },
    { zh: '报关的资料准备好了吗？', py: 'Bàoguān de zīliào zhǔnbèi hǎo le ma?', es: '¿Están listos los documentos de aduana?', en: 'Are the customs documents ready?', fr: 'Les documents de douane sont prêts ?' }
  ]
},
{
  id: 'pago', icon: '💳', hsk: 2, minLevel: 4,
  title: 'Forma de pago',
  desc: 'WeChat Pay, Alipay, depósito y saldo final, recibos.',
  tips: ['Lo habitual: 30 % de depósito (定金 dìngjīn) y el resto (尾款 wěikuǎn) antes del envío. Configura Alipay o WeChat Pay con tu tarjeta antes de viajar.'],
  phrases: [
    { zh: '怎么付款？', py: 'Zěnme fùkuǎn?', es: '¿Cómo se paga?', en: 'How do I pay?', fr: 'Comment je paie ?' },
    { zh: '可以用微信支付吗？', py: 'Kěyǐ yòng Wēixìn zhīfù ma?', es: '¿Puedo pagar con WeChat Pay?', en: 'Can I pay with WeChat Pay?', fr: 'Je peux payer avec WeChat Pay ?' },
    { zh: '支付宝可以吗？', py: 'Zhīfùbǎo kěyǐ ma?', es: '¿Aceptan Alipay?', en: 'Is Alipay OK?', fr: 'Alipay, c\'est possible ?' },
    { zh: '先付百分之三十定金。', py: 'Xiān fù bǎi fēn zhī sānshí dìngjīn.', es: 'Primero se paga un 30 % de depósito.', en: 'First pay a 30% deposit.', fr: 'D\'abord un acompte de 30 %.' },
    { zh: '发货前付尾款。', py: 'Fāhuò qián fù wěikuǎn.', es: 'El saldo se paga antes del envío.', en: 'Pay the balance before shipping.', fr: 'Le solde est payé avant l\'expédition.' },
    { zh: '请给我开收据。', py: 'Qǐng gěi wǒ kāi shōujù.', es: 'Por favor, deme un recibo.', en: 'Please give me a receipt.', fr: 'Donnez-moi un reçu, s\'il vous plaît.' }
  ]
},
{
  id: 'cerrar', icon: '🤝', hsk: 2, minLevel: 5,
  title: 'Cerrar el trato',
  desc: 'Confirma el pedido, la fecha de entrega y despídete dejando la puerta abierta.',
  tips: ['Pide siempre el pedido por escrito (订单 dìngdān) con precio, cantidades, colores, tallas y fecha.'],
  phrases: [
    { zh: '我们定下来吧。', py: 'Wǒmen dìng xiàlai ba.', es: 'Dejémoslo cerrado.', en: 'Let\'s settle it.', fr: 'Concluons.' },
    { zh: '什么时候可以交货？', py: 'Shénme shíhou kěyǐ jiāohuò?', es: '¿Cuándo pueden entregar?', en: 'When can you deliver?', fr: 'Quand pouvez-vous livrer ?' },
    { zh: '请把订单发给我确认。', py: 'Qǐng bǎ dìngdān fā gěi wǒ quèrèn.', es: 'Envíeme el pedido para confirmarlo.', en: 'Please send me the order to confirm.', fr: 'Envoyez-moi la commande pour confirmation.' },
    { zh: '合作愉快！', py: 'Hézuò yúkuài!', es: '¡Un placer hacer negocios!', en: 'Pleasure doing business!', fr: 'Au plaisir de travailler ensemble !' },
    { zh: '下次我还来找你。', py: 'Xià cì wǒ hái lái zhǎo nǐ.', es: 'La próxima vez vuelvo contigo.', en: 'Next time I\'ll come back to you.', fr: 'La prochaine fois, je reviens vous voir.' }
  ]
},
{
  id: 'vender', icon: '🛍️', hsk: 2, minLevel: 5,
  title: 'Vender y presentar productos',
  desc: 'Ahora eres tú quien vende: presenta, convence y ofrece descuento.',
  tips: ['Útil si vendes a clientes chinos o en ferias como la Feria de Cantón (广交会 Guǎngjiāohuì).'],
  phrases: [
    { zh: '这是我们的新产品。', py: 'Zhè shì wǒmen de xīn chǎnpǐn.', es: 'Este es nuestro nuevo producto.', en: 'This is our new product.', fr: 'Voici notre nouveau produit.' },
    { zh: '质量很好，价格也合理。', py: 'Zhìliàng hěn hǎo, jiàgé yě hélǐ.', es: 'La calidad es muy buena y el precio razonable.', en: 'Great quality and a reasonable price.', fr: 'Très bonne qualité et prix raisonnable.' },
    { zh: '这款卖得很好。', py: 'Zhè kuǎn mài de hěn hǎo.', es: 'Este modelo se vende muy bien.', en: 'This style sells very well.', fr: 'Ce modèle se vend très bien.' },
    { zh: '你想要什么颜色？', py: 'Nǐ xiǎng yào shénme yánsè?', es: '¿Qué color quieres?', en: 'What color would you like?', fr: 'Quelle couleur voulez-vous ?' },
    { zh: '买得多可以打折。', py: 'Mǎi de duō kěyǐ dǎzhé.', es: 'Si compras más, hay descuento.', en: 'Buy more and get a discount.', fr: 'Si vous achetez plus, il y a une remise.' },
    { zh: '你可以先试一下。', py: 'Nǐ kěyǐ xiān shì yíxià.', es: 'Puedes probarlo primero.', en: 'You can try it first.', fr: 'Vous pouvez d\'abord l\'essayer.' }
  ]
}
],

/* ------------------------------------------------------------------ */
/*  MAZOS DE TARJETAS DE VOCABULARIO                                   */
/* ------------------------------------------------------------------ */
decks: [
{
  id: 'numeros', icon: '🔢', title: 'Números',
  cards: [
    { zh: '一', py: 'yī', es: '1 (uno)', en: '1 (one)', fr: '1 (un)' },
    { zh: '二', py: 'èr', es: '2 (dos)', en: '2 (two)', fr: '2 (deux)' },
    { zh: '两', py: 'liǎng', es: '2 (dos, delante de clasificador)', en: '2 (two, before a measure word)', fr: '2 (deux, devant un classificateur)' },
    { zh: '三', py: 'sān', es: '3 (tres)', en: '3 (three)', fr: '3 (trois)' },
    { zh: '四', py: 'sì', es: '4 (cuatro)', en: '4 (four)', fr: '4 (quatre)' },
    { zh: '五', py: 'wǔ', es: '5 (cinco)', en: '5 (five)', fr: '5 (cinq)' },
    { zh: '六', py: 'liù', es: '6 (seis)', en: '6 (six)', fr: '6 (six)' },
    { zh: '七', py: 'qī', es: '7 (siete)', en: '7 (seven)', fr: '7 (sept)' },
    { zh: '八', py: 'bā', es: '8 (ocho)', en: '8 (eight)', fr: '8 (huit)' },
    { zh: '九', py: 'jiǔ', es: '9 (nueve)', en: '9 (nine)', fr: '9 (neuf)' },
    { zh: '十', py: 'shí', es: '10 (diez)', en: '10 (ten)', fr: '10 (dix)' },
    { zh: '二十五', py: 'èrshíwǔ', es: '25', en: '25', fr: '25' },
    { zh: '一百', py: 'yìbǎi', es: '100 (cien)', en: '100 (one hundred)', fr: '100 (cent)' },
    { zh: '一千', py: 'yìqiān', es: '1000 (mil)', en: '1,000 (one thousand)', fr: '1 000 (mille)' },
    { zh: '一万', py: 'yíwàn', es: '10 000 (diez mil)', en: '10,000 (ten thousand)', fr: '10 000 (dix mille)' },
    { zh: '半', py: 'bàn', es: 'medio / mitad', en: 'half', fr: 'demi / moitié' }
  ]
},
{
  id: 'precios', icon: '💰', title: 'Precios y dinero',
  cards: [
    { zh: '多少钱？', py: 'duōshao qián?', es: '¿cuánto cuesta?', en: 'how much?', fr: 'combien ça coûte ?' },
    { zh: '钱', py: 'qián', es: 'dinero', en: 'money', fr: 'argent' },
    { zh: '块', py: 'kuài', es: 'yuan (coloquial)', en: 'yuan (colloquial)', fr: 'yuan (familier)' },
    { zh: '元', py: 'yuán', es: 'yuan (formal)', en: 'yuan (formal)', fr: 'yuan (formel)' },
    { zh: '贵', py: 'guì', es: 'caro', en: 'expensive', fr: 'cher' },
    { zh: '便宜', py: 'piányi', es: 'barato', en: 'cheap', fr: 'bon marché' },
    { zh: '更便宜', py: 'gèng piányi', es: 'más barato', en: 'cheaper', fr: 'moins cher' },
    { zh: '便宜一点', py: 'piányi yìdiǎn', es: 'un poco más barato', en: 'a bit cheaper', fr: 'un peu moins cher' },
    { zh: '价格', py: 'jiàgé', es: 'precio', en: 'price', fr: 'prix' },
    { zh: '批发', py: 'pīfā', es: 'al por mayor', en: 'wholesale', fr: 'en gros' },
    { zh: '零售', py: 'língshòu', es: 'al por menor', en: 'retail', fr: 'au détail' },
    { zh: '打折', py: 'dǎzhé', es: 'hacer descuento', en: 'to give a discount', fr: 'faire une remise' },
    { zh: '打八折', py: 'dǎ bā zhé', es: '20 % de descuento (pagas el 80 %)', en: '20% off (pay 80%)', fr: '20 % de remise (on paie 80 %)' },
    { zh: '优惠', py: 'yōuhuì', es: 'descuento / oferta', en: 'discount / deal', fr: 'réduction / offre' },
    { zh: '定金', py: 'dìngjīn', es: 'depósito / anticipo', en: 'deposit', fr: 'acompte' },
    { zh: '付款', py: 'fùkuǎn', es: 'pagar', en: 'to pay', fr: 'payer' }
  ]
},
{
  id: 'materiales', icon: '🧵', title: 'Materiales',
  cards: [
    { zh: '面料', py: 'miànliào', es: 'tela', en: 'fabric', fr: 'tissu' },
    { zh: '棉', py: 'mián', es: 'algodón', en: 'cotton', fr: 'coton' },
    { zh: '纯棉', py: 'chún mián', es: '100 % algodón', en: '100% cotton', fr: '100 % coton' },
    { zh: '涤纶', py: 'dílún', es: 'poliéster', en: 'polyester', fr: 'polyester' },
    { zh: '丝绸', py: 'sīchóu', es: 'seda', en: 'silk', fr: 'soie' },
    { zh: '羊毛', py: 'yángmáo', es: 'lana', en: 'wool', fr: 'laine' },
    { zh: '牛仔布', py: 'niúzǎibù', es: 'tela vaquera / denim', en: 'denim', fr: 'denim' },
    { zh: '真皮', py: 'zhēnpí', es: 'cuero genuino', en: 'genuine leather', fr: 'cuir véritable' },
    { zh: '人造革', py: 'rénzàogé', es: 'cuero sintético', en: 'faux leather', fr: 'similicuir' },
    { zh: '塑料', py: 'sùliào', es: 'plástico', en: 'plastic', fr: 'plastique' },
    { zh: '不锈钢', py: 'bùxiùgāng', es: 'acero inoxidable', en: 'stainless steel', fr: 'acier inoxydable' },
    { zh: '合金', py: 'héjīn', es: 'aleación', en: 'alloy', fr: 'alliage' }
  ]
},
{
  id: 'tallas', icon: '📏', title: 'Tallas y medidas',
  cards: [
    { zh: '尺码', py: 'chǐmǎ', es: 'talla', en: 'size', fr: 'taille' },
    { zh: '小码', py: 'xiǎo mǎ', es: 'talla S (pequeña)', en: 'size S (small)', fr: 'taille S (petite)' },
    { zh: '中码', py: 'zhōng mǎ', es: 'talla M (mediana)', en: 'size M (medium)', fr: 'taille M (moyenne)' },
    { zh: '大码', py: 'dà mǎ', es: 'talla L (grande)', en: 'size L (large)', fr: 'taille L (grande)' },
    { zh: '加大码', py: 'jiā dà mǎ', es: 'talla XL', en: 'size XL', fr: 'taille XL' },
    { zh: '均码', py: 'jūnmǎ', es: 'talla única', en: 'one size', fr: 'taille unique' },
    { zh: '尺寸', py: 'chǐcun', es: 'medidas / dimensiones', en: 'measurements', fr: 'dimensions' },
    { zh: '长', py: 'cháng', es: 'largo', en: 'long', fr: 'long' },
    { zh: '短', py: 'duǎn', es: 'corto', en: 'short', fr: 'court' },
    { zh: '大', py: 'dà', es: 'grande', en: 'big', fr: 'grand' },
    { zh: '小', py: 'xiǎo', es: 'pequeño', en: 'small', fr: 'petit' },
    { zh: '紧', py: 'jǐn', es: 'ajustado', en: 'tight', fr: 'serré' }
  ]
},
{
  id: 'colores', icon: '🎨', title: 'Colores',
  cards: [
    { zh: '颜色', py: 'yánsè', es: 'color', en: 'color', fr: 'couleur' },
    { zh: '黑色', py: 'hēisè', es: 'negro', en: 'black', fr: 'noir' },
    { zh: '白色', py: 'báisè', es: 'blanco', en: 'white', fr: 'blanc' },
    { zh: '红色', py: 'hóngsè', es: 'rojo', en: 'red', fr: 'rouge' },
    { zh: '蓝色', py: 'lánsè', es: 'azul', en: 'blue', fr: 'bleu' },
    { zh: '绿色', py: 'lǜsè', es: 'verde', en: 'green', fr: 'vert' },
    { zh: '黄色', py: 'huángsè', es: 'amarillo', en: 'yellow', fr: 'jaune' },
    { zh: '灰色', py: 'huīsè', es: 'gris', en: 'grey', fr: 'gris' },
    { zh: '粉色', py: 'fěnsè', es: 'rosa', en: 'pink', fr: 'rose' },
    { zh: '紫色', py: 'zǐsè', es: 'morado', en: 'purple', fr: 'violet' },
    { zh: '咖啡色', py: 'kāfēisè', es: 'marrón', en: 'brown', fr: 'marron' },
    { zh: '米色', py: 'mǐsè', es: 'beige', en: 'beige', fr: 'beige' }
  ]
},
{
  id: 'comercio', icon: '🏪', title: 'Comercio esencial',
  cards: [
    { zh: '老板', py: 'lǎobǎn', es: 'jefe / dueño (vendedor)', en: 'boss / shop owner', fr: 'patron' },
    { zh: '件', py: 'jiàn', es: 'clasificador de prendas (pieza)', en: 'measure word for clothes', fr: 'classificateur (vêtements)' },
    { zh: '个', py: 'gè', es: 'clasificador general', en: 'general measure word', fr: 'classificateur général' },
    { zh: '双', py: 'shuāng', es: 'par (zapatos, calcetines)', en: 'pair', fr: 'paire' },
    { zh: '打', py: 'dá', es: 'docena', en: 'dozen', fr: 'douzaine' },
    { zh: '箱', py: 'xiāng', es: 'caja', en: 'box / carton', fr: 'carton' },
    { zh: '样品', py: 'yàngpǐn', es: 'muestra', en: 'sample', fr: 'échantillon' },
    { zh: '质量', py: 'zhìliàng', es: 'calidad', en: 'quality', fr: 'qualité' },
    { zh: '现货', py: 'xiànhuò', es: 'en stock', en: 'in stock', fr: 'en stock' },
    { zh: '起订量', py: 'qǐdìngliàng', es: 'pedido mínimo (MOQ)', en: 'minimum order (MOQ)', fr: 'commande minimum' },
    { zh: '发货', py: 'fāhuò', es: 'enviar la mercancía', en: 'to ship goods', fr: 'expédier' },
    { zh: '工厂', py: 'gōngchǎng', es: 'fábrica', en: 'factory', fr: 'usine' },
    { zh: '供应商', py: 'gōngyìngshāng', es: 'proveedor', en: 'supplier', fr: 'fournisseur' },
    { zh: '成交', py: 'chéngjiāo', es: 'cerrar el trato', en: 'to close a deal', fr: 'conclure' },
    { zh: '新款', py: 'xīnkuǎn', es: 'modelo nuevo', en: 'new style', fr: 'nouveau modèle' },
    { zh: '微信', py: 'Wēixìn', es: 'WeChat', en: 'WeChat', fr: 'WeChat' }
  ]
}
],

/* ------------------------------------------------------------------ */
/*  MINI JUEGO DE REGATEO                                              */
/* ------------------------------------------------------------------ */
haggle: [
  { ctx: 'Un bolso en un puesto del mercado.',
    zh: '这个包两百块。', py: 'Zhège bāo liǎngbǎi kuài.', es: 'Este bolso cuesta 200 yuanes.', en: 'This bag is 200 yuan.', fr: 'Ce sac coûte 200 yuans.',
    options: [
      { zh: '太贵了！一百二十块可以吗？', py: 'Tài guì le! Yìbǎi èrshí kuài kěyǐ ma?', es: '¡Muy caro! ¿120 yuanes?', en: 'Too expensive! Is 120 OK?', fr: 'Trop cher ! 120, ça va ?', pts: 3, fb: 'Contraoferta firme con número. Así se regatea en el mercado.' },
      { zh: '好的，我买。', py: 'Hǎo de, wǒ mǎi.', es: 'Vale, lo compro.', en: 'OK, I\'ll buy it.', fr: 'D\'accord, je l\'achète.', pts: 0, fb: 'Nunca aceptes el primer precio: casi siempre está inflado.' },
      { zh: '便宜一点吧。', py: 'Piányi yìdiǎn ba.', es: 'Un poco más barato, ¿no?', en: 'A bit cheaper, please.', fr: 'Un peu moins cher, allez.', pts: 2, fb: 'Bien, pero sin cifra dejas que él decida cuánto baja.' }
    ]},
  { ctx: 'El vendedor quiere saber cuánto vas a comprar.',
    zh: '量大的话可以便宜。你要多少？', py: 'Liàng dà dehuà kěyǐ piányi. Nǐ yào duōshao?', es: 'Si es mucha cantidad, puede ser más barato. ¿Cuánto quiere?', en: 'With big quantities it can be cheaper. How many?', fr: 'En grande quantité, c\'est moins cher. Combien en voulez-vous ?',
    options: [
      { zh: '如果价格好，我可以要五百件。', py: 'Rúguǒ jiàgé hǎo, wǒ kěyǐ yào wǔbǎi jiàn.', es: 'Si el precio es bueno, puedo llevar 500.', en: 'If the price is good, I can take 500.', fr: 'Si le prix est bon, je peux en prendre 500.', pts: 3, fb: 'Condicionas el volumen al precio: ¡tú tienes el control!' },
      { zh: '我要一件。', py: 'Wǒ yào yí jiàn.', es: 'Quiero una.', en: 'I want one.', fr: 'J\'en veux une.', pts: 0, fb: 'Con una pieza no hay precio mayorista.' },
      { zh: '不知道。', py: 'Bù zhīdào.', es: 'No sé.', en: 'I don\'t know.', fr: 'Je ne sais pas.', pts: 1, fb: 'Parece que no vienes en serio. Da una cantidad aproximada.' }
    ]},
  { ctx: 'El vendedor no quiere bajar más.',
    zh: '这已经是最低价了。', py: 'Zhè yǐjīng shì zuì dī jià le.', es: 'Este ya es el precio más bajo.', en: 'This is already the lowest price.', fr: 'C\'est déjà le prix le plus bas.',
    options: [
      { zh: '别家更便宜，我再去看看。', py: 'Bié jiā gèng piányi, wǒ zài qù kànkan.', es: 'En otro sitio es más barato, voy a mirar.', en: 'Others are cheaper, I\'ll look around.', fr: 'C\'est moins cher ailleurs, je vais voir.', pts: 3, fb: 'La amenaza de irte es tu mejor arma. Muchas veces te llaman de vuelta.' },
      { zh: '那好吧。', py: 'Nà hǎo ba.', es: 'Bueno, vale.', en: 'Alright then.', fr: 'Bon, d\'accord.', pts: 1, fb: 'Aceptas sin probar. A veces sí es el mínimo, pero compruébalo.' },
      { zh: '你骗我！', py: 'Nǐ piàn wǒ!', es: '¡Me estás engañando!', en: 'You\'re cheating me!', fr: 'Vous m\'arnaquez !', pts: 0, fb: 'Acusar hace perder la cara (面子). Rompe la relación.' }
    ]},
  { ctx: 'Te dicen el pedido mínimo.',
    zh: '起订量是五百件。', py: 'Qǐdìngliàng shì wǔbǎi jiàn.', es: 'El pedido mínimo es de 500 piezas.', en: 'The MOQ is 500 pieces.', fr: 'Le minimum est de 500 pièces.',
    options: [
      { zh: '五百太多了，第一次可以一百件吗？', py: 'Wǔbǎi tài duō le, dì yī cì kěyǐ yìbǎi jiàn ma?', es: '500 es mucho, ¿la primera vez pueden ser 100?', en: '500 is too many. For a first order, 100?', fr: '500, c\'est trop. Pour une première fois, 100 ?', pts: 3, fb: 'Pedir un mínimo menor para la primera compra es muy habitual.' },
      { zh: '好的，没问题。', py: 'Hǎo de, méi wèntí.', es: 'Vale, sin problema.', en: 'OK, no problem.', fr: 'D\'accord, pas de problème.', pts: 1, fb: 'Si te sirve, bien; pero el MOQ casi siempre se negocia.' },
      { zh: '我不要了。', py: 'Wǒ bú yào le.', es: 'Ya no lo quiero.', en: 'I don\'t want it anymore.', fr: 'Je n\'en veux plus.', pts: 0, fb: 'Te rindes demasiado pronto: ¡negocia!' }
    ]},
  { ctx: 'Te ofrecen descuento por pagar en efectivo.',
    zh: '现金付款可以打九五折。', py: 'Xiànjīn fùkuǎn kěyǐ dǎ jiǔ wǔ zhé.', es: 'Pagando en efectivo, 5 % de descuento.', en: 'Paying cash gets 5% off.', fr: 'En espèces, 5 % de remise.',
    options: [
      { zh: '九折可以吗？', py: 'Jiǔ zhé kěyǐ ma?', es: '¿Y un 10 % de descuento?', en: 'How about 10% off?', fr: 'Et 10 % de remise ?', pts: 3, fb: '九折 = pagas el 90 %. Pides el doble de descuento con naturalidad.' },
      { zh: '九五折是什么意思？', py: 'Jiǔ wǔ zhé shì shénme yìsi?', es: '¿Qué significa 九五折?', en: 'What does 九五折 mean?', fr: 'Que veut dire 九五折 ?', pts: 1, fb: 'Pregunta válida… pero ya lo sabes: 95 % del precio = 5 % menos.' },
      { zh: '打五折吧！', py: 'Dǎ wǔ zhé ba!', es: '¡Hazme 50 % de descuento!', en: 'Give me 50% off!', fr: 'Faites-moi 50 % !', pts: 0, fb: '五折 = 50 %. Irreal: pierdes credibilidad.' }
    ]},
  { ctx: 'Quieres una muestra antes del pedido.',
    zh: '样品要收费，一百块。', py: 'Yàngpǐn yào shōufèi, yìbǎi kuài.', es: 'La muestra se cobra: 100 yuanes.', en: 'Samples are charged: 100 yuan.', fr: 'L\'échantillon est payant : 100 yuans.',
    options: [
      { zh: '下大货的时候可以退样品费吗？', py: 'Xià dàhuò de shíhou kěyǐ tuì yàngpǐnfèi ma?', es: '¿Me devuelven el costo de la muestra cuando haga el pedido grande?', en: 'Can the sample fee be refunded with the bulk order?', fr: 'Les frais d\'échantillon sont remboursés avec la grosse commande ?', pts: 3, fb: 'Práctica muy común: el costo de la muestra se descuenta del pedido.' },
      { zh: '样品为什么这么贵？', py: 'Yàngpǐn wèishénme zhème guì?', es: '¿Por qué es tan cara la muestra?', en: 'Why is the sample so expensive?', fr: 'Pourquoi l\'échantillon est si cher ?', pts: 2, fb: 'Bien cuestionar, pero mejor proponer una solución.' },
      { zh: '那我不要样品了。', py: 'Nà wǒ bú yào yàngpǐn le.', es: 'Entonces no quiero muestra.', en: 'Then I don\'t want a sample.', fr: 'Alors je ne veux pas d\'échantillon.', pts: 0, fb: 'Ahorrar en la muestra puede costarte un pedido entero de mala calidad.' }
    ]},
  { ctx: 'Hablan de la forma de pago.',
    zh: '要先付全款。', py: 'Yào xiān fù quánkuǎn.', es: 'Hay que pagar todo por adelantado.', en: 'Full payment upfront.', fr: 'Il faut tout payer d\'avance.',
    options: [
      { zh: '我们先付三成定金，发货前付尾款。', py: 'Wǒmen xiān fù sān chéng dìngjīn, fāhuò qián fù wěikuǎn.', es: 'Pagamos un 30 % de depósito y el resto antes del envío.', en: 'We pay a 30% deposit and the balance before shipping.', fr: 'On paie 30 % d\'acompte et le solde avant l\'expédition.', pts: 3, fb: 'El estándar del comercio: 30/70. Te protege.' },
      { zh: '好的，我现在付。', py: 'Hǎo de, wǒ xiànzài fù.', es: 'Vale, pago ahora.', en: 'OK, I\'ll pay now.', fr: 'D\'accord, je paie maintenant.', pts: 0, fb: 'Pagar el 100 % por adelantado a un proveedor nuevo es arriesgado.' },
      { zh: '可以货到付款吗？', py: 'Kěyǐ huò dào fùkuǎn ma?', es: '¿Puedo pagar contra entrega?', en: 'Can I pay on delivery?', fr: 'Je peux payer à la livraison ?', pts: 1, fb: 'Poco realista para exportación con un proveedor nuevo.' }
    ]},
  { ctx: 'El precio no incluye transporte.',
    zh: '这个价格不包运费。', py: 'Zhège jiàgé bù bāo yùnfèi.', es: 'Este precio no incluye el transporte.', en: 'This price doesn\'t include shipping.', fr: 'Ce prix n\'inclut pas le transport.',
    options: [
      { zh: '能帮我送到货代仓库吗？', py: 'Néng bāng wǒ sòng dào huòdài cāngkù ma?', es: '¿Me lo pueden llevar al almacén de mi agente de carga?', en: 'Can you deliver to my forwarder\'s warehouse?', fr: 'Vous pouvez livrer à l\'entrepôt de mon transitaire ?', pts: 3, fb: 'La entrega local en Cantón suele ser gratis o muy barata. ¡Pídela!' },
      { zh: '运费多少？', py: 'Yùnfèi duōshao?', es: '¿Cuánto es el flete?', en: 'How much is shipping?', fr: 'Combien le transport ?', pts: 2, fb: 'Buena pregunta; aún mejor pedir entrega gratis al agente.' },
      { zh: '哦。', py: 'Ó.', es: 'Ah.', en: 'Oh.', fr: 'Ah.', pts: 0, fb: 'Pierdes la oportunidad de negociar el transporte.' }
    ]},
  { ctx: 'Última oferta del vendedor.',
    zh: '八十块，不能再少了。', py: 'Bāshí kuài, bù néng zài shǎo le.', es: '80 yuanes, no puedo bajar más.', en: '80 yuan, can\'t go any lower.', fr: '80 yuans, je ne peux pas baisser plus.',
    options: [
      { zh: '七十五，我今天就下单。', py: 'Qīshíwǔ, wǒ jīntiān jiù xià dān.', es: '75 y hago el pedido hoy mismo.', en: '75 and I\'ll order today.', fr: '75 et je commande aujourd\'hui.', pts: 3, fb: 'Cerrar rápido a cambio de un último descuento: muy eficaz.' },
      { zh: '八十太贵了，五十！', py: 'Bāshí tài guì le, wǔshí!', es: '80 es caro, ¡50!', en: '80 is too much, 50!', fr: '80, c\'est trop, 50 !', pts: 1, fb: 'Demasiado agresivo en la recta final: puedes romper el trato.' },
      { zh: '好吧。', py: 'Hǎo ba.', es: 'Bueno.', en: 'Alright.', fr: 'Bon.', pts: 1, fb: 'Aceptable, pero quedaba un pequeño margen.' }
    ]},
  { ctx: 'Comparas precios entre puestos.',
    zh: '我们的质量比别家好。', py: 'Wǒmen de zhìliàng bǐ bié jiā hǎo.', es: 'Nuestra calidad es mejor que la de otros.', en: 'Our quality is better than others.', fr: 'Notre qualité est meilleure que les autres.',
    options: [
      { zh: '可以看看样品吗？', py: 'Kěyǐ kànkan yàngpǐn ma?', es: '¿Puedo ver una muestra?', en: 'Can I see a sample?', fr: 'Je peux voir un échantillon ?', pts: 3, fb: '“Ver para creer”: pide pruebas, no promesas.' },
      { zh: '真的吗？那我买一千件！', py: 'Zhēn de ma? Nà wǒ mǎi yìqiān jiàn!', es: '¿En serio? ¡Entonces compro 1000!', en: 'Really? Then I\'ll buy 1,000!', fr: 'Vraiment ? Alors j\'en achète 1 000 !', pts: 0, fb: 'Todo vendedor dice que su calidad es la mejor. Compruébalo primero.' },
      { zh: '质量怎么样？', py: 'Zhìliàng zěnmeyàng?', es: '¿Qué tal la calidad?', en: 'How\'s the quality?', fr: 'La qualité est comment ?', pts: 1, fb: 'Te lo acaba de decir… pide verla.' }
    ]}
],

/* ------------------------------------------------------------------ */
/*  PIZARRA: práctica de escritura                                     */
/*  Lección: { id, title, words:[ PALABRA... ] }                       */
/*  PALABRA: { zh, py, es, en, fr, chars:[ { c, py, n, o } ] }         */
/*     c = carácter, py = pinyin, n = nº de trazos, o = orden de trazos */
/* ------------------------------------------------------------------ */
writing: [
{
  id: 'leccion1', title: 'Lección 1 · Negociar en Cantón',
  words: [
    { zh: '一', py: 'yī', es: 'uno', en: 'one', fr: 'un', chars: [
      { c: '一', py: 'yī', n: 1, o: 'Un solo trazo horizontal (横), de izquierda a derecha, subiendo apenas al final.' } ] },
    { zh: '二', py: 'èr', es: 'dos', en: 'two', fr: 'deux', chars: [
      { c: '二', py: 'èr', n: 2, o: 'Dos horizontales de arriba abajo: el de arriba corto, el de abajo más largo.' } ] },
    { zh: '三', py: 'sān', es: 'tres', en: 'three', fr: 'trois', chars: [
      { c: '三', py: 'sān', n: 3, o: 'Tres horizontales de arriba abajo. El del medio es el más corto y el de abajo el más largo.' } ] },
    { zh: '我', py: 'wǒ', es: 'yo', en: 'I / me', fr: 'je / moi', chars: [
      { c: '我', py: 'wǒ', n: 7, o: '1) Diagonal corta arriba (撇), de derecha a izquierda. 2) Horizontal. 3) Vertical con gancho. 4) Trazo ascendente (提). 5) Diagonal larga con gancho hacia abajo a la derecha (斜钩). 6) Diagonal corta (撇) cruzándola. 7) Punto arriba a la derecha.' } ] },
    { zh: '要', py: 'yào', es: 'querer / necesitar', en: 'to want', fr: 'vouloir', chars: [
      { c: '要', py: 'yào', n: 9, o: 'Arriba 覀 (6 trazos): horizontal, vertical, horizontal-doblada (横折), dos verticales y horizontal de cierre. Abajo 女 (3): trazo en “く” (撇点), diagonal larga (撇) y horizontal larga.' } ] },
    { zh: '这个', py: 'zhège', es: 'este / esto', en: 'this (one)', fr: 'ce / ceci', chars: [
      { c: '这', py: 'zhè', n: 7, o: 'Primero 文 (4): punto, horizontal, diagonal izquierda (撇) y diagonal derecha (捺). Al final el radical 辶 (3): punto, trazo en zigzag (横折折撇) y la base larga ondulada (捺). ¡辶 siempre va al final!' },
      { c: '个', py: 'gè', n: 3, o: 'Diagonal izquierda (撇), diagonal derecha (捺) formando un techo, y por último la vertical en el centro.' } ] },
    { zh: '多少钱', py: 'duōshao qián', es: '¿cuánto cuesta?', en: 'how much (money)?', fr: 'combien ça coûte ?', chars: [
      { c: '多', py: 'duō', n: 6, o: 'Dos 夕 iguales, uno encima del otro. Cada uno: diagonal (撇), horizontal-diagonal (横撇) y punto.' },
      { c: '少', py: 'shǎo', n: 4, o: 'Vertical central, punto a la izquierda, punto a la derecha y, al final, la diagonal larga de abajo (撇).' },
      { c: '钱', py: 'qián', n: 10, o: 'Izquierda 钅 “metal” (5): diagonal, tres horizontales cortas y vertical con subida (竖提). Derecha 戋 (5): dos horizontales, diagonal larga con gancho (斜钩), diagonal (撇) y punto.' } ] },
    { zh: '太贵了', py: 'tài guì le', es: 'demasiado caro', en: 'too expensive', fr: 'trop cher', chars: [
      { c: '太', py: 'tài', n: 4, o: 'Como 大: horizontal, diagonal izquierda (撇), diagonal derecha (捺); y al final el punto abajo, en el centro.' },
      { c: '贵', py: 'guì', n: 9, o: 'Arriba: vertical, horizontal-doblada (横折), horizontal y vertical que la atraviesa. Luego una horizontal larga. Abajo 贝 (4): vertical, horizontal-doblada, diagonal (撇) y punto.' },
      { c: '了', py: 'le', n: 2, o: 'Horizontal que gira en diagonal (横撇, como una “フ”) y luego vertical con gancho a la izquierda (竖钩).' } ] },
    { zh: '便宜', py: 'piányi', es: 'barato', en: 'cheap', fr: 'bon marché', chars: [
      { c: '便', py: 'pián', n: 9, o: 'Radical 亻 “persona” (2): diagonal y vertical. Luego 更 (7): horizontal, vertical, horizontal-doblada, dos horizontales, diagonal larga (撇) y diagonal derecha final (捺).' },
      { c: '宜', py: 'yi', n: 8, o: 'Techo 宀 (3): punto, punto izquierdo y horizontal con gancho. Debajo 且 (5): vertical, horizontal-doblada, dos horizontales dentro y la horizontal larga de la base al final.' } ] },
    { zh: '你好', py: 'nǐ hǎo', es: 'hola', en: 'hello', fr: 'bonjour', chars: [
      { c: '你', py: 'nǐ', n: 7, o: 'Radical 亻 (2): diagonal y vertical. Luego 尔 (5): diagonal, horizontal con gancho, vertical con gancho, trazo a la izquierda y punto a la derecha.' },
      { c: '好', py: 'hǎo', n: 6, o: 'Izquierda 女 (3): trazo en “く” (撇点), diagonal y horizontal ascendente. Derecha 子 (3): horizontal con gancho (横撇), vertical con gancho y horizontal larga.' } ] }
  ]
}
]
};
