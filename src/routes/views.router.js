const { Router } = require('express');
const ProductMongoDao = require('../dao/mongo/product.dao');
const CartMongoDao = require('../dao/mongo/cart.dao');

const router = Router();
const productDao = new ProductMongoDao();
const cartDao = new CartMongoDao();

router.get('/', (req, res) => {
  res.redirect('/products');
});

router.get('/products', async (req, res, next) => {
  try {
    const result = await productDao.getAll(req.query);
    res.render('products', {
      title: 'Productos',
      products: result.payload,
      page: result.page,
      totalPages: result.totalPages,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      query: req.query.query || '',
      sort: req.query.sort || '',
      limit: req.query.limit || 10
    });
  } catch (error) {
    next(error);
  }
});

router.get('/products/:pid', async (req, res, next) => {
  try {
    const product = await productDao.getById(req.params.pid);
    if (!product) return res.status(404).render('notFound', { title: 'Producto no encontrado' });
    res.render('productDetail', { title: product.title, product });
  } catch (error) {
    next(error);
  }
});

router.get('/carts/:cid', async (req, res, next) => {
  try {
    const cart = await cartDao.getById(req.params.cid);
    if (!cart) return res.status(404).render('notFound', { title: 'Carrito no encontrado' });
    res.render('cart', { title: 'Carrito', cart });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
