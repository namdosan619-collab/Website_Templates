/*====================================================
    Tarun Textiles
    app.js (Part 1)
=====================================================*/

"use strict";

/*====================================================
                PRODUCT DATABASE
=====================================================*/

const products = [

{
    id:1,
    name:"Premium Cotton Shirt",
    category:"men",
    retail:899,
    wholesale:540,
    moq:25,
    rating:5,
    image:"images/products/shirt1.jpg",
    badge:"NEW",
    sizes:["S","M","L","XL","XXL"]
},

{
    id:2,
    name:"Designer Kurti",
    category:"women",
    retail:1299,
    wholesale:760,
    moq:20,
    rating:5,
    image:"images/products/kurti1.jpg",
    badge:"HOT",
    sizes:["S","M","L","XL"]
},

{
    id:3,
    name:"Kids Wear Set",
    category:"kids",
    retail:799,
    wholesale:450,
    moq:30,
    rating:4,
    image:"images/products/kids1.jpg",
    badge:"SALE",
    sizes:["20","22","24","26"]
},

{
    id:4,
    name:"Ethnic Kurta",
    category:"ethnic",
    retail:1499,
    wholesale:950,
    moq:15,
    rating:5,
    image:"images/products/ethnic1.jpg",
    badge:"NEW",
    sizes:["M","L","XL","XXL"]
},

{
    id:5,
    name:"Slim Fit Jeans",
    category:"men",
    retail:1599,
    wholesale:990,
    moq:20,
    rating:4,
    image:"images/products/jeans1.jpg",
    badge:"HOT",
    sizes:["30","32","34","36"]
},

{
    id:6,
    name:"Women's Saree",
    category:"women",
    retail:2199,
    wholesale:1500,
    moq:12,
    rating:5,
    image:"images/products/saree1.jpg",
    badge:"BEST",
    sizes:["Free"]
},

{
    id:7,
    name:"Boys T-Shirt",
    category:"kids",
    retail:499,
    wholesale:270,
    moq:40,
    rating:4,
    image:"images/products/boys1.jpg",
    badge:"NEW",
    sizes:["20","22","24","26"]
},

{
    id:8,
    name:"Traditional Kurta Set",
    category:"ethnic",
    retail:1899,
    wholesale:1250,
    moq:15,
    rating:5,
    image:"images/products/kurta2.jpg",
    badge:"SALE",
    sizes:["M","L","XL"]
}

];


/*====================================================
                SELECTORS
=====================================================*/

const productContainer =
document.getElementById("productContainer");

const menuButton =
document.querySelector(".menu-btn");

const navbar =
document.querySelector(".navbar");

const header =
document.querySelector(".header");


/*====================================================
            STAR RATING
=====================================================*/

function createStars(rating){

let stars="";

for(let i=1;i<=5;i++){

stars += i<=rating
? '<i class="fas fa-star"></i>'
: '<i class="far fa-star"></i>';

}

return stars;

}


/*====================================================
        PRODUCT CARD
=====================================================*/

function createProductCard(product){

return `

<div class="product-card"
     data-category="${product.category}">

<div class="product-image">

<span class="badge">

${product.badge}

</span>

<div class="wishlist">

<i class="far fa-heart"></i>

</div>

<img src="${product.image}"
     alt="${product.name}">

<div class="overlay"></div>

</div>

<div class="product-content">

<h3 class="product-title">

${product.name}

</h3>

<div class="rating">

${createStars(product.rating)}

</div>

<div class="price">

<span class="retail">

₹${product.retail}

</span>

<span class="wholesale">

₹${product.wholesale}

</span>

</div>

<div class="product-info">

<div class="info-box">

<span>MOQ</span>

<strong>

${product.moq}

Pieces

</strong>

</div>

<div class="info-box">

<span>Category</span>

<strong>

${product.category}

</strong>

</div>

</div>

<div class="size-list">

${product.sizes
.map(size=>`<span class="size">${size}</span>`)
.join("")}

</div>

<div class="product-buttons">

<button class="btn btn-outline">

Details

</button>

<button class="btn btn-primary inquire-btn"

data-product="${product.name}">

Inquiry

</button>

</div>

</div>

</div>

`;

}


/*====================================================
            RENDER PRODUCTS
=====================================================*/

function renderProducts(data){

productContainer.innerHTML="";

data.forEach(product=>{

productContainer.innerHTML +=
createProductCard(product);

});

}


/*====================================================
            INITIAL LOAD
=====================================================*/

renderProducts(products);


/*====================================================
            MOBILE MENU
=====================================================*/

menuButton.addEventListener("click",()=>{

navbar.classList.toggle("active");

const icon =
menuButton.querySelector("i");

if(navbar.classList.contains("active")){

icon.classList.remove("fa-bars");

icon.classList.add("fa-times");

}else{

icon.classList.remove("fa-times");

icon.classList.add("fa-bars");

}

});


/*====================================================
        CLOSE MENU ON CLICK
=====================================================*/

document
.querySelectorAll(".navbar a")
.forEach(link=>{

link.addEventListener("click",()=>{

navbar.classList.remove("active");

menuButton.innerHTML=
'<i class="fas fa-bars"></i>';

});

});


/*====================================================
            STICKY HEADER
=====================================================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.boxShadow=
"0 15px 30px rgba(0,0,0,.08)";

}else{

header.style.boxShadow=
"none";

}

});


/*====================================================
        END PART 1
=====================================================*/

/*====================================================
    Tarun Textiles
    app.js (Part 2)
    Search • Filter • Wishlist • Inquiry
=====================================================*/

"use strict";

/*====================================================
            SEARCH
=====================================================*/

const searchInput =
document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",function(){

const value =
this.value.toLowerCase().trim();

const filteredProducts =
products.filter(product=>{

return(

product.name
.toLowerCase()
.includes(value)

||

product.category
.toLowerCase()
.includes(value)

);

});

renderProducts(filteredProducts);

attachDynamicEvents();

});

}

/*====================================================
            FILTER
=====================================================*/

const filterButtons =
document.querySelectorAll(".filter");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>{

btn.classList.remove("active");

});

button.classList.add("active");

const filter =
button.dataset.filter;

if(filter==="all"){

renderProducts(products);

}else{

const filtered =
products.filter(product=>{

return product.category===filter;

});

renderProducts(filtered);

}

attachDynamicEvents();

});

});

/*====================================================
        SORT FUNCTIONS
=====================================================*/

function sortPriceLowToHigh(){

const sorted =
[...products].sort((a,b)=>{

return a.wholesale-b.wholesale;

});

renderProducts(sorted);

attachDynamicEvents();

}

function sortPriceHighToLow(){

const sorted =
[...products].sort((a,b)=>{

return b.wholesale-a.wholesale;

});

renderProducts(sorted);

attachDynamicEvents();

}

function sortByRating(){

const sorted =
[...products].sort((a,b)=>{

return b.rating-a.rating;

});

renderProducts(sorted);

attachDynamicEvents();

}

/*====================================================
        WISHLIST
=====================================================*/

function attachWishlistEvents(){

const wishlistButtons =
document.querySelectorAll(".wishlist");

wishlistButtons.forEach(button=>{

button.addEventListener("click",function(){

this.classList.toggle("active");

const icon =
this.querySelector("i");

if(this.classList.contains("active")){

icon.classList.remove("far");

icon.classList.add("fas");

this.style.background="#EF4444";
this.style.color="#fff";

}else{

icon.classList.remove("fas");

icon.classList.add("far");

this.style.background="#fff";
this.style.color="";

}

});

});

}

/*====================================================
        PRODUCT DETAILS
=====================================================*/

function attachDetailsEvents(){

const detailButtons =
document.querySelectorAll(".btn-outline");

detailButtons.forEach(button=>{

button.addEventListener("click",()=>{

alert(
"Product details page can be connected here."
);

});

});

}

/*====================================================
        WHATSAPP INQUIRY
=====================================================*/

function attachInquiryEvents(){

const inquiryButtons =
document.querySelectorAll(".inquire-btn");

inquiryButtons.forEach(button=>{

button.addEventListener("click",function(){

const product =
this.dataset.product;

const message =
`Hello Tarun Textiles,

I am interested in:

${product}

Please share:

• Wholesale Price
• MOQ
• Available Sizes
• Colour Options
• Delivery Details`;

const whatsappNumber =
"91XXXXXXXXXX";

const url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

window.open(url,"_blank");

});

});

}

/*====================================================
        CARD HOVER EFFECT
=====================================================*/

function attachCardAnimation(){

const cards =
document.querySelectorAll(".product-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});

}

/*====================================================
        COMMON EVENTS
=====================================================*/

function attachDynamicEvents(){

attachWishlistEvents();

attachInquiryEvents();

attachDetailsEvents();

attachCardAnimation();

}

/*====================================================
        INITIAL EVENTS
=====================================================*/

attachDynamicEvents();

/*====================================================
        OPTIONAL GLOBAL SORT
=====================================================*/

window.sortProducts={

low:sortPriceLowToHigh,

high:sortPriceHighToLow,

rating:sortByRating

};

/*====================================================
            END PART 2
=====================================================*/