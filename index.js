
// ===================================
// MAISON SUCRÉE - HOMEPAGE JAVASCRIPT
// ===================================

// Shopping Cart
let cart = [];

// Select elements
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// Add products to cart
document.querySelectorAll(".add-btn").forEach(button => {

  button.addEventListener("click", () => {

    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    const existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    updateCart();

    button.textContent = "ADDED ✓";

    setTimeout(() => {
      button.textContent = "ADD TO CART";
    }, 1000);

  });

});

// Update cart
function updateCart() {

  let total = 0;
  let quantity = 0;

  if (cart.length === 0) {

    cartItems.innerHTML = `
      <p class="mt-4">Your shopping bag is empty.</p>
    `;

  } else {

    cartItems.innerHTML = cart.map((item, index) => {

      total += item.price * item.quantity;
      quantity += item.quantity;

      return `
        <div class="cart-item">

          <div>
            <strong>${item.name}</strong>
            <br>
            Rs. ${item.price.toLocaleString("en-PK")}
            × ${item.quantity}
          </div>

          <button
            onclick="removeCartItem(${index})"
            aria-label="Remove ${item.name}">
            <i class="fa-solid fa-trash"></i>
          </button>

        </div>
      `;

    }).join("");

  }

  cartCount.textContent = quantity;
  cartTotal.textContent = total.toLocaleString("en-PK");

}

// Remove product
function removeCartItem(index) {

  cart.splice(index, 1);

  updateCart();

}

// Open cart
function openCart() {

  cartPanel.classList.add("open");
  cartOverlay.classList.add("show");

}

// Close cart
function closeCart() {

  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("show");

}

// Cart events
document.getElementById("openCart").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

// Checkout demo
document.getElementById("checkoutBtn").addEventListener("click", () => {

  if (cart.length === 0) {

    alert("Your shopping bag is empty.");

    return;

  }

  alert(
    "Thank you for choosing MAISON SUCRÉE! " +
    "This is a demo checkout. Real orders require an order service."
  );

});

// Initial cart
updateCart();


// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

revealElements.forEach(element => {

  revealObserver.observe(element);

});
