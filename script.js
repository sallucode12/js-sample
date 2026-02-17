// Handle cart drawer
const cartDrawer = document.getElementById('cartDrawer');
const cartBtn = document.getElementById('cartBtn');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

let total = 0;
cartBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
closeCart.addEventListener('click', () => cartDrawer.classList.remove('open'));

// Add to Cart buttons
document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const product = e.target.closest('.product');
    const name = product.querySelector('h3').innerText;
    const price = parseFloat(product.querySelector('p').innerText.replace('$',''));

    const item = document.createElement('div');
    item.className = 'cart-item';
    item.innerHTML = `<p>${name}</p><p>$${price}</p>`;
    cartItems.appendChild(item);

    total += price;
    cartTotal.innerText = `$${total.toFixed(2)}`;
    cartDrawer.classList.add('open');
  });
});
