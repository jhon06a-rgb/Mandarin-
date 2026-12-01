/* =====================================================================
   CONTENIDO DE LA APP  —  Mandarín para comerciar en Cantón
   ---------------------------------------------------------------------
   Este archivo es SOLO datos. Para agregar contenido no hace falta tocar
   app.js: copia un bloque existente, cámbialo y guarda.

   ▸ FRASE:   { zh, pinyin, es, en, fr, note? }
       zh = caracteres chinos (es lo que lee la voz y lo que se compara
            con tu pronunciación), pinyin = pinyin con tonos,
       es/en/fr = traducciones, note = nota opcional (en español).

   ▸ ESCENARIO (en CONTENT.scenarios):
       { id, icon, hsk, minLevel, title, desc, tips:[...],
         phrases:[FRASE...],
       }   // el diálogo (pestaña Rol) va en js/dialogos.js con el mismo id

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

/* ============ ESCENARIOS COMPLETOS (con diálogo en dialogos.js) ============ */
{
  id: 'saludar-precio', icon: '👋', hsk: 1, minLevel: 1,
  title: 'Preguntar el precio',
  desc: 'Entra a un puesto del mercado mayorista, saluda, pregunta el precio y pide el precio al por mayor.',
  tips: [
    'En los mercados mayoristas de Cantón (Shisanhang 十三行, Baima 白马, Shahe 沙河…) al vendedor se le llama 老板 lǎobǎn, “jefe”.',
    'Entre ellos muchos hablan cantonés, pero el mandarín funciona perfectamente para comprar.',
    'Si no entiendes un número, pide que lo escriban en la calculadora o el móvil: 请写一下 qǐng xiě yíxià.',
    'El comercio en China vive en WeChat (微信): guarda el contacto de cada proveedor interesante.'
  ],
  phrases: [
    { zh: '你好！', pinyin: 'Nǐ hǎo!', es: '¡Hola!', en: 'Hello!', fr: 'Bonjour !' },
    { zh: '老板，你好！', pinyin: 'Lǎobǎn, nǐ hǎo!', es: '¡Hola, jefe!', en: 'Hello, boss!', fr: 'Bonjour, patron !',
      note: 'Forma normal y amable de dirigirse al vendedor o dueño del puesto.' },
    { zh: '我想看看。', pinyin: 'Wǒ xiǎng kànkan.', es: 'Quiero echar un vistazo.', en: 'I\'d like to have a look.', fr: 'Je voudrais jeter un œil.' },
    { zh: '这个多少钱？', pinyin: 'Zhège duōshao qián?', es: '¿Cuánto cuesta esto?', en: 'How much is this?', fr: 'Combien coûte ceci ?' },
    { zh: '一件多少钱？', pinyin: 'Yí jiàn duōshao qián?', es: '¿Cuánto cuesta una pieza (prenda)?', en: 'How much for one piece?', fr: 'Combien pour une pièce ?',
      note: '件 jiàn es el clasificador para prendas de ropa.' },
    { zh: '太贵了！', pinyin: 'Tài guì le!', es: '¡Es demasiado caro!', en: 'Too expensive!', fr: 'C\'est trop cher !' },
    { zh: '可以便宜一点吗？', pinyin: 'Kěyǐ piányi yìdiǎn ma?', es: '¿Puede ser un poco más barato?', en: 'Can it be a bit cheaper?', fr: 'Ça peut être un peu moins cher ?' },
    { zh: '我是做批发的。', pinyin: 'Wǒ shì zuò pīfā de.', es: 'Compro al por mayor (soy mayorista).', en: 'I buy wholesale.', fr: 'J\'achète en gros.' },
    { zh: '批发价多少？', pinyin: 'Pīfā jià duōshao?', es: '¿Cuál es el precio al por mayor?', en: 'What\'s the wholesale price?', fr: 'Quel est le prix de gros ?' },
    { zh: '请写一下。', pinyin: 'Qǐng xiě yíxià.', es: 'Por favor, escríbalo.', en: 'Please write it down.', fr: 'Écrivez-le, s\'il vous plaît.' },
    { zh: '请说慢一点。', pinyin: 'Qǐng shuō màn yìdiǎn.', es: 'Por favor, hable más despacio.', en: 'Please speak more slowly.', fr: 'Parlez plus lentement, s\'il vous plaît.' },
    { zh: '我听不懂。', pinyin: 'Wǒ tīng bu dǒng.', es: 'No entiendo (lo que oigo).', en: 'I don\'t understand.', fr: 'Je ne comprends pas.' },
    { zh: '可以加你的微信吗？', pinyin: 'Kěyǐ jiā nǐ de Wēixìn ma?', es: '¿Puedo agregarte en WeChat?', en: 'Can I add you on WeChat?', fr: 'Je peux t\'ajouter sur WeChat ?' },
    { zh: '谢谢，再见！', pinyin: 'Xièxie, zàijiàn!', es: '¡Gracias, adiós!', en: 'Thanks, goodbye!', fr: 'Merci, au revoir !' }
  ]
},
{
  id: 'cantidad-moq', icon: '📦', hsk: 1, minLevel: 1,
  title: 'Regatear por volumen (MOQ)',
  desc: 'Pregunta el pedido mínimo, si puedes mezclar colores y modelos, y negocia el precio por volumen.',
  tips: [
    'MOQ se dice 起订量 qǐdìngliàng. Pregunta siempre si puedes mezclar colores (混色) y modelos (混款): baja mucho tu riesgo.',
    'Ojo con 折 zhé: funciona al revés. 打八折 = pagas el 80 % (20 % de descuento). 九五折 = 5 % de descuento.',
    'Da siempre una contraoferta con número concreto: “七十块可以吗？”.',
    '长期合作 chángqī hézuò (colaborar a largo plazo) es una frase mágica: al proveedor le interesa un cliente que vuelve.'
  ],
  phrases: [
    { zh: '起订量是多少？', pinyin: 'Qǐdìngliàng shì duōshao?', es: '¿Cuál es el pedido mínimo (MOQ)?', en: 'What\'s the minimum order quantity (MOQ)?', fr: 'Quelle est la quantité minimale de commande ?' },
    { zh: '最少要多少件？', pinyin: 'Zuì shǎo yào duōshao jiàn?', es: '¿Cuántas piezas como mínimo?', en: 'How many pieces at least?', fr: 'Combien de pièces au minimum ?' },
    { zh: '我要五百件。', pinyin: 'Wǒ yào wǔbǎi jiàn.', es: 'Quiero 500 piezas.', en: 'I want 500 pieces.', fr: 'Je veux 500 pièces.' },
    { zh: '量大有优惠吗？', pinyin: 'Liàng dà yǒu yōuhuì ma?', es: '¿Hay descuento por volumen?', en: 'Is there a discount for large quantities?', fr: 'Y a-t-il une remise sur la quantité ?' },
    { zh: '如果我要一千件，多少钱一件？', pinyin: 'Rúguǒ wǒ yào yìqiān jiàn, duōshao qián yí jiàn?', es: 'Si quiero 1000 piezas, ¿cuánto cuesta cada una?', en: 'If I take 1,000 pieces, how much each?', fr: 'Si j\'en prends 1 000, combien la pièce ?' },
    { zh: '能不能再便宜一点？', pinyin: 'Néng bu néng zài piányi yìdiǎn?', es: '¿Puede bajar un poco más?', en: 'Can you go a bit lower?', fr: 'Vous pouvez baisser encore un peu ?' },
    { zh: '最低价是多少？', pinyin: 'Zuì dī jià shì duōshao?', es: '¿Cuál es el precio más bajo?', en: 'What\'s your lowest price?', fr: 'Quel est votre prix le plus bas ?' },
    { zh: '别家更便宜。', pinyin: 'Bié jiā gèng piányi.', es: 'En otra tienda es más barato.', en: 'Other shops are cheaper.', fr: 'Ailleurs, c\'est moins cher.' },
    { zh: '可以混色吗？', pinyin: 'Kěyǐ hùn sè ma?', es: '¿Puedo mezclar colores?', en: 'Can I mix colors?', fr: 'Je peux mélanger les couleurs ?' },
    { zh: '可以混款吗？', pinyin: 'Kěyǐ hùn kuǎn ma?', es: '¿Puedo mezclar modelos?', en: 'Can I mix styles?', fr: 'Je peux mélanger les modèles ?' },
    { zh: '七十块可以吗？', pinyin: 'Qīshí kuài kěyǐ ma?', es: '¿Le parece bien 70 yuanes?', en: 'Is 70 yuan OK?', fr: '70 yuans, ça va ?' },
    { zh: '这是我的最后价格。', pinyin: 'Zhè shì wǒ de zuìhòu jiàgé.', es: 'Este es mi precio final.', en: 'This is my final price.', fr: 'C\'est mon dernier prix.' },
    { zh: '我们可以长期合作。', pinyin: 'Wǒmen kěyǐ chángqī hézuò.', es: 'Podemos trabajar juntos a largo plazo.', en: 'We can work together long-term.', fr: 'Nous pouvons travailler ensemble sur le long terme.' },
    { zh: '好，成交！', pinyin: 'Hǎo, chéngjiāo!', es: '¡Bien, trato hecho!', en: 'OK, deal!', fr: 'D\'accord, marché conclu !' }
  ]
},
{
  id: 'tallas-calidad', icon: '👕', hsk: 2, minLevel: 1,
  title: 'Tallas, colores y calidad',
  desc: 'Pregunta colores, tallas y tela, comprueba la calidad, pide muestras y confirma si hay stock.',
  tips: [
    'Pide siempre muestras (样品 yàngpǐn) antes del pedido grande. Muchas veces el costo de la muestra se descuenta del pedido.',
    '现货 xiànhuò = en stock, listo para llevar. Si no hay, pregunta el plazo de entrega: 交货期 jiāohuòqī.',
    'Revisa costuras, hilos sueltos (线头 xiàntóu), cremalleras, etiquetas y que el color sea igual al de la muestra.',
    'Tallas chinas suelen ser más pequeñas: pide medidas (尺寸 chǐcun) y compara con tu mercado.'
  ],
  phrases: [
    { zh: '有什么颜色？', pinyin: 'Yǒu shénme yánsè?', es: '¿Qué colores hay?', en: 'What colors are there?', fr: 'Quelles couleurs avez-vous ?' },
    { zh: '有黑色的吗？', pinyin: 'Yǒu hēisè de ma?', es: '¿Hay en negro?', en: 'Do you have it in black?', fr: 'Vous l\'avez en noir ?' },
    { zh: '有哪些尺码？', pinyin: 'Yǒu nǎxiē chǐmǎ?', es: '¿Qué tallas hay?', en: 'What sizes are available?', fr: 'Quelles tailles avez-vous ?' },
    { zh: '有大码吗？', pinyin: 'Yǒu dà mǎ ma?', es: '¿Hay talla grande?', en: 'Do you have large sizes?', fr: 'Vous avez des grandes tailles ?' },
    { zh: '这是什么面料？', pinyin: 'Zhè shì shénme miànliào?', es: '¿Qué tela es esta?', en: 'What fabric is this?', fr: 'C\'est quel tissu ?' },
    { zh: '是纯棉的吗？', pinyin: 'Shì chún mián de ma?', es: '¿Es 100 % algodón?', en: 'Is it 100% cotton?', fr: 'C\'est 100 % coton ?' },
    { zh: '质量怎么样？', pinyin: 'Zhìliàng zěnmeyàng?', es: '¿Qué tal es la calidad?', en: 'How is the quality?', fr: 'La qualité est comment ?' },
    { zh: '我要质量好一点的。', pinyin: 'Wǒ yào zhìliàng hǎo yìdiǎn de.', es: 'Quiero uno de mejor calidad.', en: 'I want better quality.', fr: 'Je veux une meilleure qualité.' },
    { zh: '可以看看样品吗？', pinyin: 'Kěyǐ kànkan yàngpǐn ma?', es: '¿Puedo ver una muestra?', en: 'Can I see a sample?', fr: 'Je peux voir un échantillon ?' },
    { zh: '样品多少钱？', pinyin: 'Yàngpǐn duōshao qián?', es: '¿Cuánto cuesta la muestra?', en: 'How much is the sample?', fr: 'Combien coûte l\'échantillon ?' },
    { zh: '有现货吗？', pinyin: 'Yǒu xiànhuò ma?', es: '¿Tiene en stock?', en: 'Do you have it in stock?', fr: 'Vous l\'avez en stock ?' },
    { zh: '这个有点儿问题。', pinyin: 'Zhège yǒudiǎnr wèntí.', es: 'Esto tiene un pequeño problema.', en: 'There\'s a little problem with this.', fr: 'Il y a un petit problème avec ça.' },
    { zh: '可以印我的商标吗？', pinyin: 'Kěyǐ yìn wǒ de shāngbiāo ma?', es: '¿Pueden imprimir mi logo / marca?', en: 'Can you print my logo?', fr: 'Vous pouvez imprimer mon logo ?' },
    { zh: '我先要两件样品。', pinyin: 'Wǒ xiān yào liǎng jiàn yàngpǐn.', es: 'Primero quiero dos muestras.', en: 'First I want two samples.', fr: 'D\'abord, je veux deux échantillons.',
      note: '两 liǎng = “dos” delante de un clasificador (两件, 两个).' }
  ]
},
{
  id: 'cantidades-numeros', icon: '🔢', hsk: 1, minLevel: 2,
  title: 'Cantidades y números',
  desc: 'Precios grandes, cajas, pares y docenas: entiende y confirma cada cifra.',
  tips: [
    '两 liǎng se usa delante de clasificadores y de 百/千/万: 两件, 两箱, 两百. Para contar o en el número 2 solo: 二.',
    '十四 (14) y 四十 (40) se confunden mucho: confirma con 是十四还是四十？ o pide la calculadora.',
    '万 = 10 000. Un millón es 一百万. Los vendedores acortan: 一千四 = 1400, 六千八 = 6800.',
    'Clasificadores útiles: 件 prendas, 双 pares, 条 pantalones/cinturones, 打 docena, 箱 caja.'
  ],
  phrases: [
    { zh: '一箱有多少件？', pinyin: 'Yì xiāng yǒu duōshao jiàn?', es: '¿Cuántas piezas trae una caja?', en: 'How many pieces per box?', fr: 'Combien de pièces par carton ?' },
    { zh: '我要两箱。', pinyin: 'Wǒ yào liǎng xiāng.', es: 'Quiero dos cajas.', en: 'I want two boxes.', fr: 'Je veux deux cartons.' },
    { zh: '一共多少钱？', pinyin: 'Yígòng duōshao qián?', es: '¿Cuánto es en total?', en: 'How much in total?', fr: 'Combien au total ?' },
    { zh: '我要三十双。', pinyin: 'Wǒ yào sānshí shuāng.', es: 'Quiero 30 pares.', en: 'I want 30 pairs.', fr: 'Je veux 30 paires.' },
    { zh: '一打是十二个。', pinyin: 'Yì dá shì shí\'èr ge.', es: 'Una docena son doce.', en: 'A dozen is twelve.', fr: 'Une douzaine, c\'est douze.' },
    { zh: '五十条裤子。', pinyin: 'Wǔshí tiáo kùzi.', es: 'Cincuenta pantalones.', en: 'Fifty pairs of trousers.', fr: 'Cinquante pantalons.' },
    { zh: '一百二十件', pinyin: 'yìbǎi èrshí jiàn', es: '120 piezas', en: '120 pieces', fr: '120 pièces' },
    { zh: '两千五百块', pinyin: 'liǎngqiān wǔbǎi kuài', es: '2500 yuanes', en: '2,500 yuan', fr: '2 500 yuans' },
    { zh: '一万二', pinyin: 'yíwàn èr', es: '12 000 (forma corta)', en: '12,000 (short form)', fr: '12 000 (forme courte)' },
    { zh: '请再说一遍。', pinyin: 'Qǐng zài shuō yí biàn.', es: '¿Puede repetirlo?', en: 'Please say it again.', fr: 'Vous pouvez répéter ?' },
    { zh: '是十四还是四十？', pinyin: 'Shì shísì háishi sìshí?', es: '¿Es catorce o cuarenta?', en: 'Is it fourteen or forty?', fr: 'C\'est quatorze ou quarante ?' },
    { zh: '你算一下。', pinyin: 'Nǐ suàn yíxià.', es: 'Calcúlelo usted.', en: 'Please calculate it.', fr: 'Calculez, s\'il vous plaît.' }
  ]
},
{
  id: 'envio-aduana', icon: '🚢', hsk: 2, minLevel: 3,
  title: 'Envío y flete',
  desc: 'Fecha de envío, marítimo o aéreo, quién paga el flete y documentos para la aduana.',
  tips: [
    'Lo normal: el proveedor entrega gratis en el almacén de tu agente de carga (货代 huòdài) en Cantón y el agente consolida y envía.',
    'Marítimo (海运): barato, 30–45 días. Aéreo (空运): rápido y caro, se cobra por kilo.',
    'Pide siempre la lista de empaque (装箱单) y la factura (发票) o recibo: los necesita la aduana.'
  ],
  phrases: [
    { zh: '什么时候可以发货？', pinyin: 'Shénme shíhou kěyǐ fāhuò?', es: '¿Cuándo pueden enviar la mercancía?', en: 'When can you ship?', fr: 'Quand pouvez-vous expédier ?' },
    { zh: '海运还是空运？', pinyin: 'Hǎiyùn háishi kōngyùn?', es: '¿Marítimo o aéreo?', en: 'Sea freight or air freight?', fr: 'Fret maritime ou aérien ?' },
    { zh: '运费多少？', pinyin: 'Yùnfèi duōshao?', es: '¿Cuánto cuesta el flete?', en: 'How much is shipping?', fr: 'Combien coûte le transport ?' },
    { zh: '运费谁付？', pinyin: 'Yùnfèi shéi fù?', es: '¿Quién paga el flete?', en: 'Who pays the freight?', fr: 'Qui paie le transport ?' },
    { zh: '包邮吗？', pinyin: 'Bāoyóu ma?', es: '¿El envío está incluido?', en: 'Is shipping included?', fr: 'La livraison est incluse ?' },
    { zh: '多久能到？', pinyin: 'Duō jiǔ néng dào?', es: '¿En cuánto tiempo llega?', en: 'How long to arrive?', fr: 'Ça arrive en combien de temps ?' },
    { zh: '我有货代。', pinyin: 'Wǒ yǒu huòdài.', es: 'Tengo agente de carga.', en: 'I have a freight forwarder.', fr: 'J\'ai un transitaire.' },
    { zh: '请把货送到货代仓库。', pinyin: 'Qǐng bǎ huò sòng dào huòdài cāngkù.', es: 'Lleve la mercancía al almacén de mi agente de carga.', en: 'Please deliver to my forwarder\'s warehouse.', fr: 'Livrez à l\'entrepôt de mon transitaire.' },
    { zh: '请给我装箱单。', pinyin: 'Qǐng gěi wǒ zhuāngxiāngdān.', es: 'Deme la lista de empaque.', en: 'Please give me the packing list.', fr: 'Donnez-moi la liste de colisage.' },
    { zh: '报关的资料准备好了吗？', pinyin: 'Bàoguān de zīliào zhǔnbèi hǎo le ma?', es: '¿Están listos los documentos de aduana?', en: 'Are the customs documents ready?', fr: 'Les documents de douane sont prêts ?' }
  ]
},
{
  id: 'pago', icon: '💳', hsk: 2, minLevel: 3,
  title: 'Factura y forma de pago',
  desc: 'Alipay o WeChat Pay, depósito y saldo, factura (发票) o recibo (收据).',
  tips: [
    'Lo habitual: 30 % de depósito (定金 dìngjīn) y el resto (尾款 wěikuǎn) antes del envío. Configura Alipay o WeChat Pay con tu tarjeta antes de viajar.',
    'En los mercados casi nunca aceptan tarjeta (刷卡).',
    'La factura oficial (发票) suele tener un recargo de impuesto (税点). Si tu agente no la necesita, pide un recibo (收据).'
  ],
  phrases: [
    { zh: '怎么付款？', pinyin: 'Zěnme fùkuǎn?', es: '¿Cómo se paga?', en: 'How do I pay?', fr: 'Comment je paie ?' },
    { zh: '可以用微信支付吗？', pinyin: 'Kěyǐ yòng Wēixìn zhīfù ma?', es: '¿Puedo pagar con WeChat Pay?', en: 'Can I pay with WeChat Pay?', fr: 'Je peux payer avec WeChat Pay ?' },
    { zh: '支付宝可以吗？', pinyin: 'Zhīfùbǎo kěyǐ ma?', es: '¿Aceptan Alipay?', en: 'Is Alipay OK?', fr: 'Alipay, c\'est possible ?' },
    { zh: '可以刷卡吗？', pinyin: 'Kěyǐ shuā kǎ ma?', es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?', fr: 'Je peux payer par carte ?' },
    { zh: '先付百分之三十定金。', pinyin: 'Xiān fù bǎi fēn zhī sānshí dìngjīn.', es: 'Primero se paga un 30 % de depósito.', en: 'First pay a 30% deposit.', fr: 'D\'abord un acompte de 30 %.' },
    { zh: '发货前付尾款。', pinyin: 'Fāhuò qián fù wěikuǎn.', es: 'El saldo se paga antes del envío.', en: 'Pay the balance before shipping.', fr: 'Le solde est payé avant l\'expédition.' },
    { zh: '可以开发票吗？', pinyin: 'Kěyǐ kāi fāpiào ma?', es: '¿Pueden emitir factura?', en: 'Can you issue an invoice?', fr: 'Vous pouvez faire une facture ?' },
    { zh: '请给我开收据。', pinyin: 'Qǐng gěi wǒ kāi shōujù.', es: 'Por favor, deme un recibo.', en: 'Please give me a receipt.', fr: 'Donnez-moi un reçu, s\'il vous plaît.' },
    { zh: '请给我银行账号。', pinyin: 'Qǐng gěi wǒ yínháng zhànghào.', es: 'Deme el número de cuenta bancaria.', en: 'Please give me the bank account number.', fr: 'Donnez-moi le numéro de compte bancaire.' },
    { zh: '我已经付了。', pinyin: 'Wǒ yǐjīng fù le.', es: 'Ya pagué.', en: 'I\'ve already paid.', fr: 'J\'ai déjà payé.' }
  ]
},

/* ============ VISTAS PREVIAS (solo frases; añade su diálogo en dialogos.js) ============ */
{
  id: 'comparar', icon: '⚖️', hsk: 2, minLevel: 3,
  title: 'Comparar proveedores',
  desc: 'Averigua si es fábrica o intermediario, sus plazos y ventajas.',
  tips: ['工厂 gōngchǎng (fábrica) suele dar mejor precio que 贸易公司 màoyì gōngsī (empresa comercializadora), pero con mínimos más altos.'],
  phrases: [
    { zh: '你们是工厂还是贸易公司？', pinyin: 'Nǐmen shì gōngchǎng háishi màoyì gōngsī?', es: '¿Son fábrica o empresa comercializadora?', en: 'Are you a factory or a trading company?', fr: 'Vous êtes une usine ou une société de négoce ?' },
    { zh: '我在比较几家供应商。', pinyin: 'Wǒ zài bǐjiào jǐ jiā gōngyìngshāng.', es: 'Estoy comparando varios proveedores.', en: 'I\'m comparing several suppliers.', fr: 'Je compare plusieurs fournisseurs.' },
    { zh: '你们的价格比别家高。', pinyin: 'Nǐmen de jiàgé bǐ bié jiā gāo.', es: 'Su precio es más alto que el de otros.', en: 'Your price is higher than others.', fr: 'Votre prix est plus élevé que les autres.' },
    { zh: '交货期多长？', pinyin: 'Jiāohuòqī duō cháng?', es: '¿Cuál es el plazo de entrega?', en: 'What\'s the lead time?', fr: 'Quel est le délai de livraison ?' },
    { zh: '你们有什么优势？', pinyin: 'Nǐmen yǒu shénme yōushì?', es: '¿Qué ventajas tienen ustedes?', en: 'What are your advantages?', fr: 'Quels sont vos avantages ?' }
  ]
},
{
  id: 'reclamar', icon: '⚠️', hsk: 2, minLevel: 3,
  title: 'Reclamar por calidad',
  desc: 'Explica defectos y pide cambio o reembolso con firmeza y respeto.',
  tips: ['Reclama con calma y con fotos. Perder los nervios hace “perder la cara” (丢面子) a ambos y complica la solución.'],
  phrases: [
    { zh: '质量有问题。', pinyin: 'Zhìliàng yǒu wèntí.', es: 'Hay un problema de calidad.', en: 'There\'s a quality problem.', fr: 'Il y a un problème de qualité.' },
    { zh: '这些衣服有很多线头。', pinyin: 'Zhèxiē yīfu yǒu hěn duō xiàntóu.', es: 'Esta ropa tiene muchos hilos sueltos.', en: 'These clothes have lots of loose threads.', fr: 'Ces vêtements ont beaucoup de fils qui dépassent.' },
    { zh: '颜色和样品不一样。', pinyin: 'Yánsè hé yàngpǐn bù yíyàng.', es: 'El color no es igual al de la muestra.', en: 'The color is different from the sample.', fr: 'La couleur n\'est pas la même que l\'échantillon.' },
    { zh: '尺码不对。', pinyin: 'Chǐmǎ bú duì.', es: 'La talla no es correcta.', en: 'The size is wrong.', fr: 'La taille n\'est pas bonne.' },
    { zh: '可以换货或者退款吗？', pinyin: 'Kěyǐ huàn huò huòzhě tuìkuǎn ma?', es: '¿Pueden cambiar la mercancía o devolver el dinero?', en: 'Can you exchange the goods or refund?', fr: 'Vous pouvez échanger ou rembourser ?' }
  ]
},
{
  id: 'cerrar', icon: '🤝', hsk: 2, minLevel: 5,
  title: 'Cerrar el trato',
  desc: 'Confirma el pedido, la fecha de entrega y despídete dejando la puerta abierta.',
  tips: ['Pide siempre el pedido por escrito (订单 dìngdān) con precio, cantidades, colores, tallas y fecha.'],
  phrases: [
    { zh: '我们定下来吧。', pinyin: 'Wǒmen dìng xiàlai ba.', es: 'Dejémoslo cerrado.', en: 'Let\'s settle it.', fr: 'Concluons.' },
    { zh: '什么时候可以交货？', pinyin: 'Shénme shíhou kěyǐ jiāohuò?', es: '¿Cuándo pueden entregar?', en: 'When can you deliver?', fr: 'Quand pouvez-vous livrer ?' },
    { zh: '请把订单发给我确认。', pinyin: 'Qǐng bǎ dìngdān fā gěi wǒ quèrèn.', es: 'Envíeme el pedido para confirmarlo.', en: 'Please send me the order to confirm.', fr: 'Envoyez-moi la commande pour confirmation.' },
    { zh: '合作愉快！', pinyin: 'Hézuò yúkuài!', es: '¡Un placer hacer negocios!', en: 'Pleasure doing business!', fr: 'Au plaisir de travailler ensemble !' },
    { zh: '下次我还来找你。', pinyin: 'Xià cì wǒ hái lái zhǎo nǐ.', es: 'La próxima vez vuelvo contigo.', en: 'Next time I\'ll come back to you.', fr: 'La prochaine fois, je reviens vous voir.' }
  ]
},
{
  id: 'vender', icon: '🛍️', hsk: 2, minLevel: 5,
  title: 'Vender y presentar productos',
  desc: 'Ahora eres tú quien vende: presenta, convence y ofrece descuento.',
  tips: ['Útil si vendes a clientes chinos o en ferias como la Feria de Cantón (广交会 Guǎngjiāohuì).'],
  phrases: [
    { zh: '这是我们的新产品。', pinyin: 'Zhè shì wǒmen de xīn chǎnpǐn.', es: 'Este es nuestro nuevo producto.', en: 'This is our new product.', fr: 'Voici notre nouveau produit.' },
    { zh: '质量很好，价格也合理。', pinyin: 'Zhìliàng hěn hǎo, jiàgé yě hélǐ.', es: 'La calidad es muy buena y el precio razonable.', en: 'Great quality and a reasonable price.', fr: 'Très bonne qualité et prix raisonnable.' },
    { zh: '这款卖得很好。', pinyin: 'Zhè kuǎn mài de hěn hǎo.', es: 'Este modelo se vende muy bien.', en: 'This style sells very well.', fr: 'Ce modèle se vend très bien.' },
    { zh: '你想要什么颜色？', pinyin: 'Nǐ xiǎng yào shénme yánsè?', es: '¿Qué color quieres?', en: 'What color would you like?', fr: 'Quelle couleur voulez-vous ?' },
    { zh: '买得多可以打折。', pinyin: 'Mǎi de duō kěyǐ dǎzhé.', es: 'Si compras más, hay descuento.', en: 'Buy more and get a discount.', fr: 'Si vous achetez plus, il y a une remise.' },
    { zh: '你可以先试一下。', pinyin: 'Nǐ kěyǐ xiān shì yíxià.', es: 'Puedes probarlo primero.', en: 'You can try it first.', fr: 'Vous pouvez d\'abord l\'essayer.' }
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
    { zh: '一', pinyin: 'yī', es: '1 (uno)', en: '1 (one)', fr: '1 (un)' },
    { zh: '二', pinyin: 'èr', es: '2 (dos)', en: '2 (two)', fr: '2 (deux)' },
    { zh: '两', pinyin: 'liǎng', es: '2 (dos, delante de clasificador)', en: '2 (two, before a measure word)', fr: '2 (deux, devant un classificateur)' },
    { zh: '三', pinyin: 'sān', es: '3 (tres)', en: '3 (three)', fr: '3 (trois)' },
    { zh: '四', pinyin: 'sì', es: '4 (cuatro)', en: '4 (four)', fr: '4 (quatre)' },
    { zh: '五', pinyin: 'wǔ', es: '5 (cinco)', en: '5 (five)', fr: '5 (cinq)' },
    { zh: '六', pinyin: 'liù', es: '6 (seis)', en: '6 (six)', fr: '6 (six)' },
    { zh: '七', pinyin: 'qī', es: '7 (siete)', en: '7 (seven)', fr: '7 (sept)' },
    { zh: '八', pinyin: 'bā', es: '8 (ocho)', en: '8 (eight)', fr: '8 (huit)' },
    { zh: '九', pinyin: 'jiǔ', es: '9 (nueve)', en: '9 (nine)', fr: '9 (neuf)' },
    { zh: '十', pinyin: 'shí', es: '10 (diez)', en: '10 (ten)', fr: '10 (dix)' },
    { zh: '二十五', pinyin: 'èrshíwǔ', es: '25', en: '25', fr: '25' },
    { zh: '一百', pinyin: 'yìbǎi', es: '100 (cien)', en: '100 (one hundred)', fr: '100 (cent)' },
    { zh: '一千', pinyin: 'yìqiān', es: '1000 (mil)', en: '1,000 (one thousand)', fr: '1 000 (mille)' },
    { zh: '一万', pinyin: 'yíwàn', es: '10 000 (diez mil)', en: '10,000 (ten thousand)', fr: '10 000 (dix mille)' },
    { zh: '半', pinyin: 'bàn', es: 'medio / mitad', en: 'half', fr: 'demi / moitié' }
  ]
},
{
  id: 'precios', icon: '💰', title: 'Precios y dinero',
  cards: [
    { zh: '多少钱？', pinyin: 'duōshao qián?', es: '¿cuánto cuesta?', en: 'how much?', fr: 'combien ça coûte ?' },
    { zh: '钱', pinyin: 'qián', es: 'dinero', en: 'money', fr: 'argent' },
    { zh: '块', pinyin: 'kuài', es: 'yuan (coloquial)', en: 'yuan (colloquial)', fr: 'yuan (familier)' },
    { zh: '元', pinyin: 'yuán', es: 'yuan (formal)', en: 'yuan (formal)', fr: 'yuan (formel)' },
    { zh: '贵', pinyin: 'guì', es: 'caro', en: 'expensive', fr: 'cher' },
    { zh: '便宜', pinyin: 'piányi', es: 'barato', en: 'cheap', fr: 'bon marché' },
    { zh: '更便宜', pinyin: 'gèng piányi', es: 'más barato', en: 'cheaper', fr: 'moins cher' },
    { zh: '便宜一点', pinyin: 'piányi yìdiǎn', es: 'un poco más barato', en: 'a bit cheaper', fr: 'un peu moins cher' },
    { zh: '价格', pinyin: 'jiàgé', es: 'precio', en: 'price', fr: 'prix' },
    { zh: '批发', pinyin: 'pīfā', es: 'al por mayor', en: 'wholesale', fr: 'en gros' },
    { zh: '零售', pinyin: 'língshòu', es: 'al por menor', en: 'retail', fr: 'au détail' },
    { zh: '打折', pinyin: 'dǎzhé', es: 'hacer descuento', en: 'to give a discount', fr: 'faire une remise' },
    { zh: '打八折', pinyin: 'dǎ bā zhé', es: '20 % de descuento (pagas el 80 %)', en: '20% off (pay 80%)', fr: '20 % de remise (on paie 80 %)' },
    { zh: '优惠', pinyin: 'yōuhuì', es: 'descuento / oferta', en: 'discount / deal', fr: 'réduction / offre' },
    { zh: '定金', pinyin: 'dìngjīn', es: 'depósito / anticipo', en: 'deposit', fr: 'acompte' },
    { zh: '付款', pinyin: 'fùkuǎn', es: 'pagar', en: 'to pay', fr: 'payer' }
  ]
},
{
  id: 'materiales', icon: '🧵', title: 'Materiales',
  cards: [
    { zh: '面料', pinyin: 'miànliào', es: 'tela', en: 'fabric', fr: 'tissu' },
    { zh: '棉', pinyin: 'mián', es: 'algodón', en: 'cotton', fr: 'coton' },
    { zh: '纯棉', pinyin: 'chún mián', es: '100 % algodón', en: '100% cotton', fr: '100 % coton' },
    { zh: '涤纶', pinyin: 'dílún', es: 'poliéster', en: 'polyester', fr: 'polyester' },
    { zh: '丝绸', pinyin: 'sīchóu', es: 'seda', en: 'silk', fr: 'soie' },
    { zh: '羊毛', pinyin: 'yángmáo', es: 'lana', en: 'wool', fr: 'laine' },
    { zh: '牛仔布', pinyin: 'niúzǎibù', es: 'tela vaquera / denim', en: 'denim', fr: 'denim' },
    { zh: '真皮', pinyin: 'zhēnpí', es: 'cuero genuino', en: 'genuine leather', fr: 'cuir véritable' },
    { zh: '人造革', pinyin: 'rénzàogé', es: 'cuero sintético', en: 'faux leather', fr: 'similicuir' },
    { zh: '塑料', pinyin: 'sùliào', es: 'plástico', en: 'plastic', fr: 'plastique' },
    { zh: '不锈钢', pinyin: 'bùxiùgāng', es: 'acero inoxidable', en: 'stainless steel', fr: 'acier inoxydable' },
    { zh: '合金', pinyin: 'héjīn', es: 'aleación', en: 'alloy', fr: 'alliage' }
  ]
},
{
  id: 'tallas', icon: '📏', title: 'Tallas y medidas',
  cards: [
    { zh: '尺码', pinyin: 'chǐmǎ', es: 'talla', en: 'size', fr: 'taille' },
    { zh: '小码', pinyin: 'xiǎo mǎ', es: 'talla S (pequeña)', en: 'size S (small)', fr: 'taille S (petite)' },
    { zh: '中码', pinyin: 'zhōng mǎ', es: 'talla M (mediana)', en: 'size M (medium)', fr: 'taille M (moyenne)' },
    { zh: '大码', pinyin: 'dà mǎ', es: 'talla L (grande)', en: 'size L (large)', fr: 'taille L (grande)' },
    { zh: '加大码', pinyin: 'jiā dà mǎ', es: 'talla XL', en: 'size XL', fr: 'taille XL' },
    { zh: '均码', pinyin: 'jūnmǎ', es: 'talla única', en: 'one size', fr: 'taille unique' },
    { zh: '尺寸', pinyin: 'chǐcun', es: 'medidas / dimensiones', en: 'measurements', fr: 'dimensions' },
    { zh: '长', pinyin: 'cháng', es: 'largo', en: 'long', fr: 'long' },
    { zh: '短', pinyin: 'duǎn', es: 'corto', en: 'short', fr: 'court' },
    { zh: '大', pinyin: 'dà', es: 'grande', en: 'big', fr: 'grand' },
    { zh: '小', pinyin: 'xiǎo', es: 'pequeño', en: 'small', fr: 'petit' },
    { zh: '紧', pinyin: 'jǐn', es: 'ajustado', en: 'tight', fr: 'serré' }
  ]
},
{
  id: 'colores', icon: '🎨', title: 'Colores',
  cards: [
    { zh: '颜色', pinyin: 'yánsè', es: 'color', en: 'color', fr: 'couleur' },
    { zh: '黑色', pinyin: 'hēisè', es: 'negro', en: 'black', fr: 'noir' },
    { zh: '白色', pinyin: 'báisè', es: 'blanco', en: 'white', fr: 'blanc' },
    { zh: '红色', pinyin: 'hóngsè', es: 'rojo', en: 'red', fr: 'rouge' },
    { zh: '蓝色', pinyin: 'lánsè', es: 'azul', en: 'blue', fr: 'bleu' },
    { zh: '绿色', pinyin: 'lǜsè', es: 'verde', en: 'green', fr: 'vert' },
    { zh: '黄色', pinyin: 'huángsè', es: 'amarillo', en: 'yellow', fr: 'jaune' },
    { zh: '灰色', pinyin: 'huīsè', es: 'gris', en: 'grey', fr: 'gris' },
    { zh: '粉色', pinyin: 'fěnsè', es: 'rosa', en: 'pink', fr: 'rose' },
    { zh: '紫色', pinyin: 'zǐsè', es: 'morado', en: 'purple', fr: 'violet' },
    { zh: '咖啡色', pinyin: 'kāfēisè', es: 'marrón', en: 'brown', fr: 'marron' },
    { zh: '米色', pinyin: 'mǐsè', es: 'beige', en: 'beige', fr: 'beige' }
  ]
},
{
  id: 'comercio', icon: '🏪', title: 'Comercio esencial',
  cards: [
    { zh: '老板', pinyin: 'lǎobǎn', es: 'jefe / dueño (vendedor)', en: 'boss / shop owner', fr: 'patron' },
    { zh: '件', pinyin: 'jiàn', es: 'clasificador de prendas (pieza)', en: 'measure word for clothes', fr: 'classificateur (vêtements)' },
    { zh: '个', pinyin: 'gè', es: 'clasificador general', en: 'general measure word', fr: 'classificateur général' },
    { zh: '双', pinyin: 'shuāng', es: 'par (zapatos, calcetines)', en: 'pair', fr: 'paire' },
    { zh: '打', pinyin: 'dá', es: 'docena', en: 'dozen', fr: 'douzaine' },
    { zh: '箱', pinyin: 'xiāng', es: 'caja', en: 'box / carton', fr: 'carton' },
    { zh: '样品', pinyin: 'yàngpǐn', es: 'muestra', en: 'sample', fr: 'échantillon' },
    { zh: '质量', pinyin: 'zhìliàng', es: 'calidad', en: 'quality', fr: 'qualité' },
    { zh: '现货', pinyin: 'xiànhuò', es: 'en stock', en: 'in stock', fr: 'en stock' },
    { zh: '起订量', pinyin: 'qǐdìngliàng', es: 'pedido mínimo (MOQ)', en: 'minimum order (MOQ)', fr: 'commande minimum' },
    { zh: '发货', pinyin: 'fāhuò', es: 'enviar la mercancía', en: 'to ship goods', fr: 'expédier' },
    { zh: '工厂', pinyin: 'gōngchǎng', es: 'fábrica', en: 'factory', fr: 'usine' },
    { zh: '供应商', pinyin: 'gōngyìngshāng', es: 'proveedor', en: 'supplier', fr: 'fournisseur' },
    { zh: '成交', pinyin: 'chéngjiāo', es: 'cerrar el trato', en: 'to close a deal', fr: 'conclure' },
    { zh: '新款', pinyin: 'xīnkuǎn', es: 'modelo nuevo', en: 'new style', fr: 'nouveau modèle' },
    { zh: '微信', pinyin: 'Wēixìn', es: 'WeChat', en: 'WeChat', fr: 'WeChat' }
  ]
}
],

/* ------------------------------------------------------------------ */
/*  MINI JUEGO DE REGATEO                                              */
/* ------------------------------------------------------------------ */
haggle: [
  { ctx: 'Un bolso en un puesto del mercado.',
    zh: '这个包两百块。', pinyin: 'Zhège bāo liǎngbǎi kuài.', es: 'Este bolso cuesta 200 yuanes.', en: 'This bag is 200 yuan.', fr: 'Ce sac coûte 200 yuans.',
    options: [
      { zh: '太贵了！一百二十块可以吗？', pinyin: 'Tài guì le! Yìbǎi èrshí kuài kěyǐ ma?', es: '¡Muy caro! ¿120 yuanes?', en: 'Too expensive! Is 120 OK?', fr: 'Trop cher ! 120, ça va ?', pts: 3, fb: 'Contraoferta firme con número. Así se regatea en el mercado.' },
      { zh: '好的，我买。', pinyin: 'Hǎo de, wǒ mǎi.', es: 'Vale, lo compro.', en: 'OK, I\'ll buy it.', fr: 'D\'accord, je l\'achète.', pts: 0, fb: 'Nunca aceptes el primer precio: casi siempre está inflado.' },
      { zh: '便宜一点吧。', pinyin: 'Piányi yìdiǎn ba.', es: 'Un poco más barato, ¿no?', en: 'A bit cheaper, please.', fr: 'Un peu moins cher, allez.', pts: 2, fb: 'Bien, pero sin cifra dejas que él decida cuánto baja.' }
    ]},
  { ctx: 'El vendedor quiere saber cuánto vas a comprar.',
    zh: '量大的话可以便宜。你要多少？', pinyin: 'Liàng dà dehuà kěyǐ piányi. Nǐ yào duōshao?', es: 'Si es mucha cantidad, puede ser más barato. ¿Cuánto quiere?', en: 'With big quantities it can be cheaper. How many?', fr: 'En grande quantité, c\'est moins cher. Combien en voulez-vous ?',
    options: [
      { zh: '如果价格好，我可以要五百件。', pinyin: 'Rúguǒ jiàgé hǎo, wǒ kěyǐ yào wǔbǎi jiàn.', es: 'Si el precio es bueno, puedo llevar 500.', en: 'If the price is good, I can take 500.', fr: 'Si le prix est bon, je peux en prendre 500.', pts: 3, fb: 'Condicionas el volumen al precio: ¡tú tienes el control!' },
      { zh: '我要一件。', pinyin: 'Wǒ yào yí jiàn.', es: 'Quiero una.', en: 'I want one.', fr: 'J\'en veux une.', pts: 0, fb: 'Con una pieza no hay precio mayorista.' },
      { zh: '不知道。', pinyin: 'Bù zhīdào.', es: 'No sé.', en: 'I don\'t know.', fr: 'Je ne sais pas.', pts: 1, fb: 'Parece que no vienes en serio. Da una cantidad aproximada.' }
    ]},
  { ctx: 'El vendedor no quiere bajar más.',
    zh: '这已经是最低价了。', pinyin: 'Zhè yǐjīng shì zuì dī jià le.', es: 'Este ya es el precio más bajo.', en: 'This is already the lowest price.', fr: 'C\'est déjà le prix le plus bas.',
    options: [
      { zh: '别家更便宜，我再去看看。', pinyin: 'Bié jiā gèng piányi, wǒ zài qù kànkan.', es: 'En otro sitio es más barato, voy a mirar.', en: 'Others are cheaper, I\'ll look around.', fr: 'C\'est moins cher ailleurs, je vais voir.', pts: 3, fb: 'La amenaza de irte es tu mejor arma. Muchas veces te llaman de vuelta.' },
      { zh: '那好吧。', pinyin: 'Nà hǎo ba.', es: 'Bueno, vale.', en: 'Alright then.', fr: 'Bon, d\'accord.', pts: 1, fb: 'Aceptas sin probar. A veces sí es el mínimo, pero compruébalo.' },
      { zh: '你骗我！', pinyin: 'Nǐ piàn wǒ!', es: '¡Me estás engañando!', en: 'You\'re cheating me!', fr: 'Vous m\'arnaquez !', pts: 0, fb: 'Acusar hace perder la cara (面子). Rompe la relación.' }
    ]},
  { ctx: 'Te dicen el pedido mínimo.',
    zh: '起订量是五百件。', pinyin: 'Qǐdìngliàng shì wǔbǎi jiàn.', es: 'El pedido mínimo es de 500 piezas.', en: 'The MOQ is 500 pieces.', fr: 'Le minimum est de 500 pièces.',
    options: [
      { zh: '五百太多了，第一次可以一百件吗？', pinyin: 'Wǔbǎi tài duō le, dì yī cì kěyǐ yìbǎi jiàn ma?', es: '500 es mucho, ¿la primera vez pueden ser 100?', en: '500 is too many. For a first order, 100?', fr: '500, c\'est trop. Pour une première fois, 100 ?', pts: 3, fb: 'Pedir un mínimo menor para la primera compra es muy habitual.' },
      { zh: '好的，没问题。', pinyin: 'Hǎo de, méi wèntí.', es: 'Vale, sin problema.', en: 'OK, no problem.', fr: 'D\'accord, pas de problème.', pts: 1, fb: 'Si te sirve, bien; pero el MOQ casi siempre se negocia.' },
      { zh: '我不要了。', pinyin: 'Wǒ bú yào le.', es: 'Ya no lo quiero.', en: 'I don\'t want it anymore.', fr: 'Je n\'en veux plus.', pts: 0, fb: 'Te rindes demasiado pronto: ¡negocia!' }
    ]},
  { ctx: 'Te ofrecen descuento por pagar en efectivo.',
    zh: '现金付款可以打九五折。', pinyin: 'Xiànjīn fùkuǎn kěyǐ dǎ jiǔ wǔ zhé.', es: 'Pagando en efectivo, 5 % de descuento.', en: 'Paying cash gets 5% off.', fr: 'En espèces, 5 % de remise.',
    options: [
      { zh: '九折可以吗？', pinyin: 'Jiǔ zhé kěyǐ ma?', es: '¿Y un 10 % de descuento?', en: 'How about 10% off?', fr: 'Et 10 % de remise ?', pts: 3, fb: '九折 = pagas el 90 %. Pides el doble de descuento con naturalidad.' },
      { zh: '九五折是什么意思？', pinyin: 'Jiǔ wǔ zhé shì shénme yìsi?', es: '¿Qué significa 九五折?', en: 'What does 九五折 mean?', fr: 'Que veut dire 九五折 ?', pts: 1, fb: 'Pregunta válida… pero ya lo sabes: 95 % del precio = 5 % menos.' },
      { zh: '打五折吧！', pinyin: 'Dǎ wǔ zhé ba!', es: '¡Hazme 50 % de descuento!', en: 'Give me 50% off!', fr: 'Faites-moi 50 % !', pts: 0, fb: '五折 = 50 %. Irreal: pierdes credibilidad.' }
    ]},
  { ctx: 'Quieres una muestra antes del pedido.',
    zh: '样品要收费，一百块。', pinyin: 'Yàngpǐn yào shōufèi, yìbǎi kuài.', es: 'La muestra se cobra: 100 yuanes.', en: 'Samples are charged: 100 yuan.', fr: 'L\'échantillon est payant : 100 yuans.',
    options: [
      { zh: '下大货的时候可以退样品费吗？', pinyin: 'Xià dàhuò de shíhou kěyǐ tuì yàngpǐnfèi ma?', es: '¿Me devuelven el costo de la muestra cuando haga el pedido grande?', en: 'Can the sample fee be refunded with the bulk order?', fr: 'Les frais d\'échantillon sont remboursés avec la grosse commande ?', pts: 3, fb: 'Práctica muy común: el costo de la muestra se descuenta del pedido.' },
      { zh: '样品为什么这么贵？', pinyin: 'Yàngpǐn wèishénme zhème guì?', es: '¿Por qué es tan cara la muestra?', en: 'Why is the sample so expensive?', fr: 'Pourquoi l\'échantillon est si cher ?', pts: 2, fb: 'Bien cuestionar, pero mejor proponer una solución.' },
      { zh: '那我不要样品了。', pinyin: 'Nà wǒ bú yào yàngpǐn le.', es: 'Entonces no quiero muestra.', en: 'Then I don\'t want a sample.', fr: 'Alors je ne veux pas d\'échantillon.', pts: 0, fb: 'Ahorrar en la muestra puede costarte un pedido entero de mala calidad.' }
    ]},
  { ctx: 'Hablan de la forma de pago.',
    zh: '要先付全款。', pinyin: 'Yào xiān fù quánkuǎn.', es: 'Hay que pagar todo por adelantado.', en: 'Full payment upfront.', fr: 'Il faut tout payer d\'avance.',
    options: [
      { zh: '我们先付三成定金，发货前付尾款。', pinyin: 'Wǒmen xiān fù sān chéng dìngjīn, fāhuò qián fù wěikuǎn.', es: 'Pagamos un 30 % de depósito y el resto antes del envío.', en: 'We pay a 30% deposit and the balance before shipping.', fr: 'On paie 30 % d\'acompte et le solde avant l\'expédition.', pts: 3, fb: 'El estándar del comercio: 30/70. Te protege.' },
      { zh: '好的，我现在付。', pinyin: 'Hǎo de, wǒ xiànzài fù.', es: 'Vale, pago ahora.', en: 'OK, I\'ll pay now.', fr: 'D\'accord, je paie maintenant.', pts: 0, fb: 'Pagar el 100 % por adelantado a un proveedor nuevo es arriesgado.' },
      { zh: '可以货到付款吗？', pinyin: 'Kěyǐ huò dào fùkuǎn ma?', es: '¿Puedo pagar contra entrega?', en: 'Can I pay on delivery?', fr: 'Je peux payer à la livraison ?', pts: 1, fb: 'Poco realista para exportación con un proveedor nuevo.' }
    ]},
  { ctx: 'El precio no incluye transporte.',
    zh: '这个价格不包运费。', pinyin: 'Zhège jiàgé bù bāo yùnfèi.', es: 'Este precio no incluye el transporte.', en: 'This price doesn\'t include shipping.', fr: 'Ce prix n\'inclut pas le transport.',
    options: [
      { zh: '能帮我送到货代仓库吗？', pinyin: 'Néng bāng wǒ sòng dào huòdài cāngkù ma?', es: '¿Me lo pueden llevar al almacén de mi agente de carga?', en: 'Can you deliver to my forwarder\'s warehouse?', fr: 'Vous pouvez livrer à l\'entrepôt de mon transitaire ?', pts: 3, fb: 'La entrega local en Cantón suele ser gratis o muy barata. ¡Pídela!' },
      { zh: '运费多少？', pinyin: 'Yùnfèi duōshao?', es: '¿Cuánto es el flete?', en: 'How much is shipping?', fr: 'Combien le transport ?', pts: 2, fb: 'Buena pregunta; aún mejor pedir entrega gratis al agente.' },
      { zh: '哦。', pinyin: 'Ó.', es: 'Ah.', en: 'Oh.', fr: 'Ah.', pts: 0, fb: 'Pierdes la oportunidad de negociar el transporte.' }
    ]},
  { ctx: 'Última oferta del vendedor.',
    zh: '八十块，不能再少了。', pinyin: 'Bāshí kuài, bù néng zài shǎo le.', es: '80 yuanes, no puedo bajar más.', en: '80 yuan, can\'t go any lower.', fr: '80 yuans, je ne peux pas baisser plus.',
    options: [
      { zh: '七十五，我今天就下单。', pinyin: 'Qīshíwǔ, wǒ jīntiān jiù xià dān.', es: '75 y hago el pedido hoy mismo.', en: '75 and I\'ll order today.', fr: '75 et je commande aujourd\'hui.', pts: 3, fb: 'Cerrar rápido a cambio de un último descuento: muy eficaz.' },
      { zh: '八十太贵了，五十！', pinyin: 'Bāshí tài guì le, wǔshí!', es: '80 es caro, ¡50!', en: '80 is too much, 50!', fr: '80, c\'est trop, 50 !', pts: 1, fb: 'Demasiado agresivo en la recta final: puedes romper el trato.' },
      { zh: '好吧。', pinyin: 'Hǎo ba.', es: 'Bueno.', en: 'Alright.', fr: 'Bon.', pts: 1, fb: 'Aceptable, pero quedaba un pequeño margen.' }
    ]},
  { ctx: 'Comparas precios entre puestos.',
    zh: '我们的质量比别家好。', pinyin: 'Wǒmen de zhìliàng bǐ bié jiā hǎo.', es: 'Nuestra calidad es mejor que la de otros.', en: 'Our quality is better than others.', fr: 'Notre qualité est meilleure que les autres.',
    options: [
      { zh: '可以看看样品吗？', pinyin: 'Kěyǐ kànkan yàngpǐn ma?', es: '¿Puedo ver una muestra?', en: 'Can I see a sample?', fr: 'Je peux voir un échantillon ?', pts: 3, fb: '“Ver para creer”: pide pruebas, no promesas.' },
      { zh: '真的吗？那我买一千件！', pinyin: 'Zhēn de ma? Nà wǒ mǎi yìqiān jiàn!', es: '¿En serio? ¡Entonces compro 1000!', en: 'Really? Then I\'ll buy 1,000!', fr: 'Vraiment ? Alors j\'en achète 1 000 !', pts: 0, fb: 'Todo vendedor dice que su calidad es la mejor. Compruébalo primero.' },
      { zh: '质量怎么样？', pinyin: 'Zhìliàng zěnmeyàng?', es: '¿Qué tal la calidad?', en: 'How\'s the quality?', fr: 'La qualité est comment ?', pts: 1, fb: 'Te lo acaba de decir… pide verla.' }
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
  id: 'inicial', title: 'Caracteres para comerciar',
  words: [
    { zh: '一', pinyin: 'yī', es: 'uno', en: 'one', fr: 'un', chars: [
      { c: '一', pinyin: 'yī', n: 1, o: 'Un solo trazo horizontal (横), de izquierda a derecha.' } ] },
    { zh: '二', pinyin: 'èr', es: 'dos', en: 'two', fr: 'deux', chars: [
      { c: '二', pinyin: 'èr', n: 2, o: 'Dos horizontales de arriba abajo: arriba corto, abajo más largo.' } ] },
    { zh: '三', pinyin: 'sān', es: 'tres', en: 'three', fr: 'trois', chars: [
      { c: '三', pinyin: 'sān', n: 3, o: 'Tres horizontales de arriba abajo; la del medio es la más corta y la de abajo la más larga.' } ] },
    { zh: '四', pinyin: 'sì', es: 'cuatro', en: 'four', fr: 'quatre', chars: [
      { c: '四', pinyin: 'sì', n: 5, o: 'Vertical izquierda, horizontal-doblada (横折), diagonal (撇) y vertical-curva (竖弯) dentro, y la horizontal de cierre al final.' } ] },
    { zh: '五', pinyin: 'wǔ', es: 'cinco', en: 'five', fr: 'cinq', chars: [
      { c: '五', pinyin: 'wǔ', n: 4, o: 'Horizontal arriba, vertical, horizontal-doblada (横折) y la horizontal larga de abajo.' } ] },
    { zh: '六', pinyin: 'liù', es: 'seis', en: 'six', fr: 'six', chars: [
      { c: '六', pinyin: 'liù', n: 4, o: 'Punto arriba, horizontal, diagonal izquierda (撇) y punto derecho.' } ] },
    { zh: '七', pinyin: 'qī', es: 'siete', en: 'seven', fr: 'sept', chars: [
      { c: '七', pinyin: 'qī', n: 2, o: 'Horizontal ligeramente ascendente y luego vertical que se curva a la derecha con gancho (竖弯钩).' } ] },
    { zh: '八', pinyin: 'bā', es: 'ocho', en: 'eight', fr: 'huit', chars: [
      { c: '八', pinyin: 'bā', n: 2, o: 'Diagonal izquierda (撇) y diagonal derecha (捺).' } ] },
    { zh: '九', pinyin: 'jiǔ', es: 'nueve', en: 'nine', fr: 'neuf', chars: [
      { c: '九', pinyin: 'jiǔ', n: 2, o: 'Diagonal larga (撇) y luego horizontal que se dobla hacia abajo con gancho (横折弯钩).' } ] },
    { zh: '十', pinyin: 'shí', es: 'diez', en: 'ten', fr: 'dix', chars: [
      { c: '十', pinyin: 'shí', n: 2, o: 'Primero la horizontal, después la vertical que la cruza.' } ] },
    { zh: '百', pinyin: 'bǎi', es: 'cien', en: 'hundred', fr: 'cent', chars: [
      { c: '百', pinyin: 'bǎi', n: 6, o: 'Horizontal arriba, diagonal corta (撇) y debajo 日: vertical, horizontal-doblada, horizontal del medio y horizontal de cierre.' } ] },
    { zh: '千', pinyin: 'qiān', es: 'mil', en: 'thousand', fr: 'mille', chars: [
      { c: '千', pinyin: 'qiān', n: 3, o: 'Diagonal corta arriba (撇), horizontal y vertical larga.' } ] },
    { zh: '万', pinyin: 'wàn', es: 'diez mil', en: 'ten thousand', fr: 'dix mille', chars: [
      { c: '万', pinyin: 'wàn', n: 3, o: 'Horizontal, horizontal-doblada con gancho (横折钩) y diagonal izquierda (撇).' } ] },
    { zh: '多少钱', pinyin: 'duōshao qián', es: '¿cuánto cuesta?', en: 'how much?', fr: 'combien ?', chars: [
      { c: '多', pinyin: 'duō', n: 6, o: 'Dos 夕 iguales, uno encima del otro. Cada uno: diagonal (撇), horizontal-diagonal (横撇) y punto.' },
      { c: '少', pinyin: 'shǎo', n: 4, o: 'Vertical central, punto izquierdo, punto derecho y la diagonal larga de abajo (撇).' },
      { c: '钱', pinyin: 'qián', n: 10, o: 'Izquierda 钅 (5): diagonal, tres horizontales cortas y vertical con subida. Derecha 戋 (5): dos horizontales, diagonal larga con gancho, diagonal (撇) y punto.' } ] },
    { zh: '价', pinyin: 'jià', es: 'precio', en: 'price', fr: 'prix', chars: [
      { c: '价', pinyin: 'jià', n: 6, o: 'Radical 亻 (diagonal y vertical) y luego 介: diagonal izquierda, diagonal derecha, diagonal corta y vertical.' } ] },
    { zh: '贵', pinyin: 'guì', es: 'caro', en: 'expensive', fr: 'cher', chars: [
      { c: '贵', pinyin: 'guì', n: 9, o: 'Arriba: vertical, horizontal-doblada, horizontal y vertical que atraviesa. Horizontal larga. Abajo 贝: vertical, horizontal-doblada, diagonal y punto.' } ] },
    { zh: '便宜', pinyin: 'piányi', es: 'barato', en: 'cheap', fr: 'bon marché', chars: [
      { c: '便', pinyin: 'pián', n: 9, o: 'Radical 亻 (2) y luego 更 (7): horizontal, vertical, horizontal-doblada, dos horizontales, diagonal larga y diagonal derecha final.' },
      { c: '宜', pinyin: 'yi', n: 8, o: 'Techo 宀 (punto, punto, horizontal con gancho) y debajo 且: vertical, horizontal-doblada, dos horizontales y la base al final.' } ] },
    { zh: '码', pinyin: 'mǎ', es: 'talla / número', en: 'size / number', fr: 'taille / numéro', chars: [
      { c: '码', pinyin: 'mǎ', n: 8, o: 'Izquierda 石 (5): horizontal, diagonal, y debajo un 口. Derecha 马 (3): horizontal-doblada, vertical-doblada-doblada con gancho y horizontal ascendente.' } ] },
    { zh: '色', pinyin: 'sè', es: 'color', en: 'color', fr: 'couleur', chars: [
      { c: '色', pinyin: 'sè', n: 6, o: 'Arriba ⺈: diagonal y horizontal-diagonal. Debajo 巴: horizontal-doblada, vertical, horizontal y vertical-curva con gancho.' } ] },
    { zh: '件', pinyin: 'jiàn', es: 'pieza (clasificador de prendas)', en: 'piece (measure word for clothes)', fr: 'pièce (classificateur des vêtements)', chars: [
      { c: '件', pinyin: 'jiàn', n: 6, o: 'Radical 亻 (2) y luego 牛: diagonal, dos horizontales y la vertical larga.' } ] },
    { zh: '条', pinyin: 'tiáo', es: 'clasificador de cosas largas (pantalones)', en: 'measure word for long things', fr: 'classificateur des objets longs', chars: [
      { c: '条', pinyin: 'tiáo', n: 7, o: 'Arriba 夂: diagonal, horizontal-diagonal y diagonal derecha. Abajo: horizontal, vertical, diagonal izquierda y punto.' } ] },
    { zh: '发货', pinyin: 'fāhuò', es: 'enviar la mercancía', en: 'to ship goods', fr: 'expédier', chars: [
      { c: '发', pinyin: 'fā', n: 5, o: 'Toca ▶ Animar para ver el orden exacto de sus 5 trazos.' },
      { c: '货', pinyin: 'huò', n: 8, o: 'Arriba 化: 亻 (diagonal y vertical) y 匕 (diagonal y vertical-curva con gancho). Abajo 贝: vertical, horizontal-doblada, diagonal y punto.' } ] },
    { zh: '好', pinyin: 'hǎo', es: 'bien / bueno', en: 'good', fr: 'bien / bon', chars: [
      { c: '好', pinyin: 'hǎo', n: 6, o: 'Izquierda 女: trazo en “く”, diagonal y horizontal ascendente. Derecha 子: horizontal-diagonal, vertical con gancho y horizontal larga.' } ] },
    { zh: '不', pinyin: 'bù', es: 'no', en: 'not / no', fr: 'ne… pas / non', chars: [
      { c: '不', pinyin: 'bù', n: 4, o: 'Horizontal, diagonal izquierda (撇), vertical y punto a la derecha.' } ] },
    { zh: '要', pinyin: 'yào', es: 'querer / necesitar', en: 'to want', fr: 'vouloir', chars: [
      { c: '要', pinyin: 'yào', n: 9, o: 'Arriba 覀 (6): horizontal, vertical, horizontal-doblada, dos verticales y horizontal. Abajo 女 (3): trazo en “く”, diagonal y horizontal.' } ] },
    { zh: '我', pinyin: 'wǒ', es: 'yo', en: 'I / me', fr: 'je / moi', chars: [
      { c: '我', pinyin: 'wǒ', n: 7, o: 'Diagonal corta arriba, horizontal, vertical con gancho, trazo ascendente, diagonal larga con gancho (斜钩), diagonal corta y punto arriba a la derecha.' } ] },
    { zh: '这个', pinyin: 'zhège', es: 'este / esto', en: 'this (one)', fr: 'ce / ceci', chars: [
      { c: '这', pinyin: 'zhè', n: 7, o: 'Primero 文: punto, horizontal, diagonal izquierda y diagonal derecha. Al final 辶: punto, zigzag y la base ondulada. ¡辶 siempre va al final!' },
      { c: '个', pinyin: 'gè', n: 3, o: 'Diagonal izquierda y diagonal derecha formando un techo; al final la vertical central.' } ] },
    { zh: '太贵了', pinyin: 'tài guì le', es: 'demasiado caro', en: 'too expensive', fr: 'trop cher', chars: [
      { c: '太', pinyin: 'tài', n: 4, o: 'Como 大 (horizontal, diagonal izquierda, diagonal derecha) y al final el punto de abajo.' },
      { c: '贵', pinyin: 'guì', n: 9, o: 'Arriba: vertical, horizontal-doblada, horizontal y vertical. Horizontal larga. Abajo 贝: vertical, horizontal-doblada, diagonal y punto.' },
      { c: '了', pinyin: 'le', n: 2, o: 'Horizontal que gira en diagonal (横撇, como “フ”) y vertical con gancho (竖钩).' } ] },
    { zh: '你好', pinyin: 'nǐ hǎo', es: 'hola', en: 'hello', fr: 'bonjour', chars: [
      { c: '你', pinyin: 'nǐ', n: 7, o: 'Radical 亻 (2) y luego 尔: diagonal, horizontal con gancho, vertical con gancho, trazo izquierdo y punto derecho.' },
      { c: '好', pinyin: 'hǎo', n: 6, o: 'Izquierda 女: trazo en “く”, diagonal y horizontal ascendente. Derecha 子: horizontal-diagonal, vertical con gancho y horizontal larga.' } ] }
  ]
}
],

/* ------------------------------------------------------------------ */
/*  ESCRIBIR (vista ✍️ Escribir con hanzi-writer: animación y práctica) */
/*  { zh, pinyin, es, g:'grupo' } — una palabra puede tener varios      */
/*  caracteres; se practican uno tras otro.                            */
/* ------------------------------------------------------------------ */
escribir: [
  { g: 'Números', zh: '一', pinyin: 'yī', es: 'uno' },
  { g: 'Números', zh: '二', pinyin: 'èr', es: 'dos' },
  { g: 'Números', zh: '三', pinyin: 'sān', es: 'tres' },
  { g: 'Números', zh: '四', pinyin: 'sì', es: 'cuatro' },
  { g: 'Números', zh: '五', pinyin: 'wǔ', es: 'cinco' },
  { g: 'Números', zh: '六', pinyin: 'liù', es: 'seis' },
  { g: 'Números', zh: '七', pinyin: 'qī', es: 'siete' },
  { g: 'Números', zh: '八', pinyin: 'bā', es: 'ocho' },
  { g: 'Números', zh: '九', pinyin: 'jiǔ', es: 'nueve' },
  { g: 'Números', zh: '十', pinyin: 'shí', es: 'diez' },
  { g: 'Números', zh: '百', pinyin: 'bǎi', es: 'cien' },
  { g: 'Números', zh: '千', pinyin: 'qiān', es: 'mil' },
  { g: 'Números', zh: '万', pinyin: 'wàn', es: 'diez mil' },
  { g: 'Precio', zh: '多少钱', pinyin: 'duōshao qián', es: '¿cuánto cuesta?' },
  { g: 'Precio', zh: '价', pinyin: 'jià', es: 'precio' },
  { g: 'Precio', zh: '贵', pinyin: 'guì', es: 'caro' },
  { g: 'Precio', zh: '便宜', pinyin: 'piányi', es: 'barato' },
  { g: 'Producto', zh: '码', pinyin: 'mǎ', es: 'talla / código' },
  { g: 'Producto', zh: '色', pinyin: 'sè', es: 'color' },
  { g: 'Producto', zh: '件', pinyin: 'jiàn', es: 'pieza (clasificador de prendas)' },
  { g: 'Producto', zh: '条', pinyin: 'tiáo', es: 'clasificador de cosas largas (pantalones)' },
  { g: 'Básicas', zh: '好', pinyin: 'hǎo', es: 'bien / bueno' },
  { g: 'Básicas', zh: '不', pinyin: 'bù', es: 'no' },
  { g: 'Básicas', zh: '要', pinyin: 'yào', es: 'querer' },
  { g: 'Básicas', zh: '我', pinyin: 'wǒ', es: 'yo' },
  { g: 'Básicas', zh: '这个', pinyin: 'zhège', es: 'este / esto' },
  { g: 'Básicas', zh: '你好', pinyin: 'nǐ hǎo', es: 'hola' }
]
};
