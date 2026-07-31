document.querySelector('#clear-cart')?.addEventListener('click', async (event) => {
  const cartId = event.currentTarget.dataset.cartId;
  await fetch(`/api/carts/${cartId}`, { method: 'DELETE' });
  window.location.reload();
});

document.querySelectorAll('.remove-item').forEach((button) => {
  button.addEventListener('click', async () => {
    await fetch(`/api/carts/${button.dataset.cartId}/products/${button.dataset.productId}`, {
      method: 'DELETE'
    });
    window.location.reload();
  });
});

document.querySelectorAll('.quantity-input').forEach((input) => {
  input.addEventListener('change', async () => {
    await fetch(`/api/carts/${input.dataset.cartId}/products/${input.dataset.productId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: Number(input.value) })
    });
    window.location.reload();
  });
});
