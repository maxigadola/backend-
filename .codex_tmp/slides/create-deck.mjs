import fs from "node:fs/promises";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const OUT = "C:/Users/CYMAX/Desktop/backend/presentacion-ecommerce-backend.pptx";
const TMP = "C:/Users/CYMAX/Desktop/backend/.codex_tmp/slides/output";

async function writeBlob(path, blob) {
  await fs.writeFile(path, new Uint8Array(await blob.arrayBuffer()));
}

function addText(slide, text, position, style = {}) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    position,
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 }
  });
  shape.text = text;
  shape.text.style = {
    fontSize: 22,
    color: "#111111",
    fontFace: "Arial",
    ...style
  };
  return shape;
}

function addTitle(slide, title, kicker = "") {
  if (kicker) {
    addText(slide, kicker.toUpperCase(), { left: 56, top: 38, width: 600, height: 30 }, {
      fontSize: 16,
      bold: true,
      color: "#3D8DFF"
    });
  }
  addText(slide, title, { left: 56, top: 78, width: 1120, height: 86 }, {
    fontSize: 42,
    bold: true
  });
  slide.shapes.add({
    geometry: "rect",
    position: { left: 56, top: 172, width: 1168, height: 2 },
    fill: "#B8BCC4",
    line: { style: "solid", fill: "#B8BCC4", width: 0 }
  });
}

function addPanel(slide, left, top, width, height) {
  return slide.shapes.add({
    geometry: "rect",
    position: { left, top, width, height },
    fill: "#EDEDED",
    line: { style: "solid", fill: "#D0D4DA", width: 1 }
  });
}

function addBullets(slide, items, left, top, width, lineHeight = 44) {
  items.forEach((item, index) => {
    addText(slide, `- ${item}`, { left, top: top + index * lineHeight, width, height: lineHeight }, {
      fontSize: 22
    });
  });
}

function addCode(slide, code, left, top, width, height) {
  addPanel(slide, left, top, width, height);
  addText(slide, code, { left: left + 22, top: top + 20, width: width - 44, height: height - 40 }, {
    fontSize: 16,
    fontFace: "Consolas",
    color: "#111111"
  });
}

function addFooter(slide, number) {
  addText(slide, `Ecommerce Backend Final | ${number}`, { left: 1010, top: 668, width: 214, height: 24 }, {
    fontSize: 14,
    color: "#666666"
  });
}

const deck = Presentation.create({ slideSize: { width: 1280, height: 720 } });

{
  const slide = deck.slides.add();
  slide.background.fill = "#FFFFFF";
  addText(slide, "Ecommerce Backend Final", { left: 56, top: 118, width: 900, height: 90 }, {
    fontSize: 58,
    bold: true
  });
  addText(slide, "API REST con Express, MongoDB, Mongoose, Handlebars y WebSockets", { left: 56, top: 230, width: 760, height: 84 }, {
    fontSize: 28,
    color: "#333333"
  });
  addPanel(slide, 56, 410, 1120, 116);
  addText(slide, "Objetivo: validar una aplicacion funcional para administrar productos y carritos, con persistencia real y vistas navegables.", { left: 86, top: 438, width: 1060, height: 58 }, {
    fontSize: 24
  });
  addFooter(slide, 1);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "El proyecto resuelve la base operativa de un ecommerce", "Definicion");
  addBullets(slide, [
    "Problema: centralizar productos, carritos y consultas desde una API consistente.",
    "Publico objetivo: evaluadores, estudiantes y administradores de una tienda basica.",
    "Funciones: CRUD de productos, carritos, paginacion, filtros, ordenamiento y vistas.",
    "Resultado: servidor modular ejecutandose en el puerto 8080."
  ], 84, 228, 1040, 54);
  addFooter(slide, 2);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "La arquitectura separa rutas, logica, persistencia y vistas", "Estructura");
  addCode(slide, `src/
  app.js
  config/db.config.js
  controllers/
  dao/
    mongo/
    filesystem/
  middlewares/
  models/
  routes/
  views/
  public/`, 76, 218, 380, 390);
  addBullets(slide, [
    "Express Router organiza /api/products, /api/carts y vistas.",
    "Controllers concentran el manejo async/await y respuestas JSON.",
    "DAOs encapsulan MongoDB y preservan FileSystem.",
    "Middlewares validan ObjectId y centralizan errores."
  ], 530, 238, 610, 58);
  addFooter(slide, 3);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "Los modelos Mongoose representan products y carts", "Persistencia");
  addCode(slide, `Product
title, description, code,
price, status, stock,
category, thumbnails

Cart
products: [{
  product: ObjectId ref Product,
  quantity: Number
}]`, 76, 222, 520, 330);
  addBullets(slide, [
    "Base de datos: ecommerce.",
    "Colecciones: products y carts.",
    "El carrito usa referencias a productos.",
    "GET /api/carts/:cid aplica populate para traer el detalle completo."
  ], 670, 238, 500, 58);
  addFooter(slide, 4);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "Productos incluye CRUD, paginacion, filtros y orden por precio", "Endpoints");
  addCode(slide, `GET    /api/products
GET    /api/products/:pid
POST   /api/products
PUT    /api/products/:pid
DELETE /api/products/:pid

Query params:
limit=10&page=1
query=categoria|disponible
sort=asc|desc`, 76, 220, 510, 360);
  addText(slide, `Respuesta paginada:
status, payload, totalPages,
prevPage, nextPage, page,
hasPrevPage, hasNextPage,
prevLink, nextLink`, { left: 675, top: 250, width: 470, height: 210 }, {
    fontSize: 24
  });
  addFooter(slide, 5);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "Carritos cubre alta, consulta, cantidades y vaciado", "Endpoints");
  addCode(slide, `POST   /api/carts
GET    /api/carts/:cid
POST   /api/carts/:cid/products/:pid
DELETE /api/carts/:cid/products/:pid
PUT    /api/carts/:cid
PUT    /api/carts/:cid/products/:pid
DELETE /api/carts/:cid`, 76, 228, 600, 300);
  addBullets(slide, [
    "Si el producto ya existe en el carrito, incrementa quantity.",
    "La actualizacion total reemplaza el array products.",
    "La actualizacion parcial modifica solo una cantidad.",
    "El vaciado deja products como array vacio."
  ], 730, 238, 430, 56);
  addFooter(slide, 6);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "Las vistas permiten validar el flujo sin depender solo de Postman", "Vistas");
  addBullets(slide, [
    "/products lista productos con limit, page, query y sort.",
    "/products/:pid muestra detalle y permite agregar a un carrito.",
    "/carts/:cid visualiza productos populados y permite cambiar cantidades.",
    "Los assets publicos separan CSS y JavaScript del navegador."
  ], 80, 230, 1080, 54);
  addFooter(slide, 7);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "Socket.IO actualiza la vista cuando cambia el catalogo", "Tiempo real");
  addCode(slide, `createProduct -> emitProductsUpdated()
updateProduct -> emitProductsUpdated()
deleteProduct -> emitProductsUpdated()

socket.on("productsUpdated", () => {
  if (location.pathname === "/products") {
    location.reload();
  }
});`, 90, 230, 690, 320);
  addText(slide, "Evidencia sugerida: abrir /products en dos ventanas, modificar un producto desde Postman y mostrar la recarga automatica.", { left: 835, top: 260, width: 320, height: 220 }, {
    fontSize: 24
  });
  addFooter(slide, 8);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "La evaluacion se valida con pruebas de API y base de datos", "Evidencia");
  addBullets(slide, [
    "Postman/Thunder Client: capturas de cada endpoint principal.",
    "MongoDB Compass: base ecommerce con products y carts.",
    "Terminal: npm start mostrando http://localhost:8080.",
    "Video o GIF: flujo completo producto -> carrito -> vista -> tiempo real."
  ], 90, 230, 1040, 56);
  addFooter(slide, 9);
}

{
  const slide = deck.slides.add();
  addTitle(slide, "El proyecto queda funcional y listo para evolucionar", "Cierre");
  addBullets(slide, [
    "Dificultades: integracion de Mongoose, populate, paginacion y sockets.",
    "Soluciones: DAOs, controllers async, middlewares y eventos centralizados.",
    "Mejoras futuras: autenticacion, roles, checkout, tests y deploy.",
    "Repositorio: agregar el link publico de GitHub como respaldo final."
  ], 90, 230, 1040, 56);
  addFooter(slide, 10);
}

await fs.mkdir(TMP, { recursive: true });

for (const [index, slide] of deck.slides.items.entries()) {
  const stem = `slide-${String(index + 1).padStart(2, "0")}`;
  await writeBlob(`${TMP}/${stem}.png`, await deck.export({ slide, format: "png", scale: 1 }));
  const layout = await slide.export({ format: "layout" });
  await fs.writeFile(`${TMP}/${stem}.layout.json`, await layout.text());
}

await writeBlob(`${TMP}/montage.webp`, await deck.export({ format: "webp", montage: true, scale: 1 }));

const pptx = await PresentationFile.exportPptx(deck);
await pptx.save(OUT);

console.log(OUT);
