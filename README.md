# Ecommerce Backend Final

Servidor Node.js + Express para gestion de productos y carritos con MongoDB, Mongoose, vistas Handlebars y actualizacion en tiempo real con Socket.IO.

## Requisitos

- Node.js
- MongoDB local o una URI de MongoDB Atlas

## Instalacion

```bash
npm install
```

Crear `.env` a partir de `.env.example`:

```env
PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
```

## Ejecucion

```bash
npm start
```

El servidor corre en:

```text
http://localhost:8080
```

Para cargar datos de prueba:

```bash
npm run seed
```

## Rutas API

- `GET /api/products?limit=10&page=1&query=indumentaria&sort=asc`
- `GET /api/products/:pid`
- `POST /api/products`
- `PUT /api/products/:pid`
- `DELETE /api/products/:pid`
- `POST /api/carts`
- `GET /api/carts/:cid`
- `POST /api/carts/:cid/products/:pid`
- `DELETE /api/carts/:cid/products/:pid`
- `PUT /api/carts/:cid`
- `PUT /api/carts/:cid/products/:pid`
- `DELETE /api/carts/:cid`

## Vistas

- `/products`
- `/products/:pid`
- `/carts/:cid`

## Estructura

- `src/models`: esquemas Mongoose de productos y carritos.
- `src/dao/mongo`: acceso a datos con MongoDB.
- `src/dao/filesystem`: implementacion previa con FileSystem preservada.
- `src/controllers`: logica de endpoints.
- `src/routes`: routers de API y vistas.
- `src/views`: plantillas Handlebars.
- `src/public`: CSS y JS del navegador.
