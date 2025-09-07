// ürünleri localStorage’dan al veya boş dizi
let products = JSON.parse(localStorage.getItem("products")) || [];

// sayfa yüklenince admin ve guest paneli güncelle
window.onload = function(){
  renderAdminProducts();
  renderGuestProducts();
};

function login(){
  const password = document.getElementById("password").value;
  if(password==="1234"){
    document.getElementById("login-container").classList.remove("active");
    document.getElementById("panel").classList.add("active");
  } else alert("Yanlış şifre!");
}

function guest(){
  document.getElementById("login-container").classList.remove("active");
  document.getElementById("guest").classList.add("active");
  renderGuestProducts();
}

// ürün ekleme fonksiyonu
function addProduct(){
  const name = document.getElementById("prodName").value.trim();
  const img = document.getElementById("prodImg").value.trim();
  const link = document.getElementById("prodLink").value.trim();
  if(!name || !img || !link){
    alert("Tüm alanları doldur!");
    return;
  }
  if(products.length>=10){
    alert("Maksimum 10 ürün ekleyebilirsiniz!");
    return;
  }
  const prod = {name,img,link};
  products.push(prod);
  localStorage.setItem("products", JSON.stringify(products)); // kaydet
  document.getElementById("output").textContent = `"${name}" eklendi!`;
  document.getElementById("prodName").value="";
  document.getElementById("prodImg").value="";
  document.getElementById("prodLink").value="";
  renderAdminProducts();
}

// admin panelde ürünleri göster
function renderAdminProducts(){
  const container = document.getElementById("adminProducts");
  container.innerHTML="";
  products.forEach((p,index)=>{
    container.innerHTML+=`
    <div class="product">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <a href="${p.link}" target="_blank" class="button">Satın Al</a>
      <button onclick="deleteProduct(${index})" style="margin-top:5px;background:#e74c3c;">Sil</button>
    </div>`;
  });
}

// guest panelde ürünleri göster
function renderGuestProducts(){
  const container = document.getElementById("guestProducts");
  container.innerHTML="";
  products.forEach(p=>{
    container.innerHTML+=`
    <div class="product">
      <a href="${p.link}" target="_blank">
        <img src="${p.img}" alt="${p.name}">
      </a>
      <h3>${p.name}</h3>
      <a href="${p.link}" target="_blank" class="button">Satın Al</a>
    </div>`;
  });
}

// ürün silme fonksiyonu
function deleteProduct(index){
  products.splice(index,1);
  localStorage.setItem("products", JSON.stringify(products));
  renderAdminProducts();
  renderGuestProducts();
}
