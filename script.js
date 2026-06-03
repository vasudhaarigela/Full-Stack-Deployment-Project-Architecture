const app = document.getElementById("app");

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1499,
    image: "https://via.placeholder.com/250x180?text=Headphones"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    image: "https://via.placeholder.com/250x180?text=Smart+Watch"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 999,
    image: "https://via.placeholder.com/250x180?text=Speaker"
  },
  {
    id: 4,
    name: "Laptop Bag",
    price: 799,
    image: "https://via.placeholder.com/250x180?text=Laptop+Bag"
  },
  {
    id: 5,
    name: "USB Keyboard",
    price: 699,
    image: "https://via.placeholder.com/250x180?text=Keyboard"
  },
  {
    id: 6,
    name: "Gaming Mouse",
    price: 599,
    image: "https://via.placeholder.com/250x180?text=Mouse"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function router() {
  const route = location.hash || "#home";

  if (route === "#home") showHome();
  else if (route === "#products") showProducts();
  else if (route === "#cart") showCart();
  else if (route === "#about") showAbout();
  else showHome();
}

function showHome() {
  app.innerHTML = `
    <section class="hero">
      <h2>Welcome to ShopEasy</h2>
      <p>Your one-stop online product catalog</p>
      <a href="#products" class="btn">Shop Now</a>
    </section>
  `;
}

function showProducts() {
  app.innerHTML = `
    <h2>Our Products</h2><br>
    <section class="products">
      ${products.map(product => `
        <div class="card">
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p class="price">₹${product.price}</p>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      `).join("")}
    </section>
  `;
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  alert("Product added to cart!");
}

function showCart() {
  if (cart.length === 0) {
    app.innerHTML = `
      <h2>Your Cart</h2><br>
      <p>Your cart is empty.</p>
      <a href="#products" class="btn">Go to Products</a>
    `;
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  app.innerHTML = `
    <h2>Your Cart</h2><br>
    ${cart.map(item => `
      <div class="cart-item">
        <div>
          <h3>${item.name}</h3>
          <p>₹${item.price} x ${item.quantity}</p>
        </div>
        <div>
          <button onclick="increaseQty(${item.id})">+</button>
          <button onclick="decreaseQty(${item.id})">-</button>
          <button onclick="removeItem(${item.id})">Remove</button>
        </div>
      </div>
    `).join("")}

    <p class="total">Total: ₹${total}</p>
    <button onclick="checkout()">Checkout</button>
  `;
}

function increaseQty(id) {
  const item = cart.find(product => product.id === id);
  item.quantity++;
  saveCart();
  showCart();
}

function decreaseQty(id) {
  const item = cart.find(product => product.id === id);

  if (item.quantity > 1) {
    item.quantity--;
  } else {
    cart = cart.filter(product => product.id !== id);
  }

  saveCart();
  showCart();
}

function removeItem(id) {
  cart = cart.filter(product => product.id !== id);
  saveCart();
  showCart();
}

function checkout() {
  alert("Order placed successfully!");
  cart = [];
  saveCart();
  showCart();
}

function showAbout() {
  app.innerHTML = `
    <section class="about">
      <h2>About This Project</h2>
      <p>
        This is a full-stack style frontend capstone project built as an
        E-commerce Product Catalog. It uses modular JavaScript functions,
        client-side routing, localStorage cart persistence, responsive design,
        optimized layout, and deployment-ready project architecture.
      </p>
      <br>
      <h3>Features Used:</h3>
      <p>✔ Modular frontend application</p>
      <p>✔ Client-side routing using URL hash</p>
      <p>✔ Responsive product grid</p>
      <p>✔ Cart system with localStorage</p>
      <p>✔ Performance-friendly simple architecture</p>
    </section>
  `;
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);