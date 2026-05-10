const $modal = document.querySelector(".modal")
const $open = document.querySelector(".btn-open")
const $close = document.querySelector(".btn-close")
const $textTotal = document.querySelector("#total")
const $carList = document.querySelector("#cart-list")
const $cardGrid = document.querySelector("#card-grid")
let productMap = new Map()
let cart = new Map()

async function getData() {
  const response = await fetch("http://localhost:3000/ice-creams")
  const data = await response.json()
  return data
}
async function renderData() {
  const products = await getData()
  products.forEach(product => {
    $cardGrid.appendChild(createCard(product))
    productMap.set(product.id, product)
  });
}

function createCard(card) {
  const section = document.createElement("section")
  section.className =
    "flex flex-col text-gray-700 h-96 bg-white shadow-gray-400 shadow-md bg-clip-border rounded-xl w-full max-w-96";
  section.innerHTML = `  <figure
          class="overflow-hidden text-gray-700 bg-clip-border rounded-t-xl h-64 md:h-96"
        >
          <img
            src="${card.image}"
            alt="card-image"
            class="object-cover object-center w-full h-full"
          />
        </figure>
        <article class="p-6">
          <div class="flex items-center justify-between mb-2">
            <p
              class="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900"
            >
              ${card.name} - ${card.brand}
            </p>
            <p
              class="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900"
            >
              $${card.price}
            </p>
          </div>
          <p
            class="block font-sans text-sm antialiased font-normal leading-normal text-gray-700 opacity-75"
          >
            ${card.description}
          </p>
        </article>

        <button
          class="align-middle py-6 select-none font-sans font-bold text-center uppercase transition-all text-xs py-3 px-6 rounded-lg /20 focus:opacity-[0.85] active:opacity-[0.85] block w-full hover:scale-105 hover:shadow-none hover:cursor-pointer"
          type="button"
          data-productid="${card.id}"
        >
          Add to Cart
        </button>`

  return section
}

function createCartLine(product) {
  const article = document.createElement("article")
  article.className = "grid grid-cols-1 md:grid-cols-4 items-center justify-items-center gap-4 rounded-xl border border-gray-200 p-4 shadow-sm w-full bg-white"
  article.innerHTML = `<h2 class="text-lg font-semibold text-gray-800 select-none">
              ${product.name}
            </h2>

            <p class="text-base font-medium text-gray-600 select-none">
              $${product.price}
            </p>

            <div class="flex items-center gap-2">
              <button
                class="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-lg font-bold transition hover:bg-gray-100 active:scale-95"      
                data-id ="${product.id}"
                data-action = "minus"
                >
            
                -
              </button>

              <span
                class="min-w-6 text-center text-base font-semibold text-gray-800 select-none"
                data-quantity="${product.id}"
              >
                1
              </span>

              <button
              class="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-lg font-bold transition hover:bg-gray-100 active:scale-95"
              data-id ="${product.id}"
              data-action  ="add"
              >
                +
              </button>
            </div>
            <p data-total="${product.id}" class="text-base font-semibold text-gray-800">${product.price.toFixed(2)}</p>
          `
  return article
}

function setAddToCart() {
  $cardGrid.addEventListener("click", (e) => {
    const button = e.target.closest("button")
    if (!button) return
    const id = Number(button.dataset.productid)
    const product = productMap.get(id)
    if (!product) return
    if (cart.has(id)) return
    const item = {
      ...product,
      quantity: 1
    }
    cart.set(id, item)
    $carList.appendChild(createCartLine(item))
    updateTotal()
  })
}
function setUpdatequantity() {
  $carList.addEventListener("click", (e) => {
    const button = e.target.closest("button")
    if (!button) return
    const id = Number(button.dataset.id)
    const item = cart.get(id)
    const action = button.dataset.action
    if (!item) return
    if (action === "add") {
      item.quantity++
    }
    if (action === "minus") {
      item.quantity--
      if (item.quantity <= 0) {
        cart.delete(id)
        button.closest("article").remove()
        updateTotal()
        return
      }
    }
    updateCartLine(id)
    updateTotal()
  })
}
function updateCartLine(id) {
  const item = cart.get(id)
  const $quantity = document.querySelector(`[data-quantity="${id}"]`)
  const $total = document.querySelector(`[data-total="${id}"]`)
  $quantity.textContent = item.quantity
  $total.textContent = (item.quantity * item.price).toFixed(2)
}
function updateTotal() {
  let total = 0
  cart.forEach(product => {
    total += product.price * product.quantity
  })
  $textTotal.textContent = `$${total.toFixed(2)}`
}
document.addEventListener("DOMContentLoaded", () => {
  renderData()
  setAddToCart()
  setUpdatequantity()
  $open.addEventListener("click", () => $modal.classList.remove("hidden"))
  $close.addEventListener("click", () => $modal.classList.add("hidden"))
})
