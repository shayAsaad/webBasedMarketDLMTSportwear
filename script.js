function shopNow() {
    alert("Redirecting to shop page...");
    // Example: window.location.href = "shop.html";
}

function addToCart(product, price) {
    alert(product + "($" + price + "(added to cart!");
    // Later: save to localStorage or backrnd
}

// Display cart items on cart.html
function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartItems = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.innerHTML = "";
    return;
  }

  let html = "<ul>";
  let total = 0;

  cart.forEach(item => {
    html += <li>${item.product} - ₱${item.price}</li>;
    total += item.price;
  });

  html += "</ul>";
  cartItems.innerHTML = html;
  cartTotal.innerHTML = "Total: ₱" + total;
}

// Clear cart
function clearCart() {
  localStorage.removeItem("cart");
  displayCart();
}

// Run displayCart only on cart.html
if (window.location.pathname.includes("cart.html")) {
  displayCart();
}

// Handle contact form submission
if (document.getElementById("contact-form")) {
  document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault(); // stop page refresh

    document.getElementById("form-status").textContent = "✅ Thank you! Your message has been sent.";
    this.reset(); // clear form
  });
}