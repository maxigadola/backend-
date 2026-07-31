const CartMongoDao = require('../dao/mongo/cart.dao');

const cartDao = new CartMongoDao();

const createCart = async (req, res, next) => {
  try {
    const cart = await cartDao.create();
    res.status(201).json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
};

const getCartById = async (req, res, next) => {
  try {
    const cart = await cartDao.getById(req.params.cid);
    if (!cart) {
      return res.status(404).json({ status: 'error', error: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
};

const addProductToCart = async (req, res, next) => {
  try {
    const cart = await cartDao.addProduct(req.params.cid, req.params.pid);
    if (!cart) {
      return res.status(404).json({ status: 'error', error: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
};

const removeProductFromCart = async (req, res, next) => {
  try {
    const cart = await cartDao.removeProduct(req.params.cid, req.params.pid);
    if (!cart) {
      return res.status(404).json({ status: 'error', error: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
};

const updateCartProducts = async (req, res, next) => {
  try {
    const products = Array.isArray(req.body) ? req.body : req.body.products;
    if (!Array.isArray(products)) {
      return res.status(400).json({
        status: 'error',
        error: 'El body debe ser un array de productos o un objeto con la propiedad products'
      });
    }

    const cart = await cartDao.updateProducts(req.params.cid, products);
    if (!cart) {
      return res.status(404).json({ status: 'error', error: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
};

const updateProductQuantity = async (req, res, next) => {
  try {
    const quantity = Number(req.body.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        status: 'error',
        error: 'La cantidad debe ser un numero entero mayor a 0'
      });
    }

    const cart = await cartDao.updateProductQuantity(req.params.cid, req.params.pid, quantity);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        error: 'Carrito o producto no encontrado'
      });
    }

    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
};

const clearCart = async (req, res, next) => {
  try {
    const cart = await cartDao.clear(req.params.cid);
    if (!cart) {
      return res.status(404).json({ status: 'error', error: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCart,
  getCartById,
  addProductToCart,
  removeProductFromCart,
  updateCartProducts,
  updateProductQuantity,
  clearCart
};
