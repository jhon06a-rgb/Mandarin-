/* =====================================================================
   DIÁLOGOS RAMIFICADOS (pestaña 🎭 Rol de cada escenario)
   ---------------------------------------------------------------------
   CONTENT.dialogos['id-del-escenario'] = { inicio: 'p1', pasos: { ... } }

   PASO (lo que dice el vendedor):
     { zh, pinyin, es, en?, fr?, audio?,
       opciones: [ OPCIÓN... ] }          // tus respuestas posibles
   PASO FINAL (sin opciones):
     { zh, pinyin, es, ..., fin: 'good' | 'ok' | 'bad', res: 'resumen en español' }
   OPCIÓN:
     { zh, pinyin, es, en?, fr?, audio?, siguiente: 'idDelPaso',
       q?: 'best' | 'ok' | 'bad',   // calidad de la respuesta (puntos)
       fb?: 'explicación' }

   "audio" (opcional) = URL de una grabación (mp3/m4a). Si existe, se usa
   en lugar de la voz del navegador.
   ===================================================================== */
CONTENT.dialogos = {

/* ---------- 1. Preguntar el precio ---------- */
'saludar-precio': { inicio: 'p1', pasos: {
  p1: { zh: '你好！随便看看。', pinyin: 'Nǐ hǎo! Suíbiàn kànkan.', es: '¡Hola! Mire con libertad.', en: 'Hi! Feel free to look around.', fr: 'Bonjour ! Regardez librement.',
    opciones: [
      { zh: '老板，你好！我想看看。', pinyin: 'Lǎobǎn, nǐ hǎo! Wǒ xiǎng kànkan.', es: '¡Hola, jefe! Quiero echar un vistazo.', en: 'Hello, boss! I\'d like to look.', fr: 'Bonjour, patron ! Je voudrais regarder.', q: 'best', fb: 'Saludas con 老板 y muestras interés.', siguiente: 'p2' },
      { zh: '这个多少钱？', pinyin: 'Zhège duōshao qián?', es: '¿Cuánto cuesta esto?', en: 'How much is this?', fr: 'Combien coûte ceci ?', q: 'ok', fb: 'Directo. Un saludo antes crea mejor ambiente.', siguiente: 'p3' },
      { zh: '谢谢，再见！', pinyin: 'Xièxie, zàijiàn!', es: '¡Gracias, adiós!', en: 'Thanks, bye!', fr: 'Merci, au revoir !', q: 'bad', fb: '¡Acabas de llegar!', siguiente: 'finAdios' }
    ] },
  p2: { zh: '好的。你要什么？', pinyin: 'Hǎo de. Nǐ yào shénme?', es: 'Bien. ¿Qué busca?', en: 'OK. What are you looking for?', fr: 'D\'accord. Que cherchez-vous ?',
    opciones: [
      { zh: '这个多少钱？', pinyin: 'Zhège duōshao qián?', es: '¿Cuánto cuesta esto?', en: 'How much is this?', fr: 'Combien coûte ceci ?', q: 'best', fb: 'La pregunta clave del mercado.', siguiente: 'p3' },
      { zh: '我听不懂。', pinyin: 'Wǒ tīng bu dǒng.', es: 'No entiendo.', en: 'I don\'t understand.', fr: 'Je ne comprends pas.', q: 'ok', fb: 'Honesto: el vendedor repetirá más despacio.', siguiente: 'p2b' }
    ] },
  p2b: { zh: '你要什么？我说慢一点。', pinyin: 'Nǐ yào shénme? Wǒ shuō màn yìdiǎn.', es: '¿Qué quiere? Hablo más despacio.', en: 'What do you want? I\'ll speak slower.', fr: 'Que voulez-vous ? Je parle plus lentement.',
    opciones: [
      { zh: '这个多少钱？', pinyin: 'Zhège duōshao qián?', es: '¿Cuánto cuesta esto?', en: 'How much is this?', fr: 'Combien coûte ceci ?', q: 'best', siguiente: 'p3' },
      { zh: '谢谢，再见！', pinyin: 'Xièxie, zàijiàn!', es: '¡Gracias, adiós!', en: 'Thanks, bye!', fr: 'Merci, au revoir !', q: 'bad', fb: 'Te rindes demasiado pronto.', siguiente: 'finAdios' }
    ] },
  p3: { zh: '这个一百二十块一件。', pinyin: 'Zhège yìbǎi èrshí kuài yí jiàn.', es: 'Esto cuesta 120 yuanes la pieza.', en: 'This is 120 yuan per piece.', fr: 'C\'est 120 yuans la pièce.',
    opciones: [
      { zh: '太贵了！我是做批发的。', pinyin: 'Tài guì le! Wǒ shì zuò pīfā de.', es: '¡Muy caro! Compro al por mayor.', en: 'Too expensive! I buy wholesale.', fr: 'Trop cher ! J\'achète en gros.', q: 'best', fb: 'Dices que eres mayorista: el precio va a bajar.', siguiente: 'p4' },
      { zh: '请写一下。', pinyin: 'Qǐng xiě yíxià.', es: 'Por favor, escríbalo.', en: 'Please write it down.', fr: 'Écrivez-le, s\'il vous plaît.', q: 'ok', fb: 'Útil si dudas del número.', siguiente: 'p3b' },
      { zh: '好的，我要一件。', pinyin: 'Hǎo de, wǒ yào yí jiàn.', es: 'Vale, quiero una.', en: 'OK, I\'ll take one.', fr: 'D\'accord, j\'en prends une.', q: 'bad', fb: 'Aceptas el precio de turista.', siguiente: 'finTurista' }
    ] },
  p3b: { zh: '你看，一百二十。', pinyin: 'Nǐ kàn, yìbǎi èrshí.', es: 'Mire: 120.', en: 'Look: 120.', fr: 'Regardez : 120.',
    opciones: [
      { zh: '太贵了！我是做批发的。', pinyin: 'Tài guì le! Wǒ shì zuò pīfā de.', es: '¡Muy caro! Compro al por mayor.', en: 'Too expensive! I buy wholesale.', fr: 'Trop cher ! J\'achète en gros.', q: 'best', siguiente: 'p4' },
      { zh: '好的，我要一件。', pinyin: 'Hǎo de, wǒ yào yí jiàn.', es: 'Vale, quiero una.', en: 'OK, I\'ll take one.', fr: 'D\'accord, j\'en prends une.', q: 'bad', siguiente: 'finTurista' }
    ] },
  p4: { zh: '批发的话，八十五块。你要多少件？', pinyin: 'Pīfā dehuà, bāshíwǔ kuài. Nǐ yào duōshao jiàn?', es: 'Al por mayor, 85. ¿Cuántas piezas quiere?', en: 'Wholesale, 85. How many pieces?', fr: 'En gros, 85. Combien de pièces ?',
    opciones: [
      { zh: '可以便宜一点吗？', pinyin: 'Kěyǐ piányi yìdiǎn ma?', es: '¿Puede ser un poco más barato?', en: 'Can it be a bit cheaper?', fr: 'Un peu moins cher ?', q: 'best', fb: 'Siempre se puede pedir un poco más.', siguiente: 'p5' },
      { zh: '我要两百件。', pinyin: 'Wǒ yào liǎngbǎi jiàn.', es: 'Quiero 200 piezas.', en: 'I want 200 pieces.', fr: 'J\'en veux 200.', q: 'ok', fb: 'Dar la cantidad ayuda a bajar el precio.', siguiente: 'p5b' },
      { zh: '谢谢，再见！', pinyin: 'Xièxie, zàijiàn!', es: '¡Gracias, adiós!', en: 'Thanks, bye!', fr: 'Merci, au revoir !', q: 'ok', fb: 'Irse es presión… ¡a ver si te llama!', siguiente: 'p5c' }
    ] },
  p5: { zh: '已经很便宜了。', pinyin: 'Yǐjīng hěn piányi le.', es: 'Ya está muy barato.', en: 'It\'s already very cheap.', fr: 'C\'est déjà très bon marché.',
    opciones: [
      { zh: '可以加你的微信吗？我回头再来。', pinyin: 'Kěyǐ jiā nǐ de Wēixìn ma? Wǒ huítóu zài lái.', es: '¿Te agrego en WeChat? Vuelvo luego.', en: 'Can I add you on WeChat? I\'ll come back.', fr: 'Je t\'ajoute sur WeChat ? Je reviens plus tard.', q: 'best', fb: 'Guardas el contacto y comparas con calma.', siguiente: 'finBien' },
      { zh: '太贵了！', pinyin: 'Tài guì le!', es: '¡Muy caro!', en: 'Too expensive!', fr: 'Trop cher !', q: 'ok', siguiente: 'p5c' }
    ] },
  p5b: { zh: '两百件的话，八十块。', pinyin: 'Liǎngbǎi jiàn dehuà, bāshí kuài.', es: 'Con 200 piezas, 80 yuanes.', en: 'For 200 pieces, 80 yuan.', fr: 'Pour 200 pièces, 80 yuans.',
    opciones: [
      { zh: '可以加你的微信吗？我回头再来。', pinyin: 'Kěyǐ jiā nǐ de Wēixìn ma? Wǒ huítóu zài lái.', es: '¿Te agrego en WeChat? Vuelvo luego.', en: 'Can I add you on WeChat? I\'ll come back.', fr: 'Je t\'ajoute sur WeChat ? Je reviens.', q: 'best', fb: 'Primero compara otros puestos.', siguiente: 'finBien' },
      { zh: '好，成交！', pinyin: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'ok', siguiente: 'finTrato' }
    ] },
  p5c: { zh: '等一下！八十块，怎么样？', pinyin: 'Děng yíxià! Bāshí kuài, zěnmeyàng?', es: '¡Espere! ¿Qué tal 80?', en: 'Wait! How about 80?', fr: 'Attendez ! 80, ça vous va ?',
    opciones: [
      { zh: '可以加你的微信吗？我回头再来。', pinyin: 'Kěyǐ jiā nǐ de Wēixìn ma? Wǒ huítóu zài lái.', es: '¿Te agrego en WeChat? Vuelvo luego.', en: 'Can I add you on WeChat?', fr: 'Je t\'ajoute sur WeChat ?', q: 'best', siguiente: 'finBien' },
      { zh: '好，成交！', pinyin: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'ok', siguiente: 'finTrato' }
    ] },
  finBien: { zh: '可以，你扫我吧。', pinyin: 'Kěyǐ, nǐ sǎo wǒ ba.', es: 'Claro, escanea mi código.', en: 'Sure, scan my code.', fr: 'Bien sûr, scanne mon code.', fin: 'good', res: 'Conseguiste el precio mayorista y el contacto del proveedor. ¡Perfecto para comparar!' },
  finTrato: { zh: '好嘞！我给你打包。', pinyin: 'Hǎo lei! Wǒ gěi nǐ dǎbāo.', es: '¡Listo! Se lo empaco.', en: 'Great! I\'ll pack it for you.', fr: 'Parfait ! Je vous l\'emballe.', fin: 'ok', res: 'Compraste a 80 (bajaste de 120). Bien, aunque podías comparar otros puestos.' },
  finTurista: { zh: '好的，一百二十。谢谢！', pinyin: 'Hǎo de, yìbǎi èrshí. Xièxie!', es: 'Bien, 120. ¡Gracias!', en: 'OK, 120. Thanks!', fr: 'D\'accord, 120. Merci !', fin: 'bad', res: 'Pagaste precio de turista. Di que eres mayorista: 我是做批发的.' },
  finAdios: { zh: '好，再见。', pinyin: 'Hǎo, zàijiàn.', es: 'Bueno, adiós.', en: 'OK, bye.', fr: 'D\'accord, au revoir.', fin: 'bad', res: 'Te fuiste sin información. Prueba otra vez y pregunta el precio.' }
} },

/* ---------- 2. Regatear por volumen ---------- */
'cantidad-moq': { inicio: 'p1', pasos: {
  p1: { zh: '这款很好卖，九十块一件。', pinyin: 'Zhè kuǎn hěn hǎo mài, jiǔshí kuài yí jiàn.', es: 'Este modelo se vende muy bien, 90 la pieza.', en: 'This style sells well, 90 a piece.', fr: 'Ce modèle se vend bien, 90 la pièce.',
    opciones: [
      { zh: '起订量是多少？', pinyin: 'Qǐdìngliàng shì duōshao?', es: '¿Cuál es el pedido mínimo?', en: 'What\'s the MOQ?', fr: 'Quelle est la quantité minimale ?', q: 'best', fb: 'Antes de negociar, conoce el mínimo.', siguiente: 'p2' },
      { zh: '量大有优惠吗？', pinyin: 'Liàng dà yǒu yōuhuì ma?', es: '¿Hay descuento por volumen?', en: 'Any volume discount?', fr: 'Une remise sur la quantité ?', q: 'ok', siguiente: 'p3' },
      { zh: '好，成交！', pinyin: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'bad', fb: '¡Demasiado rápido!', siguiente: 'finRapido' }
    ] },
  p2: { zh: '起订量是三百件。', pinyin: 'Qǐdìngliàng shì sānbǎi jiàn.', es: 'El mínimo es de 300 piezas.', en: 'The MOQ is 300 pieces.', fr: 'Le minimum est de 300 pièces.',
    opciones: [
      { zh: '可以混色吗？', pinyin: 'Kěyǐ hùn sè ma?', es: '¿Puedo mezclar colores?', en: 'Can I mix colors?', fr: 'Je peux mélanger les couleurs ?', q: 'best', fb: 'Varios colores con el mismo mínimo: menos riesgo.', siguiente: 'p2b' },
      { zh: '三百太多了，第一次可以一百件吗？', pinyin: 'Sānbǎi tài duō le, dì yī cì kěyǐ yìbǎi jiàn ma?', es: '300 es mucho, ¿la primera vez 100?', en: '300 is a lot. 100 for a first order?', fr: '300, c\'est beaucoup. 100 pour une première fois ?', q: 'best', fb: 'Negociar el mínimo es normal.', siguiente: 'p2c' },
      { zh: '好的，我要三百件。', pinyin: 'Hǎo de, wǒ yào sānbǎi jiàn.', es: 'Vale, quiero 300.', en: 'OK, I want 300.', fr: 'D\'accord, j\'en veux 300.', q: 'ok', siguiente: 'p3' }
    ] },
  p2b: { zh: '可以，一个颜色最少一百件。', pinyin: 'Kěyǐ, yí ge yánsè zuì shǎo yìbǎi jiàn.', es: 'Sí, mínimo 100 por color.', en: 'Yes, at least 100 per color.', fr: 'Oui, au moins 100 par couleur.',
    opciones: [
      { zh: '如果我要一千件，多少钱一件？', pinyin: 'Rúguǒ wǒ yào yìqiān jiàn, duōshao qián yí jiàn?', es: 'Si quiero 1000, ¿cuánto cada una?', en: 'If I take 1,000, how much each?', fr: 'Si j\'en prends 1 000, combien la pièce ?', q: 'best', fb: 'Usas el volumen como palanca.', siguiente: 'p4' },
      { zh: '量大有优惠吗？', pinyin: 'Liàng dà yǒu yōuhuì ma?', es: '¿Hay descuento por volumen?', en: 'Any volume discount?', fr: 'Une remise sur la quantité ?', q: 'ok', siguiente: 'p3' }
    ] },
  p2c: { zh: '一百件的话，要九十五块。', pinyin: 'Yìbǎi jiàn dehuà, yào jiǔshíwǔ kuài.', es: 'Con 100 piezas, son 95 yuanes.', en: 'For 100 pieces, it\'s 95.', fr: 'Pour 100 pièces, c\'est 95.',
    opciones: [
      { zh: '那我要三百件，可以混色吗？', pinyin: 'Nà wǒ yào sānbǎi jiàn, kěyǐ hùn sè ma?', es: 'Entonces 300, ¿puedo mezclar colores?', en: 'Then 300 — can I mix colors?', fr: 'Alors 300, je peux mélanger les couleurs ?', q: 'best', siguiente: 'p2b' },
      { zh: '好吧，一百件。', pinyin: 'Hǎo ba, yìbǎi jiàn.', es: 'Bueno, 100 piezas.', en: 'OK, 100 pieces.', fr: 'Bon, 100 pièces.', q: 'ok', fb: 'Menos riesgo, pero más caro por pieza.', siguiente: 'finPoco' }
    ] },
  p3: { zh: '量大可以便宜一点，八十五。', pinyin: 'Liàng dà kěyǐ piányi yìdiǎn, bāshíwǔ.', es: 'Con volumen puede ser más barato: 85.', en: 'With volume it can be cheaper: 85.', fr: 'En volume, c\'est moins cher : 85.',
    opciones: [
      { zh: '如果我要一千件，多少钱一件？', pinyin: 'Rúguǒ wǒ yào yìqiān jiàn, duōshao qián yí jiàn?', es: 'Si quiero 1000, ¿cuánto cada una?', en: 'If I take 1,000, how much each?', fr: 'Si j\'en prends 1 000, combien ?', q: 'best', siguiente: 'p4' },
      { zh: '好，成交！', pinyin: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'ok', siguiente: 'finOk' }
    ] },
  p4: { zh: '一千件的话，八十块。', pinyin: 'Yìqiān jiàn dehuà, bāshí kuài.', es: 'Con 1000 piezas, 80 yuanes.', en: 'For 1,000 pieces, 80.', fr: 'Pour 1 000 pièces, 80.',
    opciones: [
      { zh: '别家更便宜。七十块可以吗？', pinyin: 'Bié jiā gèng piányi. Qīshí kuài kěyǐ ma?', es: 'En otro sitio es más barato. ¿70?', en: 'Others are cheaper. Is 70 OK?', fr: 'Ailleurs c\'est moins cher. 70 ?', q: 'best', fb: 'Comparación + cifra concreta.', siguiente: 'p5' },
      { zh: '能不能再便宜一点？', pinyin: 'Néng bu néng zài piányi yìdiǎn?', es: '¿Puede bajar un poco más?', en: 'Can you go lower?', fr: 'Vous pouvez baisser ?', q: 'ok', fb: 'Sin cifra, él decide cuánto baja.', siguiente: 'p5b' },
      { zh: '五十块！', pinyin: 'Wǔshí kuài!', es: '¡50 yuanes!', en: '50 yuan!', fr: '50 yuans !', q: 'bad', fb: 'Demasiado agresivo: ofendes al vendedor.', siguiente: 'finPerdido' }
    ] },
  p5: { zh: '七十太低了，七十五吧。', pinyin: 'Qīshí tài dī le, qīshíwǔ ba.', es: '70 es muy poco, digamos 75.', en: '70 is too low, say 75.', fr: '70, c\'est trop bas, disons 75.',
    opciones: [
      { zh: '我们可以长期合作。七十二，好吗？', pinyin: 'Wǒmen kěyǐ chángqī hézuò. Qīshí\'èr, hǎo ma?', es: 'Podemos trabajar a largo plazo. ¿72?', en: 'We can work long-term. 72?', fr: 'On peut travailler sur le long terme. 72 ?', q: 'best', fb: 'Ofreces futuro y te acercas al medio.', siguiente: 'finBien' },
      { zh: '好，成交！', pinyin: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'ok', siguiente: 'finOk' }
    ] },
  p5b: { zh: '七十八，最低了。', pinyin: 'Qīshíbā, zuì dī le.', es: '78, es lo mínimo.', en: '78, that\'s the lowest.', fr: '78, c\'est le minimum.',
    opciones: [
      { zh: '我们可以长期合作。七十五，好吗？', pinyin: 'Wǒmen kěyǐ chángqī hézuò. Qīshíwǔ, hǎo ma?', es: 'Podemos trabajar a largo plazo. ¿75?', en: 'We can work long-term. 75?', fr: 'On peut travailler sur le long terme. 75 ?', q: 'best', siguiente: 'finOk' },
      { zh: '好，成交！', pinyin: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'ok', siguiente: 'finOk' }
    ] },
  finBien: { zh: '好吧，七十二。成交！', pinyin: 'Hǎo ba, qīshí\'èr. Chéngjiāo!', es: 'Está bien, 72. ¡Trato hecho!', en: 'Alright, 72. Deal!', fr: 'Bon, 72. Marché conclu !', fin: 'good', res: '¡Bajaste de 90 a 72 yuanes: un 20 % menos! 🎉' },
  finOk: { zh: '好的，合作愉快！', pinyin: 'Hǎo de, hézuò yúkuài!', es: '¡Bien, un placer hacer negocios!', en: 'Great, pleasure doing business!', fr: 'Parfait, au plaisir !', fin: 'ok', res: 'Buen precio, aunque quedaba algo de margen para negociar.' },
  finPoco: { zh: '好的，一百件，九十五块。', pinyin: 'Hǎo de, yìbǎi jiàn, jiǔshíwǔ kuài.', es: 'Bien, 100 piezas a 95.', en: 'OK, 100 pieces at 95.', fr: 'D\'accord, 100 pièces à 95.', fin: 'ok', res: 'Pedido pequeño y seguro, pero pagas más por pieza.' },
  finRapido: { zh: '好！九十块，要多少？', pinyin: 'Hǎo! Jiǔshí kuài, yào duōshao?', es: '¡Bien! 90, ¿cuántas quiere?', en: 'Great! 90, how many?', fr: 'Bien ! 90, combien ?', fin: 'bad', res: 'Aceptaste el primer precio sin saber el mínimo.' },
  finPerdido: { zh: '五十？不可能。你去别家吧。', pinyin: 'Wǔshí? Bù kěnéng. Nǐ qù bié jiā ba.', es: '¿50? Imposible. Vaya a otra tienda.', en: '50? Impossible. Go elsewhere.', fr: '50 ? Impossible. Allez ailleurs.', fin: 'bad', res: 'Una oferta irreal rompe la negociación. Baja de forma razonable (10–20 %).' }
} },

/* ---------- 3. Tallas, colores y calidad ---------- */
'tallas-calidad': { inicio: 'p1', pasos: {
  p1: { zh: '这款卫衣是新款。', pinyin: 'Zhè kuǎn wèiyī shì xīnkuǎn.', es: 'Esta sudadera es un modelo nuevo.', en: 'This hoodie is a new style.', fr: 'Ce sweat est un nouveau modèle.',
    opciones: [
      { zh: '有什么颜色？', pinyin: 'Yǒu shénme yánsè?', es: '¿Qué colores hay?', en: 'What colors are there?', fr: 'Quelles couleurs ?', q: 'best', siguiente: 'p2' },
      { zh: '这个多少钱？', pinyin: 'Zhège duōshao qián?', es: '¿Cuánto cuesta?', en: 'How much?', fr: 'Combien ?', q: 'ok', siguiente: 'p1b' },
      { zh: '好，成交！', pinyin: 'Hǎo, chéngjiāo!', es: '¡Trato hecho!', en: 'Deal!', fr: 'Marché conclu !', q: 'bad', fb: 'Sin ver colores, tallas ni calidad…', siguiente: 'finCiego' }
    ] },
  p1b: { zh: '六十块一件。有黑色、白色和灰色。', pinyin: 'Liùshí kuài yí jiàn. Yǒu hēisè, báisè hé huīsè.', es: '60 la pieza. Hay negro, blanco y gris.', en: '60 each. Black, white and grey.', fr: '60 la pièce. Noir, blanc et gris.',
    opciones: [
      { zh: '有哪些尺码？', pinyin: 'Yǒu nǎxiē chǐmǎ?', es: '¿Qué tallas hay?', en: 'What sizes?', fr: 'Quelles tailles ?', q: 'best', siguiente: 'p3' },
      { zh: '有红色的吗？', pinyin: 'Yǒu hóngsè de ma?', es: '¿Hay en rojo?', en: 'Do you have red?', fr: 'Vous avez du rouge ?', q: 'ok', siguiente: 'p2b' }
    ] },
  p2: { zh: '有黑色、白色和灰色。', pinyin: 'Yǒu hēisè, báisè hé huīsè.', es: 'Hay negro, blanco y gris.', en: 'Black, white and grey.', fr: 'Noir, blanc et gris.',
    opciones: [
      { zh: '有哪些尺码？', pinyin: 'Yǒu nǎxiē chǐmǎ?', es: '¿Qué tallas hay?', en: 'What sizes?', fr: 'Quelles tailles ?', q: 'best', siguiente: 'p3' },
      { zh: '有红色的吗？', pinyin: 'Yǒu hóngsè de ma?', es: '¿Hay en rojo?', en: 'Do you have red?', fr: 'Vous avez du rouge ?', q: 'ok', fb: 'Válido si tu mercado pide rojo.', siguiente: 'p2b' }
    ] },
  p2b: { zh: '红色没有现货，要等十天。', pinyin: 'Hóngsè méiyǒu xiànhuò, yào děng shí tiān.', es: 'Rojo no hay en stock, hay que esperar 10 días.', en: 'Red isn\'t in stock, 10 days wait.', fr: 'Pas de rouge en stock, 10 jours d\'attente.',
    opciones: [
      { zh: '那黑色和白色吧。有哪些尺码？', pinyin: 'Nà hēisè hé báisè ba. Yǒu nǎxiē chǐmǎ?', es: 'Entonces negro y blanco. ¿Qué tallas hay?', en: 'Then black and white. What sizes?', fr: 'Alors noir et blanc. Quelles tailles ?', q: 'best', siguiente: 'p3' }
    ] },
  p3: { zh: '从小码到加大码都有。', pinyin: 'Cóng xiǎo mǎ dào jiā dà mǎ dōu yǒu.', es: 'Hay desde la S hasta la XL.', en: 'From S to XL.', fr: 'Du S au XL.',
    opciones: [
      { zh: '这是什么面料？', pinyin: 'Zhè shì shénme miànliào?', es: '¿Qué tela es?', en: 'What fabric is it?', fr: 'C\'est quel tissu ?', q: 'best', siguiente: 'p4' },
      { zh: '有大码吗？', pinyin: 'Yǒu dà mǎ ma?', es: '¿Hay talla grande?', en: 'Any large sizes?', fr: 'Des grandes tailles ?', q: 'bad', fb: 'Ya dijo que hay hasta 加大码 (XL).', siguiente: 'p3b' }
    ] },
  p3b: { zh: '有，加大码也有。', pinyin: 'Yǒu, jiā dà mǎ yě yǒu.', es: 'Sí, también hay XL.', en: 'Yes, XL too.', fr: 'Oui, il y a aussi du XL.',
    opciones: [
      { zh: '这是什么面料？', pinyin: 'Zhè shì shénme miànliào?', es: '¿Qué tela es?', en: 'What fabric is it?', fr: 'C\'est quel tissu ?', q: 'best', siguiente: 'p4' }
    ] },
  p4: { zh: '是纯棉的，质量很好。', pinyin: 'Shì chún mián de, zhìliàng hěn hǎo.', es: 'Es 100 % algodón, muy buena calidad.', en: '100% cotton, very good quality.', fr: '100 % coton, très bonne qualité.',
    opciones: [
      { zh: '可以看看样品吗？', pinyin: 'Kěyǐ kànkan yàngpǐn ma?', es: '¿Puedo ver una muestra?', en: 'Can I see a sample?', fr: 'Je peux voir un échantillon ?', q: 'best', fb: 'Compruébalo con una muestra.', siguiente: 'p5' },
      { zh: '好，我要五百件。', pinyin: 'Hǎo, wǒ yào wǔbǎi jiàn.', es: 'Bien, quiero 500.', en: 'OK, I want 500.', fr: 'D\'accord, j\'en veux 500.', q: 'bad', fb: 'Sin muestra es muy arriesgado.', siguiente: 'finRiesgo' }
    ] },
  p5: { zh: '可以，样品五十块一件。', pinyin: 'Kěyǐ, yàngpǐn wǔshí kuài yí jiàn.', es: 'Sí, la muestra cuesta 50 cada una.', en: 'Sure, samples are 50 each.', fr: 'Oui, 50 l\'échantillon.',
    opciones: [
      { zh: '有现货吗？', pinyin: 'Yǒu xiànhuò ma?', es: '¿Tiene en stock?', en: 'Is it in stock?', fr: 'C\'est en stock ?', q: 'best', siguiente: 'p6' },
      { zh: '样品可以免费吗？', pinyin: 'Yàngpǐn kěyǐ miǎnfèi ma?', es: '¿La muestra puede ser gratis?', en: 'Can the sample be free?', fr: 'L\'échantillon peut être gratuit ?', q: 'ok', siguiente: 'p5b' }
    ] },
  p5b: { zh: '下大货的话，样品费可以退。', pinyin: 'Xià dàhuò dehuà, yàngpǐnfèi kěyǐ tuì.', es: 'Si hace el pedido grande, le devuelvo la muestra.', en: 'With a bulk order, the sample fee is refunded.', fr: 'Avec une grosse commande, l\'échantillon est remboursé.',
    opciones: [
      { zh: '有现货吗？', pinyin: 'Yǒu xiànhuò ma?', es: '¿Tiene en stock?', en: 'Is it in stock?', fr: 'C\'est en stock ?', q: 'best', siguiente: 'p6' }
    ] },
  p6: { zh: '有现货，今天就可以发货。', pinyin: 'Yǒu xiànhuò, jīntiān jiù kěyǐ fāhuò.', es: 'Hay stock, se envía hoy mismo.', en: 'In stock, ships today.', fr: 'En stock, expédié aujourd\'hui.',
    opciones: [
      { zh: '好的，我先要两件样品。', pinyin: 'Hǎo de, wǒ xiān yào liǎng jiàn yàngpǐn.', es: 'Bien, primero quiero dos muestras.', en: 'OK, two samples first.', fr: 'D\'accord, deux échantillons d\'abord.', q: 'best', fb: 'Compra inteligente.', siguiente: 'finBien' },
      { zh: '我要五百件。', pinyin: 'Wǒ yào wǔbǎi jiàn.', es: 'Quiero 500.', en: 'I want 500.', fr: 'J\'en veux 500.', q: 'ok', siguiente: 'finGrande' }
    ] },
  finBien: { zh: '没问题，黑色和白色各一件。', pinyin: 'Méi wèntí, hēisè hé báisè gè yí jiàn.', es: 'Sin problema, una negra y una blanca.', en: 'No problem, one black, one white.', fr: 'Pas de problème, une noire et une blanche.', fin: 'good', res: '¡Muestras pedidas! Revisas la calidad antes del pedido grande. 🎉' },
  finGrande: { zh: '好的！五百件，今天发货。', pinyin: 'Hǎo de! Wǔbǎi jiàn, jīntiān fāhuò.', es: '¡Bien! 500 piezas, salen hoy.', en: 'Great! 500, shipping today.', fr: 'Parfait ! 500, expédiées aujourd\'hui.', fin: 'ok', res: 'Rápido, pero mejor revisar una muestra antes.' },
  finRiesgo: { zh: '好的，我马上给你备货。', pinyin: 'Hǎo de, wǒ mǎshàng gěi nǐ bèihuò.', es: 'Bien, le preparo la mercancía ya.', en: 'OK, I\'ll prepare the goods now.', fr: 'D\'accord, je prépare la marchandise.', fin: 'bad', res: 'Compraste 500 sin ver muestra: arriesgado.' },
  finCiego: { zh: '好！要多少件？', pinyin: 'Hǎo! Yào duōshao jiàn?', es: '¡Bien! ¿Cuántas?', en: 'Great! How many?', fr: 'Bien ! Combien ?', fin: 'bad', res: 'Cerraste sin ver colores, tallas ni calidad.' }
} },

/* ---------- 4. Cantidades y números ---------- */
'cantidades-numeros': { inicio: 'p1', pasos: {
  p1: { zh: '这款袜子，一箱两百双。', pinyin: 'Zhè kuǎn wàzi, yì xiāng liǎngbǎi shuāng.', es: 'Estos calcetines: 200 pares por caja.', en: 'These socks: 200 pairs per box.', fr: 'Ces chaussettes : 200 paires par carton.',
    opciones: [
      { zh: '一箱多少钱？', pinyin: 'Yì xiāng duōshao qián?', es: '¿Cuánto cuesta una caja?', en: 'How much per box?', fr: 'Combien le carton ?', q: 'best', siguiente: 'p2' },
      { zh: '我要两双。', pinyin: 'Wǒ yào liǎng shuāng.', es: 'Quiero dos pares.', en: 'I want two pairs.', fr: 'J\'en veux deux paires.', q: 'bad', fb: 'En el mayorista se compra por cajas.', siguiente: 'p1b' }
    ] },
  p1b: { zh: '两双？我们只卖整箱。', pinyin: 'Liǎng shuāng? Wǒmen zhǐ mài zhěng xiāng.', es: '¿Dos pares? Solo vendemos cajas completas.', en: 'Two pairs? We only sell full boxes.', fr: 'Deux paires ? On ne vend que des cartons entiers.',
    opciones: [
      { zh: '一箱多少钱？', pinyin: 'Yì xiāng duōshao qián?', es: '¿Cuánto cuesta una caja?', en: 'How much per box?', fr: 'Combien le carton ?', q: 'best', siguiente: 'p2' }
    ] },
  p2: { zh: '一箱一千四百块。', pinyin: 'Yì xiāng yìqiān sìbǎi kuài.', es: 'Una caja, 1400 yuanes.', en: 'One box, 1,400 yuan.', fr: 'Un carton, 1 400 yuans.',
    opciones: [
      { zh: '那一双七块，对吗？', pinyin: 'Nà yì shuāng qī kuài, duì ma?', es: 'Entonces 7 por par, ¿verdad?', en: 'So 7 per pair, right?', fr: 'Donc 7 la paire, c\'est ça ?', q: 'best', fb: '1400 ÷ 200 = 7. ¡Bien calculado!', siguiente: 'p3' },
      { zh: '请再说一遍。', pinyin: 'Qǐng zài shuō yí biàn.', es: '¿Puede repetirlo?', en: 'Please say it again.', fr: 'Vous pouvez répéter ?', q: 'ok', siguiente: 'p2b' },
      { zh: '那一双十四块，对吗？', pinyin: 'Nà yì shuāng shísì kuài, duì ma?', es: 'Entonces 14 por par, ¿verdad?', en: 'So 14 per pair, right?', fr: 'Donc 14 la paire ?', q: 'bad', fb: '1400 ÷ 200 = 7, no 14.', siguiente: 'p2c' }
    ] },
  p2b: { zh: '一千四百块，一千四。', pinyin: 'Yìqiān sìbǎi kuài, yìqiān sì.', es: '1400 yuanes, “mil cuatro”.', en: '1,400 yuan — “one thousand four”.', fr: '1 400 yuans, « mille quatre ».',
    opciones: [
      { zh: '那一双七块，对吗？', pinyin: 'Nà yì shuāng qī kuài, duì ma?', es: 'Entonces 7 por par, ¿verdad?', en: 'So 7 per pair, right?', fr: 'Donc 7 la paire ?', q: 'best', fb: 'Ojo: 一千四 = 1400 (no 1004).', siguiente: 'p3' }
    ] },
  p2c: { zh: '不对，是七块。', pinyin: 'Bú duì, shì qī kuài.', es: 'No, son 7.', en: 'No, it\'s 7.', fr: 'Non, c\'est 7.',
    opciones: [
      { zh: '我要五箱，一共多少钱？', pinyin: 'Wǒ yào wǔ xiāng, yígòng duōshao qián?', es: 'Quiero 5 cajas, ¿cuánto en total?', en: 'I want 5 boxes, how much in total?', fr: 'Je veux 5 cartons, combien au total ?', q: 'best', siguiente: 'p4' }
    ] },
  p3: { zh: '对，七块一双。', pinyin: 'Duì, qī kuài yì shuāng.', es: 'Sí, 7 el par.', en: 'Yes, 7 a pair.', fr: 'Oui, 7 la paire.',
    opciones: [
      { zh: '我要五箱，一共多少钱？', pinyin: 'Wǒ yào wǔ xiāng, yígòng duōshao qián?', es: 'Quiero 5 cajas, ¿cuánto en total?', en: 'I want 5 boxes, total?', fr: '5 cartons, combien au total ?', q: 'best', siguiente: 'p4' },
      { zh: '我要一箱。', pinyin: 'Wǒ yào yì xiāng.', es: 'Quiero una caja.', en: 'I want one box.', fr: 'J\'en veux un carton.', q: 'ok', siguiente: 'finPoco' }
    ] },
  p4: { zh: '五箱，一共七千块。', pinyin: 'Wǔ xiāng, yígòng qīqiān kuài.', es: 'Cinco cajas, 7000 en total.', en: 'Five boxes, 7,000 total.', fr: 'Cinq cartons, 7 000 au total.',
    opciones: [
      { zh: '七千？六千五可以吗？', pinyin: 'Qīqiān? Liùqiān wǔ kěyǐ ma?', es: '¿7000? ¿Vale 6500?', en: '7,000? Is 6,500 OK?', fr: '7 000 ? 6 500, ça va ?', q: 'best', fb: '六千五 = 6500 (forma corta).', siguiente: 'p5' },
      { zh: '是七千还是一千七？', pinyin: 'Shì qīqiān háishi yìqiān qī?', es: '¿Es 7000 o 1700?', en: 'Is it 7,000 or 1,700?', fr: 'C\'est 7 000 ou 1 700 ?', q: 'ok', fb: 'Confirmar cifras grandes es buena idea.', siguiente: 'p4b' },
      { zh: '好的。', pinyin: 'Hǎo de.', es: 'Vale.', en: 'OK.', fr: 'D\'accord.', q: 'ok', siguiente: 'finOk' }
    ] },
  p4b: { zh: '七千。你看计算器：七千。', pinyin: 'Qīqiān. Nǐ kàn jìsuànqì: qīqiān.', es: '7000. Mire la calculadora: 7000.', en: '7,000. Look at the calculator.', fr: '7 000. Regardez la calculatrice.',
    opciones: [
      { zh: '七千？六千五可以吗？', pinyin: 'Qīqiān? Liùqiān wǔ kěyǐ ma?', es: '¿7000? ¿Vale 6500?', en: '7,000? Is 6,500 OK?', fr: '7 000 ? 6 500 ?', q: 'best', siguiente: 'p5' }
    ] },
  p5: { zh: '六千八，不能再少了。', pinyin: 'Liùqiān bā, bù néng zài shǎo le.', es: '6800, no puedo bajar más.', en: '6,800, can\'t go lower.', fr: '6 800, je ne peux pas baisser plus.',
    opciones: [
      { zh: '好，六千八，成交！', pinyin: 'Hǎo, liùqiān bā, chéngjiāo!', es: 'Bien, 6800, ¡trato hecho!', en: 'OK, 6,800, deal!', fr: 'D\'accord, 6 800, marché conclu !', q: 'best', siguiente: 'finBien' },
      { zh: '六千！', pinyin: 'Liùqiān!', es: '¡6000!', en: '6,000!', fr: '6 000 !', q: 'bad', fb: 'Ya cedió; insistir tanto puede romper el trato.', siguiente: 'p5b' }
    ] },
  p5b: { zh: '六千不行，六千八。', pinyin: 'Liùqiān bù xíng, liùqiān bā.', es: '6000 no, 6800.', en: 'Not 6,000. 6,800.', fr: 'Pas 6 000. 6 800.',
    opciones: [
      { zh: '好，六千八，成交！', pinyin: 'Hǎo, liùqiān bā, chéngjiāo!', es: 'Bien, 6800, ¡trato hecho!', en: 'OK, 6,800, deal!', fr: 'D\'accord, 6 800 !', q: 'best', siguiente: 'finBien' }
    ] },
  finBien: { zh: '好的，五箱袜子，明天发货。', pinyin: 'Hǎo de, wǔ xiāng wàzi, míngtiān fāhuò.', es: 'Bien, 5 cajas de calcetines, salen mañana.', en: 'OK, 5 boxes of socks, shipping tomorrow.', fr: 'D\'accord, 5 cartons, expédiés demain.', fin: 'good', res: 'Entendiste cifras grandes, calculaste el precio por par y bajaste 200 yuanes.' },
  finOk: { zh: '好的，七千块。谢谢！', pinyin: 'Hǎo de, qīqiān kuài. Xièxie!', es: 'Bien, 7000. ¡Gracias!', en: 'OK, 7,000. Thanks!', fr: 'D\'accord, 7 000. Merci !', fin: 'ok', res: 'Bien entendido, aunque podías regatear el total.' },
  finPoco: { zh: '好的，一箱一千四。', pinyin: 'Hǎo de, yì xiāng yìqiān sì.', es: 'Bien, una caja, 1400.', en: 'OK, one box, 1,400.', fr: 'D\'accord, un carton, 1 400.', fin: 'ok', res: 'Compra pequeña: con más cajas podías negociar mejor precio.' }
} },

/* ---------- 5. Envío y flete ---------- */
'envio-aduana': { inicio: 'p1', pasos: {
  p1: { zh: '货什么时候要？', pinyin: 'Huò shénme shíhou yào?', es: '¿Para cuándo necesita la mercancía?', en: 'When do you need the goods?', fr: 'Pour quand voulez-vous la marchandise ?',
    opciones: [
      { zh: '下个星期。什么时候可以发货？', pinyin: 'Xià ge xīngqī. Shénme shíhou kěyǐ fāhuò?', es: 'La próxima semana. ¿Cuándo pueden enviar?', en: 'Next week. When can you ship?', fr: 'La semaine prochaine. Quand pouvez-vous expédier ?', q: 'best', siguiente: 'p2' },
      { zh: '我不知道。', pinyin: 'Wǒ bù zhīdào.', es: 'No sé.', en: 'I don\'t know.', fr: 'Je ne sais pas.', q: 'bad', fb: 'Sin fecha no pueden organizar la producción.', siguiente: 'p1b' }
    ] },
  p1b: { zh: '那我们没办法安排。', pinyin: 'Nà wǒmen méi bànfǎ ānpái.', es: 'Entonces no podemos organizarlo.', en: 'Then we can\'t plan it.', fr: 'Alors on ne peut pas organiser.',
    opciones: [
      { zh: '下个星期。什么时候可以发货？', pinyin: 'Xià ge xīngqī. Shénme shíhou kěyǐ fāhuò?', es: 'La próxima semana. ¿Cuándo pueden enviar?', en: 'Next week. When can you ship?', fr: 'La semaine prochaine. Quand expédiez-vous ?', q: 'best', siguiente: 'p2' }
    ] },
  p2: { zh: '三天以后可以发货。海运还是空运？', pinyin: 'Sān tiān yǐhòu kěyǐ fāhuò. Hǎiyùn háishi kōngyùn?', es: 'Se envía en tres días. ¿Marítimo o aéreo?', en: 'Ships in 3 days. Sea or air?', fr: 'Expédition dans 3 jours. Maritime ou aérien ?',
    opciones: [
      { zh: '海运和空运，运费多少？', pinyin: 'Hǎiyùn hé kōngyùn, yùnfèi duōshao?', es: '¿Cuánto cuesta el flete marítimo y el aéreo?', en: 'How much is sea vs air freight?', fr: 'Combien coûte le maritime et l\'aérien ?', q: 'best', fb: 'Compara antes de decidir.', siguiente: 'p3' },
      { zh: '空运吧，我很急。', pinyin: 'Kōngyùn ba, wǒ hěn jí.', es: 'Aéreo, tengo prisa.', en: 'Air, I\'m in a hurry.', fr: 'Aérien, je suis pressé.', q: 'ok', fb: 'Rápido pero caro: compara primero.', siguiente: 'p3b' }
    ] },
  p3: { zh: '海运便宜，但是要四十天。空运快，但是很贵。', pinyin: 'Hǎiyùn piányi, dànshì yào sìshí tiān. Kōngyùn kuài, dànshì hěn guì.', es: 'El marítimo es barato pero tarda 40 días. El aéreo es rápido pero caro.', en: 'Sea is cheap but takes 40 days. Air is fast but expensive.', fr: 'Le maritime est bon marché mais prend 40 jours. L\'aérien est rapide mais cher.',
    opciones: [
      { zh: '海运吧。我有货代。', pinyin: 'Hǎiyùn ba. Wǒ yǒu huòdài.', es: 'Marítimo. Tengo agente de carga.', en: 'Sea, then. I have a forwarder.', fr: 'Maritime. J\'ai un transitaire.', q: 'best', fb: 'Tu agente consolida y suele salir más barato.', siguiente: 'p4' },
      { zh: '空运吧，我很急。', pinyin: 'Kōngyùn ba, wǒ hěn jí.', es: 'Aéreo, tengo prisa.', en: 'Air, I\'m in a hurry.', fr: 'Aérien, je suis pressé.', q: 'ok', siguiente: 'p3b' }
    ] },
  p3b: { zh: '好的，空运五天到。运费你付。', pinyin: 'Hǎo de, kōngyùn wǔ tiān dào. Yùnfèi nǐ fù.', es: 'Bien, por aire llega en 5 días. El flete lo paga usted.', en: 'OK, air takes 5 days. You pay freight.', fr: 'D\'accord, 5 jours par avion. Vous payez le fret.',
    opciones: [
      { zh: '请把货送到我货代的仓库，在广州。', pinyin: 'Qǐng bǎ huò sòng dào wǒ huòdài de cāngkù, zài Guǎngzhōu.', es: 'Lleve la mercancía al almacén de mi agente, en Cantón.', en: 'Deliver to my forwarder\'s warehouse in Guangzhou.', fr: 'Livrez à l\'entrepôt de mon transitaire à Canton.', q: 'best', siguiente: 'p5' }
    ] },
  p4: { zh: '好的。国内运费谁付？', pinyin: 'Hǎo de. Guónèi yùnfèi shéi fù?', es: 'Bien. ¿Quién paga el transporte dentro de China?', en: 'OK. Who pays domestic freight?', fr: 'D\'accord. Qui paie le transport en Chine ?',
    opciones: [
      { zh: '请把货送到我货代的仓库，在广州。', pinyin: 'Qǐng bǎ huò sòng dào wǒ huòdài de cāngkù, zài Guǎngzhōu.', es: 'Lleve la mercancía al almacén de mi agente, en Cantón.', en: 'Deliver to my forwarder\'s warehouse in Guangzhou.', fr: 'Livrez à l\'entrepôt de mon transitaire à Canton.', q: 'best', fb: 'La entrega local suele ser gratis.', siguiente: 'p5' },
      { zh: '你们付。', pinyin: 'Nǐmen fù.', es: 'Ustedes.', en: 'You do.', fr: 'Vous.', q: 'ok', siguiente: 'p4b' }
    ] },
  p4b: { zh: '国外运费我们不包，广州市内可以免费送。', pinyin: 'Guówài yùnfèi wǒmen bù bāo, Guǎngzhōu shìnèi kěyǐ miǎnfèi sòng.', es: 'El flete internacional no lo incluimos; dentro de Cantón entregamos gratis.', en: 'We don\'t cover international freight; delivery within Guangzhou is free.', fr: 'Pas le fret international ; la livraison dans Canton est gratuite.',
    opciones: [
      { zh: '请把货送到我货代的仓库，在广州。', pinyin: 'Qǐng bǎ huò sòng dào wǒ huòdài de cāngkù, zài Guǎngzhōu.', es: 'Llévela al almacén de mi agente, en Cantón.', en: 'Deliver to my forwarder\'s warehouse.', fr: 'Livrez à l\'entrepôt de mon transitaire.', q: 'best', siguiente: 'p5' }
    ] },
  p5: { zh: '没问题，广州市内免费送货。', pinyin: 'Méi wèntí, Guǎngzhōu shìnèi miǎnfèi sònghuò.', es: 'Sin problema, la entrega en Cantón es gratis.', en: 'No problem, free delivery in Guangzhou.', fr: 'Pas de problème, livraison gratuite à Canton.',
    opciones: [
      { zh: '请给我装箱单和发票。', pinyin: 'Qǐng gěi wǒ zhuāngxiāngdān hé fāpiào.', es: 'Deme la lista de empaque y la factura.', en: 'Please give me the packing list and invoice.', fr: 'Donnez-moi la liste de colisage et la facture.', q: 'best', fb: 'Tu agente los necesita para la aduana.', siguiente: 'finBien' },
      { zh: '谢谢！', pinyin: 'Xièxie!', es: '¡Gracias!', en: 'Thanks!', fr: 'Merci !', q: 'ok', siguiente: 'finOk' }
    ] },
  finBien: { zh: '好的，发货的时候一起给你。', pinyin: 'Hǎo de, fāhuò de shíhou yìqǐ gěi nǐ.', es: 'Bien, se los doy junto con el envío.', en: 'OK, I\'ll give them with the shipment.', fr: 'D\'accord, avec l\'expédition.', fin: 'good', res: 'Envío organizado: entrega gratis al agente y documentos para la aduana. 🚢' },
  finOk: { zh: '不客气！', pinyin: 'Bú kèqi!', es: '¡De nada!', en: 'You\'re welcome!', fr: 'De rien !', fin: 'ok', res: 'Bien, pero pide la lista de empaque (装箱单) para la aduana.' }
} },

/* ---------- 6. Factura y pago ---------- */
'pago': { inicio: 'p1', pasos: {
  p1: { zh: '一共一万二千块。怎么付款？', pinyin: 'Yígòng yíwàn èrqiān kuài. Zěnme fùkuǎn?', es: 'En total son 12 000 yuanes. ¿Cómo paga?', en: '12,000 yuan in total. How will you pay?', fr: '12 000 yuans au total. Comment payez-vous ?',
    opciones: [
      { zh: '可以用支付宝吗？', pinyin: 'Kěyǐ yòng Zhīfùbǎo ma?', es: '¿Puedo pagar con Alipay?', en: 'Can I use Alipay?', fr: 'Je peux payer avec Alipay ?', q: 'best', siguiente: 'p2' },
      { zh: '可以刷卡吗？', pinyin: 'Kěyǐ shuā kǎ ma?', es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?', fr: 'Je peux payer par carte ?', q: 'ok', fb: 'En los mercados casi nunca aceptan tarjeta.', siguiente: 'p1b' },
      { zh: '我付现金。', pinyin: 'Wǒ fù xiànjīn.', es: 'Pago en efectivo.', en: 'I\'ll pay cash.', fr: 'Je paie en espèces.', q: 'ok', fb: 'Posible, pero llevar mucho efectivo es arriesgado.', siguiente: 'p2c' }
    ] },
  p1b: { zh: '不好意思，不能刷卡。微信或者支付宝。', pinyin: 'Bù hǎoyìsi, bù néng shuā kǎ. Wēixìn huòzhě Zhīfùbǎo.', es: 'Lo siento, no aceptamos tarjeta. WeChat o Alipay.', en: 'Sorry, no cards. WeChat or Alipay.', fr: 'Désolé, pas de carte. WeChat ou Alipay.',
    opciones: [
      { zh: '可以用支付宝吗？', pinyin: 'Kěyǐ yòng Zhīfùbǎo ma?', es: '¿Puedo pagar con Alipay?', en: 'Can I use Alipay?', fr: 'Alipay, c\'est possible ?', q: 'best', siguiente: 'p2' }
    ] },
  p2: { zh: '可以，你扫这个码。', pinyin: 'Kěyǐ, nǐ sǎo zhège mǎ.', es: 'Sí, escanee este código.', en: 'Yes, scan this code.', fr: 'Oui, scannez ce code.',
    opciones: [
      { zh: '我先付百分之三十定金，发货前付尾款。', pinyin: 'Wǒ xiān fù bǎi fēn zhī sānshí dìngjīn, fāhuò qián fù wěikuǎn.', es: 'Pago primero un 30 % de depósito y el resto antes del envío.', en: 'I\'ll pay a 30% deposit, balance before shipping.', fr: 'Je paie 30 % d\'acompte, le solde avant l\'expédition.', q: 'best', fb: 'El estándar 30/70 te protege.', siguiente: 'p2b' },
      { zh: '好，我现在全部付。', pinyin: 'Hǎo, wǒ xiànzài quánbù fù.', es: 'Bien, pago todo ahora.', en: 'OK, I\'ll pay everything now.', fr: 'D\'accord, je paie tout maintenant.', q: 'ok', fb: 'Pagar el 100 % por adelantado es arriesgado con un proveedor nuevo.', siguiente: 'p2c' }
    ] },
  p2b: { zh: '好的，定金三千六百块。', pinyin: 'Hǎo de, dìngjīn sānqiān liùbǎi kuài.', es: 'Bien, el depósito son 3600 yuanes.', en: 'OK, the deposit is 3,600.', fr: 'D\'accord, l\'acompte est de 3 600.',
    opciones: [
      { zh: '可以开发票吗？', pinyin: 'Kěyǐ kāi fāpiào ma?', es: '¿Pueden emitir factura?', en: 'Can you issue an invoice?', fr: 'Vous pouvez faire une facture ?', q: 'best', siguiente: 'p3' }
    ] },
  p2c: { zh: '好的，一万二。', pinyin: 'Hǎo de, yíwàn èr.', es: 'Bien, 12 000.', en: 'OK, 12,000.', fr: 'D\'accord, 12 000.',
    opciones: [
      { zh: '可以开发票吗？', pinyin: 'Kěyǐ kāi fāpiào ma?', es: '¿Pueden emitir factura?', en: 'Can you issue an invoice?', fr: 'Vous pouvez faire une facture ?', q: 'best', siguiente: 'p3' }
    ] },
  p3: { zh: '可以，开发票要加税点。', pinyin: 'Kěyǐ, kāi fāpiào yào jiā shuìdiǎn.', es: 'Sí, pero la factura lleva un recargo de impuesto.', en: 'Yes, but the invoice adds a tax surcharge.', fr: 'Oui, mais la facture ajoute un supplément de taxe.',
    opciones: [
      { zh: '那不要发票了，请给我开收据。', pinyin: 'Nà bú yào fāpiào le, qǐng gěi wǒ kāi shōujù.', es: 'Entonces sin factura; deme un recibo.', en: 'No invoice then; please give me a receipt.', fr: 'Pas de facture alors ; donnez-moi un reçu.', q: 'best', fb: 'Si tu agente no necesita factura china, el recibo basta.', siguiente: 'finBien' },
      { zh: '好的，加税吧。', pinyin: 'Hǎo de, jiā shuì ba.', es: 'Vale, con impuesto.', en: 'OK, add the tax.', fr: 'D\'accord, avec la taxe.', q: 'ok', siguiente: 'finOk' },
      { zh: '为什么要加税？太贵了！', pinyin: 'Wèishénme yào jiā shuì? Tài guì le!', es: '¿Por qué impuesto? ¡Muy caro!', en: 'Why tax? Too expensive!', fr: 'Pourquoi une taxe ? Trop cher !', q: 'bad', fb: 'El recargo es normal; discutirlo no sirve.', siguiente: 'p3b' }
    ] },
  p3b: { zh: '这是国家规定的。', pinyin: 'Zhè shì guójiā guīdìng de.', es: 'Es lo que manda la ley.', en: 'It\'s the law.', fr: 'C\'est la loi.',
    opciones: [
      { zh: '那不要发票了，请给我开收据。', pinyin: 'Nà bú yào fāpiào le, qǐng gěi wǒ kāi shōujù.', es: 'Entonces sin factura; deme un recibo.', en: 'No invoice then; a receipt please.', fr: 'Pas de facture alors ; un reçu.', q: 'best', siguiente: 'finBien' },
      { zh: '好的，加税吧。', pinyin: 'Hǎo de, jiā shuì ba.', es: 'Vale, con impuesto.', en: 'OK, add the tax.', fr: 'D\'accord, avec la taxe.', q: 'ok', siguiente: 'finOk' }
    ] },
  finBien: { zh: '好的，这是收据。合作愉快！', pinyin: 'Hǎo de, zhè shì shōujù. Hézuò yúkuài!', es: 'Bien, aquí tiene el recibo. ¡Un placer!', en: 'Here\'s your receipt. Pleasure doing business!', fr: 'Voici le reçu. Au plaisir !', fin: 'good', res: 'Pago seguro y comprobante en mano. 💳' },
  finOk: { zh: '好的，发票明天给你。', pinyin: 'Hǎo de, fāpiào míngtiān gěi nǐ.', es: 'Bien, la factura se la doy mañana.', en: 'OK, invoice tomorrow.', fr: 'D\'accord, la facture demain.', fin: 'ok', res: 'Bien. Pregunta a tu agente si de verdad necesitas factura china.' }
} }
};
