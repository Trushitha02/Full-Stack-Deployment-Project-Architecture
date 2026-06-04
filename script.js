function loadPage(){

const page =
location.hash.slice(1) || "home";

const content =
document.getElementById("content");

if(page === "home"){

content.innerHTML = `
<h2>Welcome to our Store</h2>

<p>
Browse our latest products.
</p>
`;

}

else if(page === "products"){

content.innerHTML = `

<h2>Products</h2>

<div class="card">
Laptop - ₹50,000
</div>

<div class="card">
Phone - ₹25,000
</div>

<div class="card">
Headphones - ₹3,000
</div>

`;

}

else if(page === "about"){

content.innerHTML = `

<h2>About Us</h2>

<p>
This is a simple Product Catalog
built using HTML, CSS and JavaScript.
</p>

`;

}

}

window.addEventListener(
"hashchange",
loadPage
);

window.addEventListener(
"load",
loadPage
);
