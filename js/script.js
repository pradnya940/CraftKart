/* CraftKart main website JavaScript */

const products = [
  {id:1,name:"Luxury Candle",price:299,category:"Candles"},
  {id:2,name:"Coffee Mug",price:399,category:"Mugs"},
  {id:3,name:"Wall Painting",price:999,category:"Paintings"},
  {id:4,name:"Gift Box",price:799,category:"Gift Items"},
  {id:5,name:"Vanilla Candle",price:349,category:"Candles"},
  {id:6,name:"Travel Mug",price:499,category:"Mugs"},
  {id:7,name:"Gift Hamper",price:899,category:"Gift Items"},
  {id:8,name:"Canvas Art",price:1199,category:"Paintings"},
  {id:9,name:"Rose Candle",price:399,category:"Candles"},
  {id:10,name:"Tea Mug",price:299,category:"Mugs"},
  {id:11,name:"Nature Painting",price:1499,category:"Paintings"},
  {id:12,name:"Greeting Card Set",price:249,category:"Gift Items"},
  {id:13,name:"Wooden Decor",price:999,category:"Home Decor"},
  {id:14,name:"Lavender Candle",price:449,category:"Candles"},
  {id:15,name:"Gift Basket",price:1299,category:"Gift Items"},
  {id:16,name:"Abstract Art",price:1799,category:"Paintings"},
  {id:17,name:"Printed Mug",price:349,category:"Mugs"},
  {id:18,name:"Aroma Candle",price:499,category:"Candles"},
  {id:19,name:"Festival Gift Box",price:1599,category:"Gift Items"},
  {id:20,name:"Table Decor",price:899,category:"Home Decor"}
];

let cart = JSON.parse(localStorage.getItem("craftkartCart")) || [];

function addToCart(productId){
  const product = products.find(item => item.id === productId);
  if(!product) return;

  cart.push(product);
  localStorage.setItem("craftkartCart", JSON.stringify(cart));
  updateCartCount();

  if (typeof trackEvent === 'function') {
    trackEvent('add_to_cart', {
      currency: 'INR',
      value: product.price,
      items: [{item_id: String(product.id), item_name: product.name, price: product.price, item_category: product.category, quantity: 1}]
    });
  }

  alert(product.name + " added to cart successfully!");
}

function updateCartCount(){
  const cartLink = document.querySelector('a[href="cart.html"]');
  if(cartLink) cartLink.innerHTML = "Cart (" + cart.length + ")";
}

function calculateTotal(){
  return cart.reduce((total, item) => total + Number(item.price || 0), 0);
}

function searchProducts(){
  const input = document.getElementById("searchInput");
  if(!input) return;

  const filter = input.value.toLowerCase().trim();
  document.querySelectorAll(".product-card").forEach(function(card){
    const title = card.querySelector("h3").innerText.toLowerCase();
    card.style.display = title.includes(filter) ? "block" : "none";
  });
}

function filterCategory(category){
  document.querySelectorAll(".product-card").forEach(function(card){
    const productCategory = card.getAttribute("data-category");
    card.style.display = category === "All" || productCategory === category ? "block" : "none";
  });
}

function displayCart(){
  const cartContainer = document.getElementById("cartItems");
  if(!cartContainer) return;

  cartContainer.innerHTML = "";
  if(cart.length === 0){
    cartContainer.innerHTML = '<div class="empty-cart"><h2>Your Cart is Empty</h2><p>Add some handmade products to continue.</p><a class="btn" href="products.html">Browse Products</a></div>';
    const totalElement = document.getElementById("cartTotal");
    if(totalElement) totalElement.innerText = "0";
    return;
  }

  cart.forEach(function(item,index){
    cartContainer.innerHTML += `
      <div class="cart-card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>`;
  });

  const totalElement = document.getElementById("cartTotal");
  if(totalElement) totalElement.innerText = calculateTotal();
}

function removeItem(index){
  const removed = cart[index];
  cart.splice(index, 1);
  localStorage.setItem("craftkartCart", JSON.stringify(cart));
  displayCart();
  updateCartCount();

  if(removed && typeof trackEvent === 'function'){
    trackEvent('remove_from_cart', {
      currency: 'INR',
      value: removed.price,
      item_name: removed.name
    });
  }
}

function checkout(){
  if(cart.length === 0){
    alert("Your cart is empty.");
    return;
  }

  if(typeof trackEvent === 'function'){
    trackEvent('begin_checkout', {
      currency: 'INR',
      value: calculateTotal(),
      items: cart.map(function(item){
        return {item_id:String(item.id), item_name:item.name, price:item.price, quantity:1};
      })
    });
  }

  window.location.href = "checkout.html";
}

function clearCart(){
  if(confirm("Are you sure you want to clear your cart?")){
    cart = [];
    localStorage.removeItem("craftkartCart");
    displayCart();
    updateCartCount();
  }
}

function placeOrder(){
  const name = document.getElementById("name")?.value.trim();
  const email = document.getElementById("email")?.value.trim();
  const phone = document.getElementById("phone")?.value.trim();
  const address = document.getElementById("address")?.value.trim();

  if(!name || !email || !phone || !address){
    alert("Please fill all the required fields.");
    return;
  }

  if(cart.length === 0){
    alert("Your cart is empty.");
    return;
  }

  const total = calculateTotal();

  if(typeof trackEvent === 'function'){
    trackEvent('purchase', {
      transaction_id: 'CK-' + Date.now(),
      currency: 'INR',
      value: total,
      items: cart.map(function(item){
        return {item_id:String(item.id), item_name:item.name, price:item.price, quantity:1};
      })
    });
  }

  alert("🎉 Order Placed Successfully!\n\nThank you, " + name + "!");
  cart = [];
  localStorage.removeItem("craftkartCart");
  updateCartCount();

  setTimeout(function(){ window.location.href = "index.html"; }, 700);
}

document.addEventListener("DOMContentLoaded", function(){
  updateCartCount();
  displayCart();
});
