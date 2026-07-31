# Guion para Google Slides

## 1. Definicion del proyecto

Nombre: Ecommerce Backend Final.

Problema que resuelve: permite administrar productos y carritos de compra desde una API REST, con vistas web para consultar productos, ver detalles y visualizar carritos.

Publico objetivo: estudiantes, docentes evaluadores y usuarios administradores de un ecommerce basico.

Funcionalidades principales: CRUD de productos, gestion de carritos, persistencia en MongoDB, paginacion, filtros, ordenamiento por precio, vistas y actualizacion en tiempo real con WebSockets.

## 2. Evidencia tecnica

Capturar:

- `src/app.js`
- `src/routes/products.router.js`
- `src/routes/carts.router.js`
- `src/controllers/products.controller.js`
- `src/controllers/carts.controller.js`
- `src/models/product.model.js`
- `src/models/cart.model.js`
- `src/dao/mongo`
- `src/dao/filesystem`

## 3. Estructura del proyecto

Explicar que el proyecto separa responsabilidades en rutas, controllers, modelos, DAOs, middlewares, vistas y archivos publicos.

## 4. Endpoints

Mostrar capturas de Postman o Thunder Client con:

- `GET /api/products`
- `POST /api/products`
- `PUT /api/products/:pid`
- `DELETE /api/products/:pid`
- `POST /api/carts`
- `POST /api/carts/:cid/products/:pid`
- `GET /api/carts/:cid`

## 5. Persistencia

Mostrar MongoDB Compass con la base `ecommerce` y las colecciones `products` y `carts`.

Explicar que los carritos guardan referencias a productos y se usa `populate` para traer la informacion completa.

## 6. Funcionalidades clave

Incluir evidencia del CRUD completo, paginacion, filtros por categoria/disponibilidad, ordenamiento por precio y gestion de cantidades en el carrito.

## 7. Tiempo real

Mostrar dos ventanas abiertas en `/products`. Crear, actualizar o eliminar un producto desde Postman y evidenciar que la vista se recarga automaticamente gracias a Socket.IO.

## 8. Evidencia de funcionamiento

Grabar un GIF o video corto con:

1. Inicio del servidor en puerto 8080.
2. Carga de productos.
3. Alta de un carrito.
4. Agregado de producto al carrito.
5. Vista `/carts/:cid`.
6. Actualizacion en tiempo real de `/products`.

## 9. Repositorio

Agregar el link publico de GitHub cuando el proyecto este subido.

## 10. Cierre

Dificultades: integracion de MongoDB, populate, paginacion y WebSockets.

Soluciones: separacion por capas, DAOs, middlewares de validacion, async/await y eventos Socket.IO.

Mejoras futuras: autenticacion, roles, imagenes subidas por usuario, checkout, tests automatizados y deploy.
