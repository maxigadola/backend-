const { Router } = require('express');
const validateObjectId = require('../middlewares/validateObjectId');
const {
  createCart,
  getCartById,
  addProductToCart,
  removeProductFromCart,
  updateCartProducts,
  updateProductQuantity,
  clearCart
} = require('../controllers/carts.controller');

const router = Router();

router.post('/', createCart);
router.get('/:cid', validateObjectId('cid'), getCartById);
router.post('/:cid/products/:pid', validateObjectId('cid'), validateObjectId('pid'), addProductToCart);
router.delete('/:cid/products/:pid', validateObjectId('cid'), validateObjectId('pid'), removeProductFromCart);
router.put('/:cid', validateObjectId('cid'), updateCartProducts);
router.put('/:cid/products/:pid', validateObjectId('cid'), validateObjectId('pid'), updateProductQuantity);
router.delete('/:cid', validateObjectId('cid'), clearCart);

module.exports = router;
