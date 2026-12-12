const pptxgen = require("pptxgenjs");
const path = require("path");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/eee6e6d3-83fa-41ca-a95f-7612c23aeba9_d550f23d-03df-466d-a06c-a00e5684c41b/pptx/scripts/apply_theme.js");
const IMG = path.join(__dirname, "img");
const PH = "/tmp/claude-0/-home-user-remgo696/370e79e3-6fcd-5762-8001-28b1f6ee87bb/images";
const sharp = require("sharp");
const React = require("react");
const RDS = require("react-dom/server");
const fa = require("react-icons/fa");

const THEME = { name: "UPC Sensores", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: "1B1E23", lt1: "FFFFFF", dk2: "3A4048", lt2: "F3F4F6", accent1: "D6001C", accent2: "5A6470",
            accent3: "1F8A5B", accent4: "E8A317", accent5: "2B6CB0", accent6: "8A94A0", hlink: "2B6CB0", folHlink: "6B46C1" } };

async function icon(Comp, color = "#FFFFFF") {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
const imgSize = (f) => { const m = require("child_process").execSync(`python3 -c "from PIL import Image;print(*Image.open('${f}').size)"`).toString().trim().split(" ").map(Number); return m; };

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "Planta enfrascadora de frejol automatizada con PLC";
  const C = pres.SchemeColor;
  const FOOT = "Sensores y Acondicionadores · Trabajo Final · NRC 8522";

  pres.defineSlideMaster({ title: "PORTADA", background: { color: THEME.colors.dk1 }, objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.55, w: 8.8, h: 1.2, fontFace: "Cambria", fontSize: 32, bold: true, color: C.background1, valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "sub", type: "body", x: 0.6, y: 2.8, w: 8.8, h: 0.5, fontSize: 14, italic: true, color: C.accent6, margin: 0 }, text: "" } } ] });
  pres.defineSlideMaster({ title: "CONTENIDO", background: { color: THEME.colors.lt1 }, objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9, h: 0.65, fontFace: "Cambria", fontSize: 26, bold: true, color: C.text1, align: "center", margin: 0 }, text: "" } },
    { text: { text: FOOT, options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontSize: 9, color: C.accent6, margin: 0 } } } ],
    slideNumber: { x: 9.0, y: 5.25, w: 0.5, h: 0.25, fontSize: 9, color: THEME.colors.accent6, align: "right" } });
  pres.defineSlideMaster({ title: "OSCURO", background: { color: THEME.colors.dk1 }, objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9, h: 0.65, fontFace: "Cambria", fontSize: 26, bold: true, color: C.background1, align: "center", margin: 0 }, text: "" } } ],
    slideNumber: { x: 9.0, y: 5.25, w: 0.5, h: 0.25, fontSize: 9, color: THEME.colors.accent6, align: "right" } });

  const T = (s, t) => s.addText(t, { placeholder: "title" });
  const card = (s, x, y, w, h, name) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: name });
  const circle = async (s, x, y, d, Ic, col, name) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: col }, line: { color: col }, objectName: name });
    s.addImage({ data: await icon(Ic), x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5, altText: name });
  };
  const num = (s, x, y, n, col = C.accent1) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: 0.34, h: 0.34, fill: { color: col }, line: { color: col } });
    s.addText(String(n), { x, y, w: 0.34, h: 0.34, fontSize: 12, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };
  const fitImg = (s, f, x, y, w, h, alt) => {
    const [iw, ih] = imgSize(f); let ww = w, hh = w * ih / iw;
    if (hh > h) { hh = h; ww = h * iw / ih; }
    s.addImage({ path: f, x: x + (w - ww) / 2, y: y + (h - hh) / 2, w: ww, h: hh, altText: alt });
  };

  // ============ SECCIÓN 1 — Oscar
  pres.addSection({ title: "1. Objetivos" });
  let s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "1. Objetivos" });
  s.addImage({ path: path.join(IMG, "logo.png"), x: 0.6, y: 0.5, w: 0.6, h: 0.6, altText: "Logo de la UPC" });
  T(s, "Planta enfrascadora de frejol automatizada con PLC");
  s.addText("Dosificación por peso, colocación de tapa y sellado · PLC Siemens S7-1200", { placeholder: "sub" });
  s.addText("Altamirano Almeyda, Oscar Fabian\nBellido Puchuri, Joseph Gianfranco\nDiaz Malca, David Vladimir\nMontes Ricaldi, Andriy Percy",
    { x: 0.6, y: 3.65, w: 4.5, h: 1.2, fontSize: 12, color: C.background1, margin: 0, valign: "top", isTextBox: true });
  s.addText("1AEL0258 Sensores y Acondicionadores\nProf. Moisés Ricardo Gutiérrez Chávez\nNRC 8522 · Diciembre 2026",
    { x: 5.4, y: 3.65, w: 4.0, h: 1.0, fontSize: 11, color: C.accent6, align: "right", margin: 0, valign: "top", isTextBox: true });
  s.addNotes("Expone: Oscar\n\nBuenos días, profesor. Somos Oscar Altamirano, Joseph Bellido, David Diaz y Andriy Montes, y vamos a presentar nuestro trabajo final de Sensores y Acondicionadores: una planta piloto que llena frascos de vidrio con frejol por peso, les coloca la tapa y la sella a presión, controlada con un PLC Siemens S7-1200. Yo empiezo con los objetivos del curso y del proyecto.");

  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "1. Objetivos" });
  T(s, "Objetivos generales del curso");
  const curso = [[fa.FaRulerCombined, "Seleccionar sensores", "Comparar rango, exactitud, precisión y sensibilidad de distintos fabricantes"],
                 [fa.FaWaveSquare, "Acondicionar señales", "Escalar y llevar la señal del sensor a un valor que el controlador entienda"],
                 [fa.FaCogs, "Integrar actuadores", "Elegir motores, servos y preactuadores y comprobar que el par alcanza"],
                 [fa.FaMicrochip, "Programar el PLC", "Resolver el automatismo en diagrama de escalera y probarlo en TIA Portal"]];
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + (i % 2) * 4.6, y = 1.2 + Math.floor(i / 2) * 1.35;
    card(s, x, y, 4.4, 1.2, "tarjeta curso " + (i + 1));
    await circle(s, x + 0.2, y + 0.3, 0.6, curso[i][0], C.accent1, "icono curso " + (i + 1));
    s.addText(curso[i][1], { x: x + 1.0, y: y + 0.18, w: 3.2, h: 0.35, fontSize: 15, bold: true, color: C.text1, margin: 0, isTextBox: true });
    s.addText(curso[i][2], { x: x + 1.0, y: y + 0.52, w: 3.2, h: 0.6, fontSize: 12, color: C.text2, margin: 0, valign: "top", isTextBox: true });
  }
  s.addText([{ text: "Competencia ABET-6: ", options: { bold: true, color: C.accent1 } },
             { text: "desarrollar y realizar experimentos, implementando un sistema innovador en un proceso automatizado con sensores, actuadores y PLC.", options: { color: C.text1 } }],
    { x: 0.5, y: 4.0, w: 9, h: 0.6, fontSize: 13, margin: 0, isTextBox: true });
  s.addNotes("Expone: Oscar\n\nEl curso tiene cuatro objetivos que guiaron todo el proyecto. Primero, seleccionar sensores comparando rango, exactitud, precisión y sensibilidad. Segundo, acondicionar la señal para que el controlador la entienda. Tercero, integrar los actuadores y comprobar que tienen el par suficiente. Y cuarto, programar el PLC en diagrama de escalera. Todo esto se evalúa con la competencia ABET 6: desarrollar experimentos implementando un sistema innovador en un proceso automatizado.");

  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "1. Objetivos" });
  T(s, "Objetivo del proyecto");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.15, w: 9, h: 1.15, rectRadius: 0.08, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: "objetivo general" });
  s.addText("Diseñar e implementar una planta piloto autónoma que dosifique por peso, tape y selle frascos de vidrio con frejol, integrando sensores, actuadores y un PLC para superar la falta de precisión y repetibilidad del envasado manual.",
    { x: 0.8, y: 1.2, w: 8.4, h: 1.05, fontSize: 15, italic: true, color: C.background1, margin: 0, valign: "middle", isTextBox: true });
  const esp = ["Definir las variables a medir: presencia del frasco y peso", "Seleccionar sensores y acondicionadores de señal",
               "Seleccionar actuadores y preactuadores", "Diseñar la lógica del PLC con sus enclavamientos",
               "Elaborar planos, diagramas y cronograma", "Construir el prototipo y verificar su funcionamiento"];
  for (let i = 0; i < 6; i++) {
    const x = 0.5 + (i % 2) * 4.6, y = 2.6 + Math.floor(i / 2) * 0.68;
    num(s, x, y, i + 1);
    s.addText(esp[i], { x: x + 0.5, y: y - 0.04, w: 3.9, h: 0.42, fontSize: 13, color: C.text1, margin: 0, valign: "middle", isTextBox: true });
  }
  s.addNotes("Expone: Oscar\n\nEl objetivo general del proyecto fue diseñar e implementar una planta piloto autónoma que llene frascos de frejol por peso, les ponga la tapa y la selle, integrando sensores, actuadores y un PLC. Para lograrlo nos planteamos seis objetivos específicos: definir las variables a medir, seleccionar los sensores, seleccionar los actuadores, diseñar la lógica del PLC, elaborar los planos y construir el prototipo para verificarlo. Ahora Joseph les explicará cómo es la planta y hasta dónde llegamos.");

  // ============ SECCIÓN 2 — Joseph
  pres.addSection({ title: "2. Planta y alcance" });
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "2. Planta y alcance" });
  T(s, "La planta en cinco zonas");
  fitImg(s, path.join(IMG, "pictorico.png"), 0.5, 1.05, 9, 3.15, "Diagrama pictórico de la planta");
  const zonas = [["Ingreso", "S1 · A2, A3"], ["Llenado", "S2, S5 · A4, A5"], ["Servido de tapa", "S3 · A6, A7"], ["Presionado", "S4 · A8, A9"], ["Salida", "A1 faja"]];
  zonas.forEach((z, i) => {
    const x = 0.5 + i * 1.84;
    card(s, x, 4.32, 1.72, 0.78, "zona " + z[0]);
    s.addText(z[0], { x: x + 0.1, y: 4.36, w: 1.52, h: 0.32, fontSize: 13, bold: true, color: C.accent1, margin: 0, isTextBox: true });
    s.addText(z[1], { x: x + 0.1, y: 4.68, w: 1.52, h: 0.32, fontSize: 11, color: C.text2, margin: 0, isTextBox: true });
  });
  s.addNotes("Expone: Joseph\n\nGracias, Oscar. La planta es una sola faja transportadora dividida en cinco zonas. En el ingreso, el sensor S1 y los topes A2 y A3 dejan pasar un frasco a la vez. En el llenado, el sensor S2 detecta el frasco, la tolva lo llena y la celda de carga S5 verifica el peso. Luego viene el servido de tapa con S3, el presionado con el martillo A8 y la salida. Todo lo controla el PLC S7-1200.");

  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "2. Planta y alcance" });
  T(s, "Alcance del proyecto");
  fitImg(s, path.join(PH, "31.jpg"), 0.5, 1.1, 2.6, 3.0, "Faja transportadora con el motor");
  fitImg(s, path.join(PH, "28.jpg"), 3.2, 1.1, 1.9, 3.0, "Tablero de control cableado");
  s.addText("Logrado", { x: 5.4, y: 1.1, w: 4.1, h: 0.35, fontSize: 15, bold: true, color: C.accent3, margin: 0, isTextBox: true });
  s.addText([{ text: "Mecánica en MDF cortada con láser: tolva, soportes, compuertas y caja de tapas", options: { bullet: true, breakLine: true } },
             { text: "Faja de 1 m con motorreductor y tablero con regletas cableadas", options: { bullet: true, breakLine: true } },
             { text: "Programa ladder de 7 networks probado en TIA Portal", options: { bullet: true } }],
    { x: 5.4, y: 1.45, w: 4.1, h: 1.45, fontSize: 13, color: C.text1, margin: 0, valign: "top", paraSpaceAfter: 4, isTextBox: true });
  s.addText("Por mejorar", { x: 5.4, y: 2.95, w: 4.1, h: 0.35, fontSize: 15, bold: true, color: C.accent4, margin: 0, isTextBox: true });
  s.addText([{ text: "Atiende un frasco a la vez, no las cinco zonas en paralelo", options: { bullet: true, breakLine: true } },
             { text: "Llena a 250 g brutos (incluye el frasco)", options: { bullet: true, breakLine: true } },
             { text: "Los servos dependen de un microcontrolador", options: { bullet: true } }],
    { x: 5.4, y: 3.3, w: 4.1, h: 1.3, fontSize: 13, color: C.text1, margin: 0, valign: "top", paraSpaceAfter: 4, isTextBox: true });
  s.addNotes("Expone: Joseph\n\nEste es el alcance que tuvo el proyecto. Logramos construir toda la parte mecánica en MDF cortado con láser: la tolva, los soportes, las compuertas y la caja de tapas. Montamos la faja de un metro con su motorreductor y cableamos el tablero con sus regletas, como se ve en las fotos. Y el programa ladder de siete networks quedó probado en TIA Portal. Lo que queda por mejorar: el programa atiende un frasco a la vez, llena a 250 gramos contando el peso del frasco y los servos se manejan desde un microcontrolador, porque las salidas del PLC son de relé.");

  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "2. Planta y alcance" });
  T(s, "Entradas y salidas del PLC S7-1200");
  const stats = [["5", "entradas digitales"], ["1", "entrada analógica"], ["7", "salidas de relé"]];
  stats.forEach((st, i) => {
    s.addText(st[0], { x: 0.5, y: 1.15 + i * 1.15, w: 1.2, h: 0.75, fontSize: 48, bold: true, color: C.accent1, fontFace: "Cambria", margin: 0, isTextBox: true });
    s.addText(st[1], { x: 1.7, y: 1.35 + i * 1.15, w: 1.7, h: 0.45, fontSize: 13, color: C.text2, margin: 0, isTextBox: true });
  });
  const hdr = (t) => ({ text: t, options: { bold: true, color: THEME.colors.lt1, fill: { color: THEME.colors.accent1 } } });
  const rows = [[hdr("Dirección"), hdr("Variable"), hdr("Función")],
    ["%I0.0 / %I0.1", "pull_arr / pull_stop", "Arranque y parada (STOP NC)"],
    ["%I0.2 – %I0.4", "s_capa1 – s_capa3", "Sensores capacitivos de frasco"],
    ["%IW64", "peso_in", "Celda de carga (0 – 5000 g)"],
    ["%Q0.0", "motor_faja", "Motor de la banda"],
    ["%Q0.1 / %Q0.2", "servo_tope1 / tolva", "Tope de ingreso y compuerta"],
    ["%Q0.3 – %Q0.5", "servo_baja_tapa, topes", "Servido de tapa"],
    ["%Q0.6", "tapa_presion", "Sellado a presión"]];
  s.addTable(rows, { x: 3.6, y: 1.15, w: 5.9, colW: [1.35, 1.95, 2.6], fontSize: 11, color: THEME.colors.dk1, border: { type: "solid", pt: 0.5, color: "D9DCE1" }, rowH: 0.42, valign: "middle" });
  s.addNotes("Expone: Joseph\n\nEl controlador es un S7-1200 con CPU 1214C. Usamos cinco entradas digitales: el arranque, la parada, que es un pulsador normalmente cerrado, y los tres sensores capacitivos que detectan el frasco. Una entrada analógica lee la celda de carga y la escalamos de 0 a 5000 gramos. Y siete salidas de relé: el motor de la banda, el tope de ingreso, la compuerta de la tolva, el servido de tapa con sus topes y la prensa de sellado. David les explicará ahora el programa ladder.");

  // ============ SECCIÓN 3 — David
  pres.addSection({ title: "3. Diagrama ladder" });
  const ladder = async (title, items, notes) => {
    const sl = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "3. Diagrama ladder" });
    T(sl, title);
    const n = items.length, gap = 0.3, w = (9 - gap * (n - 1)) / n;
    items.forEach((it, i) => {
      const x = 0.5 + i * (w + gap);
      card(sl, x, 1.1, w, 3.95, "network " + it[0]);
      num(sl, x + 0.15, 1.22, it[0]);
      sl.addText(it[1], { x: x + 0.6, y: 1.2, w: w - 0.7, h: 0.4, fontSize: 14, bold: true, color: C.text1, margin: 0, valign: "middle", isTextBox: true });
      fitImg(sl, path.join(IMG, it[2]), x + 0.15, 1.7, w - 0.3, n === 3 ? 1.75 : 2.15, "Captura de la network " + it[0]);
      sl.addText(it[3], { x: x + 0.15, y: n === 3 ? 3.55 : 3.95, w: w - 0.3, h: n === 3 ? 1.4 : 1.0, fontSize: 12, color: C.text2, margin: 0, valign: "top", isTextBox: true });
    });
    sl.addNotes(notes);
  };
  await ladder("Ladder: arranque y celda de carga", [
    [1, "Arranque y parada", "image19.jpeg", "pull_arr hace Set de motor_faja y de con_pri; pull_stop (NC) hace el Reset de ambos."],
    [2, "Celda de carga", "image22.jpeg", "NORM_X y SCALE_X pasan de 0 – 27648 a gramos; SUB calcula el peso neto con la tara."]],
    "Expone: David\n\nGracias, Joseph. El programa tiene siete networks. En la network 1, el pulsador de arranque activa con Set el motor de la banda y la marca con_pri, que indica que el sistema está en marcha. El pulsador de parada es normalmente cerrado: al presionarlo ejecuta el Reset de los dos. En la network 2 leemos la celda de carga: NORM_X convierte el valor entero de 0 a 27648 a una fracción, SCALE_X la lleva a gramos, y con la tara calculamos el peso neto. Todas las networks se habilitan con con_pri y no con el motor, porque el pesaje ocurre con la banda detenida.");
  await ladder("Ladder: paso del frasco y llenado", [
    [3, "Paso de un frasco", "image23.jpeg", "Cuando s_capa1 detecta un frasco, un TP de 1 s abre el tope y deja pasar uno solo."],
    [4, "Pesaje y llenado", "image25.jpeg", "Con s_capa2 la banda para, se toma la tara, se abre la tolva y se cierra al llegar a 250 g."]],
    "Expone: David\n\nEn la network 3, cuando el sensor s_capa1 detecta un frasco, un temporizador de pulso de un segundo abre el tope de entrada y deja pasar un solo frasco. La network 4 es la más importante: cuando s_capa2 detecta el frasco en la balanza, a los 0.5 segundos se detiene la banda, se registra la tara y al segundo se abre la tolva. El comparador vigila el peso y, cuando llega a 250 gramos, ejecuta el Reset de la tolva y la cierra.");
  await ladder("Ladder: traslado, tapa y sellado", [
    [5, "Traslado", "image26.jpeg", "Con la tolva cerrada, un TP de 0.5 s vuelve a arrancar la banda."],
    [6, "Colocación de tapa", "image27.jpeg", "Con s_capa3 se ordena bajar la tapa y se abren los topes 3 y 4; un TON de 1 s la regresa."],
    [7, "Sellado", "image28.jpeg", "Con la banda detenida se activa tapa_presion, que presiona la tapa."]],
    "Expone: David\n\nLas últimas tres networks completan el ciclo. En la network 5, apenas se cierra la tolva, un pulso de medio segundo vuelve a arrancar la banda y lleva el frasco a la zona de tapado. En la network 6, cuando s_capa3 detecta el frasco, el PLC le ordena al microcontrolador que baje la tapa y abre los topes 3 y 4; un temporizador de un segundo regresa el servo. Y en la network 7, con la banda detenida, se activa la prensa que sella la tapa. Andriy les presentará los resultados y las conclusiones.");

  // ============ SECCIÓN 4 — Andriy
  pres.addSection({ title: "4. Resultados y conclusiones" });
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "4. Resultados y conclusiones" });
  T(s, "Resultados del diseño y de las pruebas");
  const big = [["332 g/s", "caudal de la tolva"], ["± 5.8 g", "error de dosificación (norma OIML: ± 15 g)"], ["9.9 s", "ciclo por frasco"], ["6.1", "frascos por minuto"]];
  big.forEach((b, i) => {
    const x = 0.5 + i * 2.3;
    card(s, x, 1.15, 2.1, 1.65, "resultado " + (i + 1));
    s.addText(b[0], { x: x + 0.1, y: 1.25, w: 1.9, h: 0.75, fontSize: 30, bold: true, color: C.accent1, fontFace: "Cambria", align: "center", margin: 0, isTextBox: true });
    s.addText(b[1], { x: x + 0.15, y: 2.0, w: 1.8, h: 0.7, fontSize: 12, color: C.text2, align: "center", margin: 0, valign: "top", isTextBox: true });
  });
  const rows2 = [[hdr("Prueba en TIA Portal"), hdr("Lectura cruda"), hdr("Peso calculado"), hdr("Resultado")],
    ["Frasco vacío (tara)", "830", "150.1 g", "Peso neto = 0 g"],
    ["Frasco con frejol", "1660", "300.2 g", "La tolva se cierra (≥ 250 g)"]];
  s.addTable(rows2, { x: 0.5, y: 3.15, w: 9, colW: [2.4, 1.7, 1.9, 3.0], fontSize: 12, color: THEME.colors.dk1, border: { type: "solid", pt: 0.5, color: "D9DCE1" }, rowH: 0.42, valign: "middle" });
  s.addText("La escala es lineal: al duplicar la lectura cruda se duplica el peso (5000 / 27648 ≈ 0.18 g por unidad).",
    { x: 0.5, y: 4.55, w: 9, h: 0.4, fontSize: 12, italic: true, color: C.text2, margin: 0, isTextBox: true });
  s.addNotes("Expone: Andriy\n\nGracias, David. Estos son los resultados. Con la ventana de la tolva calculamos un caudal de 332 gramos por segundo y un error de dosificación de más o menos 5.8 gramos, muy por debajo de los 15 gramos que permite la norma OIML para 500 gramos. El ciclo es de 9.9 segundos por frasco, es decir, unos seis frascos por minuto. En las pruebas en TIA Portal, una lectura de 830 dio 150.1 gramos, que es la tara del frasco, y una lectura de 1660 dio 300.2 gramos y la tolva se cerró. Al duplicar la lectura se duplica el peso, así que la escala es lineal.");

  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "4. Resultados y conclusiones" });
  T(s, "Conclusiones");
  const concl = [[fa.FaBalanceScale, "Medición confiable", "NORM_X y SCALE_X llevaron la celda de carga a gramos sin errores de cálculo, y la tara permite obtener el peso neto."],
                 [fa.FaProjectDiagram, "Lógica por zonas", "Habilitar las networks con con_pri, y no con el motor, permitió pesar y llenar con la banda detenida."],
                 [fa.FaTools, "Prototipo construido", "La mecánica en MDF, la faja y el tablero cableado cumplen el diseño de cinco zonas."],
                 [fa.FaLightbulb, "Aprendizaje", "Las salidas de relé no generan PWM: los servos necesitan un microcontrolador o salidas de transistor."]];
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + (i % 2) * 4.6, y = 1.15 + Math.floor(i / 2) * 1.85;
    card(s, x, y, 4.4, 1.7, "conclusión " + (i + 1));
    await circle(s, x + 0.2, y + 0.25, 0.6, concl[i][0], C.text1, "icono conclusión " + (i + 1));
    s.addText(concl[i][1], { x: x + 1.0, y: y + 0.2, w: 3.25, h: 0.4, fontSize: 15, bold: true, color: C.text1, margin: 0, isTextBox: true });
    s.addText(concl[i][2], { x: x + 1.0, y: y + 0.6, w: 3.25, h: 1.0, fontSize: 12, color: C.text2, margin: 0, valign: "top", isTextBox: true });
  }
  s.addNotes("Expone: Andriy\n\nPara concluir. Primero, la medición de peso es confiable: con NORM_X y SCALE_X la celda de carga se lleva a gramos y con la tara se obtiene el peso neto. Segundo, habilitar las networks con la marca con_pri, y no con el motor, fue clave para pesar y llenar con la banda detenida. Tercero, construimos el prototipo con la mecánica en MDF, la faja y el tablero cableado. Y cuarto, aprendimos que las salidas de relé del PLC no generan PWM, por eso los servos necesitan un microcontrolador.");

  s = pres.addSlide({ masterName: "OSCURO", sectionTitle: "4. Resultados y conclusiones" });
  T(s, "Próximos pasos");
  const next = ["Comparar con peso_neto para llenar 250 g de frejol, sin contar el frasco",
                "Condicionar tapa_presion a s_capa3 y mover el servo de la tapa con un pulso TP",
                "Secuencias independientes por zona para atender varios frascos a la vez",
                "Calibrar la celda con pesas patrón y probar 10 frascos seguidos"];
  next.forEach((t, i) => {
    num(s, 1.2, 1.25 + i * 0.75, i + 1);
    s.addText(t, { x: 1.75, y: 1.2 + i * 0.75, w: 7.2, h: 0.45, fontSize: 15, color: C.background1, margin: 0, valign: "middle", isTextBox: true });
  });
  s.addText("Gracias · ¿Preguntas?", { x: 0.5, y: 4.6, w: 9, h: 0.45, fontSize: 16, italic: true, color: C.accent6, align: "right", margin: 0, isTextBox: true });
  s.addNotes("Expone: Andriy\n\nComo próximos pasos: cambiar el comparador para usar el peso neto y llenar 250 gramos de frejol sin contar el frasco; condicionar la prensa al sensor s_capa3 y mover el servo de la tapa con un pulso; separar las secuencias por zona para atender varios frascos a la vez; y calibrar la celda con pesas patrón probando diez frascos seguidos. Muchas gracias por su atención. Quedamos atentos a sus preguntas.");

  const out = path.join(__dirname, "TF_Sensores_Planta_Enfrascadora.pptx");
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok", out);
})();
