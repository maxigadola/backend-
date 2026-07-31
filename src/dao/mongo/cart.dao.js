const Cart = require('../../models/cart.model');
const Product = require('../../models/product.model');

class CartMongoDao {
  async create() {
    return Cart.create({ products: [] });
  }

  async getById(id) {
    return Cart.findById(id).populate('products.product').lean();
  }

  async addProduct(cartId, productId) {
    const cart = await Cart.findById(cartId);
    if (!cart) return null;

    const productExists = await Product.exists({ _id: productId });
    if (!productExists) {
      const error = new Error('Producto no encontrado');
      error.statusCode = 404;
      throw error;
    }

    const item = cart.products.find((entry) => entry.product.toString() === productId);
    if (item) {
      item.quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    await cart.save();
    return this.getById(cartId);
  }

  async removeProduct(cartId, productId) {
    return Cart.findByIdAndUpdate(
      cartId,
      { $pull: { products: { product: productId } } },
      { new: true }
    )
      .populate('products.product')
      .lean();
  }

  async updateProducts(cartId, products) {
    return Cart.findByIdAndUpdate(
      cartId,
      { products },
      { new: true, runValidators: true }
    )
      .populate('products.product')
      .lean();
  }

  async updateProductQuantity(cartId, productId, quantity) {
    const cart = await Cart.findOneAndUpdate(
      { _id: cartId, 'products.product': productId },
      { $set: { 'products.$.quantity': quantity } },
      { new: true, runValidators: true }
    )
      .populate('products.product')
      .lean();

    return cart;
  }

  async clear(cartId) {
    return Cart.findByIdAndUpdate(cartId, { products: [] }, { new: true }).lean();
  }
}

module.exports = CartMongoDao;
