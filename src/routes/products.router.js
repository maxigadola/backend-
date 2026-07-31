const { Router } = require('express');
const validateObjectId = require('../middlewares/validateObjectId');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/products.controller');

const router = Router();

router.get('/', getProducts);
router.get('/:pid', validateObjectId('pid'), getProductById);
router.post('/', createProduct);
router.put('/:pid', validateObjectId('pid'), updateProduct);
router.delete('/:pid', validateObjectId('pid'), deleteProduct);

module.exports = router;
