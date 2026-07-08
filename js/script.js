/* ===================================
   CraftKart JavaScript - Part 3A
   Developed by: Pradnya Borude
=================================== */

// ---------- Product Data ----------

const products = [

{
id:1,
name:"Luxury Candle",
price:299,
category:"Candles"
},

{
id:2,
name:"Coffee Mug",
price:399,
category:"Mugs"
},

{
id:3,
name:"Wall Painting",
price:999,
category:"Paintings"
},

{
id:4,
name:"Gift Box",
price:799,
category:"Gift Items"
},

{
id:5,
name:"Vanilla Candle",
price:349,
category:"Candles"
},

{
id:6,
name:"Travel Mug",
price:499,
category:"Mugs"
},

{
id:7,
name:"Gift Hamper",
price:899,
category:"Gift Items"
},

{
id:8,
name:"Canvas Art",
price:1199,
category:"Paintings"
},

{
id:9,
name:"Rose Candle",
price:399,
category:"Candles"
},

{
id:10,
name:"Tea Mug",
price:299,
category:"Mugs"
},

{
id:11,
name:"Nature Painting",
price:1499,
category:"Paintings"
},

{
id:12,
name:"Greeting Card Set",
price:249,
category:"Gift Items"
},

{
id:13,
name:"Wooden Decor",
price:999,
category:"Home Decor"
},

{
id:14,
name:"Lavender Candle",
price:449,
category:"Candles"
},

{
id:15,
name:"Gift Basket",
price:1299,
category:"Gift Items"
},

{
id:16,
name:"Abstract Art",
price:1799,
category:"Paintings"
},

{
id:17,
name:"Printed Mug",
price:349,
category:"Mugs"
},

{
id:18,
name:"Aroma Candle",
price:499,
category:"Candles"
},

{
id:19,
name:"Festival Gift Box",
price:1599,
category:"Gift Items"
},

{
id:20,
name:"Table Decor",
price:899,
category:"Home Decor"
}

];

// ---------- Cart ----------

let cart = JSON.parse(localStorage.getItem("craftkartCart")) || [];

// ---------- Add To Cart ----------

function addToCart(productId){

const product = products.find(item => item.id === productId);

if(product){

cart.push(product);

localStorage.setItem("craftkartCart",JSON.stringify(cart));

updateCartCount();

alert(product.name + " added to cart successfully!");

}

}

// ---------- Cart Count ----------

function updateCartCount(){

const cartLink=document.querySelector('a[href="cart.html"]');

if(cartLink){

cartLink.innerHTML="Cart ("+cart.length+")";

}

}

// ---------- Newsletter ----------

const subscribeButton=document.querySelector(".newsletter button");

if(subscribeButton){

subscribeButton.addEventListener("click",function(){

const email=document.querySelector(".newsletter input").value;

if(email===""){

alert("Please enter your email.");

return;

}

alert("Thank you for subscribing, "+email+"!");

document.querySelector(".newsletter input").value="";

});

}

// ---------- Welcome ----------

window.onload=function(){

updateCartCount();

console.log("Welcome to CraftKart");

console.log("Website Developed by Pradnya Borude");

};
/* ===================================
        CraftKart JavaScript - Part 3B
      Developed by Pradnya Borude
==================================== */

/* ---------- Search Products ---------- */

function searchProducts(){

const input=document.getElementById("searchInput");

if(!input) return;

const filter=input.value.toLowerCase();

const cards=document.querySelectorAll(".product-card");

cards.forEach(function(card){

const title=card.querySelector("h3").innerText.toLowerCase();

if(title.includes(filter)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}

/* ---------- Category Filter ---------- */

function filterCategory(category){

const cards=document.querySelectorAll(".product-card");

cards.forEach(function(card){

const productCategory=card.getAttribute("data-category");

if(category==="All"){

card.style.display="block";

}

else if(productCategory===category){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}

/* ---------- Cart Total ---------- */

function calculateTotal(){

let total=0;

cart.forEach(function(item){

total+=item.price;

});

return total;

}

/* ---------- View Cart ---------- */
function displayCart() {

const cartContainer = document.getElementById("cartItems");

if(!cartContainer) return;

cartContainer.innerHTML = "";

let total = 0;

if(cart.length===0){

cartContainer.innerHTML="<h2>Your Cart is Empty</h2>";

const totalElement=document.getElementById("cartTotal");

if(totalElement) totalElement.innerText="0";

return;

}

cart.forEach(function(item,index){

total += item.price;

cartContainer.innerHTML += `

<div class="cart-card">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<button onclick="removeItem(${index})">

Remove

</button>

</div>

`;

});

const totalElement=document.getElementById("cartTotal");

if(totalElement){

totalElement.innerText=total;

}

}
/* ---------- Remove Item ---------- */

function removeItem(index){

cart.splice(index,1);

localStorage.setItem(

"craftkartCart",

JSON.stringify(cart)

);

displayCart();

updateCartCount();

}

/* ---------- Checkout ---------- */

function checkout(){

if(cart.length===0){

alert("Your cart is empty.");

return;

}

alert(

"Thank you for shopping with CraftKart!\n\nDeveloped by Pradnya Borude"

);

localStorage.removeItem("craftkartCart");

cart=[];

updateCartCount();

}

/* ---------- Load Cart ---------- */

window.addEventListener("load",function(){

displayCart();

});
/* ===========================
      Clear Cart
=========================== */

function clearCart(){

if(confirm("Are you sure you want to clear your cart?")){

cart=[];

localStorage.removeItem("craftkartCart");

displayCart();

updateCartCount();

const total=document.getElementById("cartTotal");

if(total){

total.innerText="0";

}

}

}

/* ===========================
      Update Total
=========================== */

function updateTotal(){

const total=document.getElementById("cartTotal");

if(!total) return;

let sum=0;

cart.forEach(function(item){

sum+=item.price;

});
updateTotal();
total.innerText=sum;

}

window.addEventListener("load",function(){

displayCart();

updateTotal();

});
/* ===================================
      Place Order Function
   Developed by Pradnya Borude
=================================== */

function placeOrder(){

const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const phone=document.getElementById("phone").value.trim();
const address=document.getElementById("address").value.trim();

if(name==="" || email==="" || phone==="" || address===""){

alert("Please fill all the required fields.");

return;

}

if(cart.length===0){

alert("Your cart is empty.");

return;

}

alert(
"🎉 Order Placed Successfully!\n\n"+
"Thank you, "+name+"!\n\n"+
"Your order has been placed successfully.\n\n"+
"Developer: Pradnya Borude"
);

cart=[];

localStorage.removeItem("craftkartCart");

updateCartCount();

setTimeout(function(){

window.location.href="index.html";

},1000);

}