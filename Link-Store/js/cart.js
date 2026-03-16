let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id){

const product = products.find(p => p.id === id)

cart.push(product)

localStorage.setItem("cart",JSON.stringify(cart))

alert("Added To Cart")

}
const cartItems = document.getElementById("cart-items")

let total = 0

cart.forEach(item=>{

total += item.price

cartItems.innerHTML += `

<div>

<h3>${item.name}</h3>

<p>${item.price} EGP</p>

</div>

`

})

document.getElementById("total").innerText = "Total: " + total + " EGP"
function removeItem(index){

cart.splice(index,1)

localStorage.setItem("cart",JSON.stringify(cart))

location.reload()

}
cart.forEach((item,index)=>{

total += item.price

cartItems.innerHTML += `

<div>

<h3>${item.name}</h3>

<p>${item.price} EGP</p>

<button onclick="removeItem(${index})">
Remove
</button>

</div>

`

})