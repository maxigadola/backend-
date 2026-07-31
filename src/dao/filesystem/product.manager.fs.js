const fs = require('fs/promises');
const path = require('path');

class ProductManagerFS {
  constructor(filePath = path.join(__dirname, '../../../data/products.json')) {
    this.filePath = filePath;
  }

  async getProducts() {
    return this.readFile();
  }

  async getProductById(id) {
    const products = await this.readFile();
    return products.find((product) => product.id === id || product.id === Number(id));
  }

  async addProduct(product) {
    const products = await this.readFile();
    const nextId = products.length ? Math.max(...products.map((item) => Number(item.id))) + 1 : 1;
    const newProduct = { id: nextId, ...product };
    products.push(newProduct);
    await this.writeFile(products);
    return newProduct;
  }

  async updateProduct(id, data) {
    const products = await this.readFile();
    const index = products.findIndex((product) => product.id === id || product.id === Number(id));
    if (index === -1) return null;
    products[index] = { ...products[index], ...data, id: products[index].id };
    await this.writeFile(products);
    return products[index];
  }

  async deleteProduct(id) {
    const products = await this.readFile();
    const filtered = products.filter((product) => product.id !== id && product.id !== Number(id));
    await this.writeFile(filtered);
    return products.length !== filtered.length;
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

  async writeFile(products) {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(products, null, 2));
  }
}

module.exports = ProductManagerFS;
