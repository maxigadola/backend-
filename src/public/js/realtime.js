const socket = io();

socket.on('productsUpdated', () => {
  if (window.location.pathname === '/products') {
    window.location.reload();
  }
});
