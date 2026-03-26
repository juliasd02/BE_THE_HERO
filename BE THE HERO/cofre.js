// Selecionando os elementos do HTML
const toggleCofreBtn = document.getElementById("toggle-cofre");
const cofre = document.getElementById("cofre");
const formItem = document.getElementById("form-item");
const inputItem = document.getElementById("item");
const listaItens = document.getElementById("lista-itens");
// OPEN & CLOSE CART
const cartIcon = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const closeCart = document.querySelector("#cart-close");

cartIcon.addEventListener("click", () => {
  cart.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cart.classList.remove("active");
});

// Start when the document is ready
if (document.readyState == "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}

// =============== START ====================
function start() {
  addEvents();
}

// ============= UPDATE & RERENDER ===========
function update() {
  addEvents();
  updateTotal();
}
// =============== ADD EVENTS ===============
function addEvents() {
  // Remove items from cart
  let cartRemove_btns = document.querySelectorAll(".cart-remove");
  console.log(cartRemove_btns);
  cartRemove_btns.forEach((btn) => {
    btn.addEventListener("click", handle_removeCartItem);
  });

  // Change item quantity
  let cartQuantity_inputs = document.querySelectorAll(".cart-quantity");
  cartQuantity_inputs.forEach((input) => {
    input.addEventListener("change", handle_changeItemQuantity);
  });

  // Add item to cart
  let addCart_btns = document.querySelectorAll(".add-cart");
  addCart_btns.forEach((btn) => {
    btn.addEventListener("click", handle_addCartItem);
  });

  // Buy Order
  const buy_btn = document.querySelector(".btn-buy");
  buy_btn.addEventListener("click", handle_buyOrder);
}

// ============= HANDLE EVENTS FUNCTIONS =============
let itemsAdded = [];

function handle_addCartItem() {
  let product = this.parentElement;
  let title = product.querySelector(".product-title").innerHTML;
  let price = product.querySelector(".product-price").innerHTML;
  let imgSrc = product.querySelector(".product-img").src;
  console.log(title, price, imgSrc);

  let newToAdd = {
    title,
    price,
    imgSrc,
  };

  // handle item is already exist
  if (itemsAdded.find((el) => el.title == newToAdd.title)) {
    alert("HAHAHA BOBAO");
    return;
  } else {
    itemsAdded.push(newToAdd);
  }

  // Add product to cart
  let cartBoxElement = CartBoxComponent(title, price, imgSrc);
  let newNode = document.createElement("div");
  newNode.innerHTML = cartBoxElement;
  const cartContent = cart.querySelector(".cart-content");
  cartContent.appendChild(newNode);

  update();
}

function handle_removeCartItem() {
  this.parentElement.remove();
  itemsAdded = itemsAdded.filter(
    (el) =>
      el.title !=
      this.parentElement.querySelector(".cart-product-title").innerHTML
  );

  update();
}

function handle_changeItemQuantity() {
  if (isNaN(this.value) || this.value < 1) {
    this.value = 1;
  }
  this.value = Math.floor(this.value); // to keep it integer

  update();
}

function handle_buyOrder() {
  if (itemsAdded.length <= 0) {
    alert("HAHAHA \nBOBÃO.");
    return;
  }
  const cartContent = cart.querySelector(".cart-content");
  cartContent.innerHTML = "";
  alert("SEU CHUBACA :)");
  itemsAdded = [];

  update();
}

// =========== UPDATE & RERENDER FUNCTIONS =========
function updateTotal() {
  let cartBoxes = document.querySelectorAll(".cart-box");
  const totalElement = cart.querySelector(".total-price");
  let total = 0;
  cartBoxes.forEach((cartBox) => {
    let priceElement = cartBox.querySelector(".cart-price");
    let price = parseFloat(priceElement.innerHTML.replace("$", ""));
    let quantity = cartBox.querySelector(".cart-quantity").value;
    total += price * quantity;
  });

  // keep 2 digits after the decimal point
  total = total.toFixed(2);
  // or you can use also
  // total = Math.round(total * 100) / 100;

  totalElement.innerHTML = "R$" + total;
}

// ============= HTML COMPONENTS =============
function CartBoxComponent(title, price, imgSrc) {
  return `
    <div class="cart-box">
        <img src=${imgSrc} alt="" class="cart-img">
        <div class="detail-box">
            <div class="cart-product-title">${title}</div>
            <div class="cart-price">${price}</div>
            <input type="number" value="1" class="cart-quantity">
        </div>
        <!-- REMOVE CART  -->
        <i class='bx bxs-trash-alt cart-remove'></i>
    </div>`;
}

// Quando clicar no cofre fechado, redireciona para a página do cofre aberto
document.addEventListener("DOMContentLoaded", function () {
  document
    .getElementById("cofre-fechado")
    .addEventListener("click", function () {
      window.location.href = "cofre.html";
    });
});

// Carregar itens salvos no localStorage
document.addEventListener("DOMContentLoaded", () => {
  const itensSalvos = JSON.parse(localStorage.getItem("itens")) || [];
  itensSalvos.forEach((item) => adicionarItemNaLista(item));
});

// Quando o botão for clicado, redireciona para outra página
document.getElementById("toggle-cofre").addEventListener("click", () => {
  window.location.href = "cofre.html"; // Muda para a página do cofre
});

// Evento para adicionar item
formItem.addEventListener("submit", (e) => {
  e.preventDefault(); // Evita que a página recarregue

  const nomeItem = inputItem.value.trim(); // Pega o valor digitado e remove espaços extras
  if (nomeItem === "") return; // Impede de adicionar itens vazios

  adicionarItemNaLista(nomeItem);
  salvarItem(nomeItem);

  inputItem.value = ""; // Limpa o campo de texto
});

// Função para adicionar item na lista
function adicionarItemNaLista(nome) {
  const li = document.createElement("li");
  li.textContent = nome;

  // Botão de remover item
  const btnRemover = document.createElement("button");
  btnRemover.textContent = "❌";
  btnRemover.style.marginLeft = "10px";
  btnRemover.style.background = "#cc0000";
  btnRemover.style.border = "none";
  btnRemover.style.color = "white";
  btnRemover.style.padding = "5px";
  btnRemover.style.cursor = "pointer";
  btnRemover.style.borderRadius = "5px";

  btnRemover.addEventListener("click", () => {
    li.remove();
    removerItem(nome);
  });

  li.appendChild(btnRemover);
  listaItens.appendChild(li);
}

// Função para salvar item no localStorage
function salvarItem(item) {
  let itens = JSON.parse(localStorage.getItem("itens")) || [];
  itens.push(item);
  localStorage.setItem("itens", JSON.stringify(itens));
}

// Função para remover item do localStorage
function removerItem(item) {
  let itens = JSON.parse(localStorage.getItem("itens")) || [];
  itens = itens.filter((i) => i !== item);
  localStorage.setItem("itens", JSON.stringify(itens));
}
