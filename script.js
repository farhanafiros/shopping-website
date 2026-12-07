const products = [
  {
    id: 1,
    name: "Classic Hoodie",
    price: 1499
  },
  {
    id: 2,
    name: "Urban Sneakers",
    price: 2999
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 3499
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 4999
  },
  {
    id: 5,
    name: "Modern Table Lamp",
    price: 1299
  },
  {
    id: 6,
    name: "Comfort Cushion",
    price: 799
  }
];

let cart = [];

/* Add product to cart */

function addToCart(id) {

  const product = products.find(item => item.id === id);

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();

  alert(product.name + " added to cart!");
}


/* Update cart */

function updateCart() {

  const cartItems = document.getElementById("cartItems");

  const cartCount = document.getElementById("cartCount");

  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(item => {

    total += item.price * item.quantity;

    count += item.quantity;

    const div = document.createElement("div");

    div.className = "cart-item";

    div.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <p>₹${item.price.toLocaleString("en-IN")}</p>

        <button onclick="decreaseQuantity(${item.id})">−</button>

        ${item.quantity}

        <button onclick="increaseQuantity(${item.id})">+</button>
      </div>

      <button onclick="removeFromCart(${item.id})">
        🗑️
      </button>
    `;

    cartItems.appendChild(div);
  });

  cartCount.textContent = count;

  cartTotal.textContent = total.toLocaleString("en-IN");
}


/* Increase quantity */

function increaseQuantity(id) {

  const item = cart.find(item => item.id === id);

  if (item) {
    item.quantity++;
  }

  updateCart();
}


/* Decrease quantity */

function decreaseQuantity(id) {

  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity--;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  updateCart();
}


/* Remove product */

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  updateCart();
}


/* Open cart */

function openCart() {

  document.getElementById("cart").classList.add("open");

  document.getElementById("cartOverlay").classList.add("show");
}


/* Close cart */

function closeCart() {

  document.getElementById("cart").classList.remove("open");

  document.getElementById("cartOverlay").classList.remove("show");
}


/* Category filter */

function filterProducts(category) {

  const products = document.querySelectorAll(".product");

  products.forEach(product => {

    const productCategory = product.dataset.category;

    if (category === "all" || productCategory === category) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }

  });
}


/* Search */

function searchProducts() {

  const searchValue =
    document.getElementById("search").value.toLowerCase();

  const products =
    document.querySelectorAll(".product");

  products.forEach(product => {

    const name =
      product.dataset.name.toLowerCase();

    if (name.includes(searchValue)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }

  });
}


/* Checkout */

function checkout() {

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert(
    "Thank you for your order! 🎉\n\nThis is a demo checkout."
  );

  cart = [];

  updateCart();

  closeCart();
}