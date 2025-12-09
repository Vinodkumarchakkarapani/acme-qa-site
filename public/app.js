async function loadProducts() {
  const row = document.getElementById('product-row');
  const res = await fetch('/api/products');
  const products = await res.json();

  row.innerHTML = '';
  products.forEach(p => {
   