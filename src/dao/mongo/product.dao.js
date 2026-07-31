const Product = require('../../models/product.model');

class ProductMongoDao {
  async getAll({ limit = 10, page = 1, query, sort } = {}) {
    const parsedLimit = Math.max(Number(limit) || 10, 1);
    const parsedPage = Math.max(Number(page) || 1, 1);
    const filter = this.buildFilter(query);
    const sortOptions = this.buildSort(sort);
    const skip = (parsedPage - 1) * parsedLimit;

    const [payload, totalDocs] = await Promise.all([
      Product.find(filter).sort(sortOptions).skip(skip).limit(parsedLimit).lean(),
      Product.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(totalDocs / parsedLimit) || 0;
    const hasPrevPage = parsedPage > 1;
    const hasNextPage = totalPages > parsedPage;

    return {
      status: 'success',
      payload,
      totalPages,
      prevPage: hasPrevPage ? parsedPage - 1 : null,
      nextPage: hasNextPage ? parsedPage + 1 : null,
      page: parsedPage,
      hasPrevPage,
      hasNextPage
    };
  }

  async getById(id) {
    return Product.findById(id).lean();
  }

  async create(data) {
    return Product.create(data);
  }

  async update(id, data) {
    const { _id, id: ignoredId, ...updateData } = data;
    return Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    }).lean();
  }

  async delete(id) {
    return Product.findByIdAndDelete(id).lean();
  }

  buildFilter(query) {
    if (!query) return {};

    const normalized = String(query).trim().toLowerCase();
    if (['true', 'available', 'disponible'].includes(normalized)) {
      return { status: true };
    }
    if (['false', 'unavailable', 'no-disponible'].includes(normalized)) {
      return { status: false };
    }

    return { category: query };
  }

  buildSort(sort) {
    if (!sort) return {};
    const normalized = String(sort).toLowerCase();
    if (normalized === 'asc') return { price: 1 };
    if (normalized === 'desc') return { price: -1 };
    return {};
  }
}

module.exports = ProductMongoDao;
