const ProductMongoDao = require('../dao/mongo/product.dao');
const buildProductsLinks = require('../utils/links');
const { emitProductsUpdated } = require('../utils/socket');

const productDao = new ProductMongoDao();

const getProducts = async (req, res, next) => {
  try {
    const result = await productDao.getAll(req.query);
    res.json(buildProductsLinks(req, result));
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await productDao.getById(req.params.pid);
    if (!product) {
      return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
    }

    res.json({ status: 'success', payload: product });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const product = await productDao.create(req.body);
    emitProductsUpdated();
    res.status(201).json({ status: 'success', payload: product });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await productDao.update(req.params.pid, req.body);
    if (!product) {
      return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
    }

    emitProductsUpdated();
    res.json({ status: 'success', payload: product });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await productDao.delete(req.params.pid);
    if (!product) {
      return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
    }

    emitProductsUpdated();
    res.json({ status: 'success', payload: product });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
