const params = new URLSearchParams(window.location.search)

const id = params.get("id")

const product = products.find(p => p.id == id)

const container = document.getElementById("product-details")

container.innerHTML = `

<img src="${product.image}">

<h1>${product.name}</h1>

<p>${product.price} EGP</p>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

`