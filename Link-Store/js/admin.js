function addProduct(){

const name = document.getElementById("name").value
const price = document.getElementById("price").value
const image = document.getElementById("image").value
const brand = document.getElementById("brand").value

const newProduct = {

id: Date.now(),
name,
price,
image,
brand

}

products.push(newProduct)

localStorage.setItem("products",JSON.stringify(products))

alert("Product Added Successfully")

}
const adminProducts = document.getElementById("admin-products")

products.forEach(p=>{

adminProducts.innerHTML += `

<div>

<h3>${p.name}</h3>
<p>${p.price} EGP</p>

</div>

`

})
function logout(){

localStorage.removeItem("admin")

window.location.href="admin-login.html"

}