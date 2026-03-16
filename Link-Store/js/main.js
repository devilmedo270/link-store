const productList = document.getElementById("product-list")

products.forEach(product=>{

productList.innerHTML += `

<div class="product-card">

<img src="${product.image}">

<h3>${product.name}</h3>

<p class="price">${product.price} EGP</p>

<button class="btn" onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

`

})
const searchInput = document.getElementById("search")

searchInput.addEventListener("input", () => {

const value = searchInput.value.toLowerCase()

const filtered = products.filter(product =>
product.name.toLowerCase().includes(value)
)

displayProducts(filtered)

})

function displayProducts(list){

productList.innerHTML=""

list.forEach(product=>{

productList.innerHTML += `

<div class="product-card">

<img src="${product.image}">

<h3>${product.name}</h3>

<p class="price">${product.price} EGP</p>

<button class="btn" onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

`

})

}
const filter = document.getElementById("filter")

filter.addEventListener("change",()=>{

if(filter.value=="all"){

displayProducts(products)

}else{

const filtered = products.filter(p=>p.brand==filter.value)

displayProducts(filtered)

}

})
