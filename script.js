// Sample products with categories
const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 50, img: "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg" },
  { id: 2, name: "Smart Watch", category: "Gadgets", price: 80, img: "https://images.pexels.com/photos/2861929/pexels-photo-2861929.jpeg" },
  { id: 3, name: "Gaming Mouse", category: "Accessories", price: 25, img: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg" },
  { id: 4, name: "Bluetooth Speaker", category: "Electronics", price: 40, img: "https://images.pexels.com/photos/18589085/pexels-photo-18589085.jpeg" },
  { id: 5, name: "Laptop Stand", category: "Accessories", price: 30, img: "https://images.pexels.com/photos/26891720/pexels-photo-26891720.jpeg" },
  { id: 6, name: "USB-C Hub", category: "Accessories", price: 20, img: "https://images.pexels.com/photos/7742589/pexels-photo-7742589.jpeg" },
];

let cart = [];

// Render products
const productsContainer = document.getElementById("products");
function renderProducts(list) {
  productsContainer.innerHTML = "";
  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">$${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productsContainer.appendChild(card);
  });
}
renderProducts(products);

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const cartItem = cart.find(item => item.id === id);
  if(cartItem) cartItem.qty++;
  else cart.push({...product, qty: 1});
  updateCart();
}

// Update cart
function updateCart() {
  document.getElementById("cart-count").textContent = cart.reduce((sum,i)=>sum+i.qty,0);
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item=>{
    const li=document.createElement("li");
    li.textContent=`${item.name} x${item.qty} - $${item.price*item.qty}`;
    cartItems.appendChild(li);
    total+=item.price*item.qty;
  });
  cartTotal.textContent=`Total: $${total}`;
}

// Toggle cart modal
function toggleCartModal() {
  const modal = document.getElementById("cart-modal");
  modal.style.display = modal.style.display==="flex"?"none":"flex";
}

// Checkout
function checkout() {
  if(cart.length===0) return alert("Cart is empty!");
  alert("Checkout successful! Total: $" + cart.reduce((sum,i)=>sum+i.price*i.qty,0));
  cart=[];
  updateCart();
  toggleCartModal();
}

// Search
document.getElementById("search").addEventListener("input", e=>{
  const filtered=products.filter(p=>p.name.toLowerCase().includes(e.target.value.toLowerCase()));
  renderProducts(filtered);
});

// Filter by category
function filterCategory(cat){
  if(cat==="All") renderProducts(products);
  else renderProducts(products.filter(p=>p.category===cat));
}
