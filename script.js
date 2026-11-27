


const WHATSAPP_NUMBER = "9205385179";


const products = [
    {
        id: 1,
        name: "Campus Graphic Tee",
        category: "tshirts",
        price: 499,
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: "available",
        image: "images/hero.jpg"
    },
    {
        id: 2,
        name: "Classic Winter Hoodie",
        category: "winter",
        price: 799,
        sizes: ["S", "M", "L", "XL"],
        stock: "low",
        image: "images/Unisex Hoodie.jpg"
    },
    {
        id: 3,
        name: "IIM Campus Tee",
        category: "merch",
        price: 599,
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: "available",
        image: "images/merch.jpg"
    },
    {
        id: 4,
        name: "Campus Souvenir",
        category: "souvenirs",
        price: 350,
        sizes: ["S", "M", "L"],
        stock: "unavailable",
        image: "images/souvenir.jpg"
    },
    {
        id: 5,
        name: "Everyday Sweatshirt",
        category: "winter",
        price: 699,
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: "available",
        image: "images/sweatshirt.jpg"
    },
    {
        id: 6,
        name: "Essential Tee",
        category: "tshirts",
        price: 399,
        sizes: ["S", "M", "L", "XL"],
        stock: "available",
        image: "images/essential tee.jpg"
    },
    {
        id: 7,
        name: "Campus Merch Hoodie",
        category: "merch",
        price: 800,
        sizes: ["S", "M", "L", "XL"],
        stock: "low",
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=80"
    }
];

let cart = [];

// DISPLAY PRODUCTS
function displayProducts(productList) {

    const productGrid = document.getElementById("product-grid");

    productGrid.innerHTML = "";

    productList.forEach(product => {

        let stockText = "";
        let stockClass = "";

        if (product.stock === "available") {
            stockText = "Available";
            stockClass = "stock-available";
        }

        else if (product.stock === "low") {
            stockText = "Low stock";
            stockClass = "stock-low";
        }

        else {
            stockText = "Out of stock";
            stockClass = "stock-unavailable";
        }

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">
            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-price">
                    ₹${product.price}
                </p>

                <span class="stock-label ${stockClass}">
                    ${stockText}
                </span>

                <p class="product-meta">
                    Select size:
                </p>

                <select class="size-select"
                        id="size-${product.id}"
                        aria-label="Choose size for ${product.name}">

                    <option value="">Choose size</option>

                    ${product.sizes.map(size =>
                        `<option value="${size}">${size}</option>`
                    ).join("")}

                </select>

                <button class="add-cart-button"
                        onclick="addToCart(${product.id})"
                        ${product.stock === "unavailable" ? "disabled" : ""}>

                    ${product.stock === "unavailable"
                        ? "Out of stock"
                        : "Add to bag +"}
                </button>

            </div>
        `;

        productGrid.appendChild(card);

    });
}

let currentCategory = "all";

function filterProducts(category) {

    currentCategory = category;

    applyFilters();

    document.querySelectorAll(".category-btn").forEach(button => {
        button.classList.remove("active");
    });

    if (typeof event !== "undefined" && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }
}

function applyFilters() {

    const searchInput = document.getElementById("product-search");

    const searchTerm = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            currentCategory === "all" ||
            product.category === currentCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    displayProducts(filteredProducts);
}

// ADD TO CART
function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    const sizeSelect = document.getElementById(`size-${productId}`);

    const selectedSize = sizeSelect.value;

    if (!selectedSize) {
        alert("Please select a size first!");
        return;
    }

    if (product.stock === "unavailable") {
        alert("This product is currently unavailable.");
        return;
    }

    cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        size: selectedSize
    });

    updateCart();

    alert(`${product.name} added to your bag!`);
}

// UPDATE CART
function updateCart() {

    const cartCount = document.getElementById("cart-count");

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Size: ${item.size}</p>

                <p>₹${item.price}</p>

                <button class="remove-item"
                        onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

    });

    cartTotal.textContent = `Total: ₹${total}`;
}

// REMOVE CART ITEM
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

// OPEN AND CLOSE CART
function toggleCart() {

    const cartPanel = document.getElementById("cart-panel");

    cartPanel.classList.toggle("hidden");
}

// CHECKOUT
function checkout() {

    if (cart.length === 0) {
        alert("Your bag is empty!");
        return;
    }

    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
        alert("Checkout is currently in demo mode. Please configure the store's approved WhatsApp number.");
        return;
    }

    let message = "Hello 10 Shades! I'd like to enquire about the following items:\n\n";

    cart.forEach((item, index) => {

        message += `ITEM ${index + 1}\n`;
        message += `Product: ${item.name}\n`;
        message += `Size: ${item.size}\n`;
        message += `Price: ₹${item.price}\n\n`;

    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    message += "--------------------\n";
    message += `Estimated total: ₹${total}\n`;
    message += "--------------------\n\n";
    message += "Please confirm stock availability, payment and delivery details.";

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}
// WHATSAPP CONTACT BUTTON
document.getElementById("whatsapp-button").addEventListener("click", function(event) {

    event.preventDefault();

    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
        alert("WhatsApp contact is currently in demo mode. Please configure the store's approved WhatsApp number.");
        return;
    }

    const message = "Hello 10 Shades! I would like to inquire about your clothing collection.";

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});

// INITIALISE WEBSITE
displayProducts(products);
updateCart();

document.getElementById("product-search").addEventListener("input", applyFilters);
