const defaultProducts = [

{
id:1,
name:"Samsung S24 Ultra",
brand:"samsung",
price:55000,
image:"assets/images/s24ultra.png"
},

{
id:2,
name:"iPhone 15 Pro",
brand:"apple",
price:62000,
image:"assets/iphone15.png"
}

]

let products = JSON.parse(localStorage.getItem("products")) || defaultProducts