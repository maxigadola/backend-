let io;

const setSocketServer = (socketServer) => {
  io = socketServer;
};

const emitProductsUpdated = () => {
  if (io) io.emit('productsUpdated');
};

module.exports = {
  setSocketServer,
  emitProductsUpdated
};
