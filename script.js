const products = [
  { id:"photo-magnet", name:"Photo Magnet", price:4.99, icon:"🧲", desc:"Classic custom fridge magnet." },
  { id:"acrylic-magnet", name:"Acrylic Magnet", price:7.99, icon:"💎", desc:"Premium glossy photo magnet." },
  { id:"heart-magnet", name:"Heart Magnet", price:6.99, icon:"💜", desc:"Perfect for love and family gifts." },
  { id:"photo-strip", name:"Photo Strip Magnet", price:5.99, icon:"📸", desc:"Great for couples and memories." },
  { id:"photo-mug", name:"Photo Mug", price:9.99, icon:"☕", desc:"Personalised mug with your photo." },
  { id:"keyring", name:"Photo Keyring", price:5.99, icon:"🔑", desc:"Carry memories everywhere." }
];

let cart = JSON.parse(localStorage.getItem("pt_cart") || "[]");

function money(n){ return "£" + n.toFixed(2); }

function renderProducts(){
  const grid = document.getElementById("productGrid");
  const select = document.querySelector("select[name='product']");
  grid.innerHTML = products.map(p => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${p.icon}</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <p class="price">${money(p.price)}</p>
      <button class="btn primary" onclick="addToCart('${p.id}')">Add to cart</button>
    </article>
  `).join("");
  select.innerHTML = products.map(p => `<option value="${p.name}">${p.name} - ${money(p.price)}</option>`).join("");
}

function addToCart(id){
  const p = products.find(x => x.id === id);
  cart.push({ ...p, qty: 1 });
  saveCart();
  openCart();
}

function removeItem(index){
  cart.splice(index,1);
  saveCart();
  renderCart();
}

function saveCart(){
  localStorage.setItem("pt_cart", JSON.stringify(cart));
  document.getElementById("cartCount").textContent = cart.length;
}

function renderCart(){
  const wrap = document.getElementById("cartItems");
  if(!cart.length){
    wrap.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    wrap.innerHTML = cart.map((item, i) => `
      <div class="cart-line">
        <span>${item.icon} ${item.name}</span>
        <strong>${money(item.price)}</strong>
        <button onclick="removeItem(${i})" aria-label="Remove ${item.name}">Remove</button>
      </div>
    `).join("");
  }
  const total = cart.reduce((sum,item)=>sum+item.price,0);
  document.getElementById("cartTotal").textContent = money(total);
  saveCart();
}

function openCart(){
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden","false");
  renderCart();
}

function closeCart(){
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden","true");
}

function toggleMenu(){
  document.getElementById("nav").classList.toggle("open");
}

function checkout(){
  if(!cart.length){ alert("Your cart is empty."); return; }
  alert("Checkout is ready for Stripe/PayPal connection later. For now, ask customers to upload photos and contact you.");
  location.hash = "#upload";
  closeCart();
}

function submitOrder(e){
  e.preventDefault();
  const data = new FormData(e.target);
  const msg = document.getElementById("formMessage");
  msg.textContent = `Thank you ${data.get("name")}! Your order request is prepared. Connect email/backend later to receive this automatically.`;
  e.target.reset();
}

renderProducts();
saveCart();
