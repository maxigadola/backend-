const fs = require('fs/promises');
const path = require('path');

class CartManagerFS {
  constructor(filePath = path.join(__dirname, '../../../data/carts.json')) {
    this.filePath = filePath;
  }

  async createCart() {
    const carts = await this.readFile();
    const nextId = carts.length ? Math.max(...carts.map((cart) => Number(cart.id))) + 1 : 1;
    const cart = { id: nextId, products: [] };
    carts.push(cart);
    await this.writeFile(carts);
    return cart;
  }

  async getCartById(id) {
    const carts = await this.readFile();
    return carts.find((cart) => cart.id === id || cart.id === Number(id));
  }

  async addProduct(cartId, productId) {
    const carts = await this.readFile();
    const cart = carts.find((item) => item.id === cartId || item.id === Number(cartId));
    if (!cart) return null;
    const item = cart.products.find((entry) => entry.product === productId);
    if (item) item.quantity += 1;
    else cart.products.push({ product: productId, quantity: 1 });
    await this.writeFile(carts);
    return cart;
  }

  async readFile() {
    try {
      const content = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(content);
    } catch (error) {
      if (error.code === 'ENOENT') return [];
      throw error;
    }
  }

  async writeFile(carts) {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(carts, null, 2));
  }
}

module.exports = CartManagerFS;
