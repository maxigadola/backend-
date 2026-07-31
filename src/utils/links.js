const buildProductsLinks = (req, result) => {
  const buildLink = (targetPage) => {
    const params = new URLSearchParams(req.query);
    params.set('page', targetPage);
    return `${req.protocol}://${req.get('host')}${req.baseUrl}?${params.toString()}`;
  };

  return {
    ...result,
    prevLink: result.hasPrevPage ? buildLink(result.prevPage) : null,
    nextLink: result.hasNextPage ? buildLink(result.nextPage) : null
  };
};

module.exports = buildProductsLinks;
