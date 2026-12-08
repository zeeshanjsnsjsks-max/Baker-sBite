
// ==========================================
// MAISON SUCRÉE - LUXURY MENU JAVASCRIPT
// ==========================================

// PRODUCT DATABASE - 55 PRODUCTS

const products = [

    // ========== CAKES (10) ==========
    {id:1, name:"Chocolate Fudge Cake", category:"cakes", price:2500, image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600", desc:"Rich chocolate cake with smooth fudge."},
    {id:2, name:"Red Velvet Cake", category:"cakes", price:2800, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7QoAxMRDPBLvTTB4DtL3XxygFr9QPdCIs1TE3XoxiWQ&s=10", desc:"Classic red velvet with cream cheese."},
    {id:3, name:"Black Forest Cake", category:"cakes", price:2600, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDBO1B6y55dVTNbzGSiCK0KTCRW85l_Pvy_dljw0Nihw&s=10", desc:"Chocolate, cream and cherries."},
    {id:4, name:"Vanilla Dream Cake", category:"cakes", price:2200, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzh1VwPweYzVTlVDL_0prEpt_IIMP8Zrp70yXgZxM4Jg&s=10", desc:"Soft vanilla sponge with buttercream."},
    {id:5, name:"Strawberry Cake", category:"cakes", price:2700, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNZU9D485U2e6LkzpD62n5t7plKBnGEeV-0V-kBMtW4g&s=10", desc:"Fresh strawberry cream cake."},
    {id:6, name:"Lotus Biscoff Cake", category:"cakes", price:3200, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHzG4ygzq2VgI16XGQnjgx3ufxl4FPSlBH8ZSNJpna5Q&s=10", desc:"Delicious caramel biscuit layers."},
    {id:7, name:"Oreo Crunch Cake", category:"cakes", price:2900, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyICAvIGtdo4aeCaF_tonJssHJZ0XMhzvNtf24fOkrIQ&s=10", desc:"Chocolate cake with Oreo crunch."},
    {id:8, name:"Pineapple Cake", category:"cakes", price:2300, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAB54LxMLLtEe5TdA4nWx-ABCJOPPkV7BbL9bCkM219w&s=10", desc:"Light pineapple cream delight."},
    {id:9, name:"Coffee Walnut Cake", category:"cakes", price:3000, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgBZbfZQCiRaYuVOqB2WlTHqlIGfgDanhFmADaGJqS8A&s=10", desc:"Coffee cream with crunchy walnuts."},
    {id:10, name:"Caramel Crunch Cake", category:"cakes", price:3100, image:"https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=600", desc:"Caramel cream with crispy topping."},

    // ========== PASTRIES (10) ==========
    {id:11, name:"Chocolate Pastry", category:"pastries", price:350, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgbe-rjZdmIC_AeKoy61eT8Ip5yETHBXfvRCEPMb54Zg&s=10", desc:"Soft chocolate layered pastry."},
    {id:12, name:"Red Velvet Pastry", category:"pastries", price:400, image:"https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600", desc:"Elegant red velvet cream pastry."},
    {id:13, name:"Black Forest Pastry", category:"pastries", price:380, image:"https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600", desc:"Chocolate sponge with cherries."},
    {id:14, name:"Vanilla Pastry", category:"pastries", price:300, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9aTfFJqcxXs5H8ThiFvY1A2An3EzFoygnsCRwI2ixIA&s=10", desc:"Classic vanilla cream pastry."},
    {id:15, name:"Strawberry Pastry", category:"pastries", price:400, image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600", desc:"Strawberry cream special."},
    {id:16, name:"Lotus Pastry", category:"pastries", price:450, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaCs5Vh7XwwAVD4Ze4WwRwmwIUv_kFp4jwInPweqCXoA&s=10", desc:"Lotus biscuit creamy pastry."},
    {id:17, name:"Oreo Pastry", category:"pastries", price:420, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9wyPGH379x7aLwwzLbytNQvBiQvz1xQnrs6kzGbhkSQ&s=10", desc:"Oreo chocolate cream pastry."},
    {id:18, name:"Pineapple Pastry", category:"pastries", price:320, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3ip9AS8rTp-M-haHBgMC1qQUKP5v8yXVqF92XpchXpQ&s=10", desc:"Fresh pineapple cream."},
    {id:19, name:"Coffee Pastry", category:"pastries", price:380, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShKcct2qstkSFlq_UNV9J1fDk_TezYr3vmNgxg_OfznA&s=10", desc:"Coffee flavoured cream pastry."},
    {id:20, name:"Caramel Pastry", category:"pastries", price:400, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKEI1GlcfpA44to-yZVqzH2ekycSr2wfXlcYl1_FjKeA&s=10", desc:"Smooth caramel cream delight."},

    // ========== TRAYS (8) ==========
    {id:21, name:"Chocolate Dessert Tray", category:"trays", price:3500, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMrez-c8fV1jBcVQO7c2CPWI3P8weYYZcFxpFmc3nPZQ&s=10", desc:"A luxurious chocolate dessert platter."},
    {id:22, name:"Assorted Pastry Tray", category:"trays", price:4000, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyAGPQ1H_aksefV_rsmbSxnfPNmCn4xDbqHu7f4sO8hw&s=10", desc:"Selection of handcrafted pastries."},
    {id:23, name:"Mini Cake Tray", category:"trays", price:3800, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSujS1Gvetj5s7mmg6sBQucFSFs9cZftnAuzFR9ZKpotA&s=10", desc:"Mini cakes for every celebration."},
    {id:24, name:"Brownie Party Tray", category:"trays", price:3200, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2Ysz-4Fqq5C2aTPBLI43a6e0K6s-ZZFnFC4P7CzbdqkTvMebfLQ8ZzAo4&s=10", desc:"Rich chocolate brownie selection."},
    {id:25, name:"Sandwich Party Tray", category:"trays", price:2800, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBUO2A8ZN0Dz-gbF4_loOmodSXHQekvSD0mZ2kic-MQg&s=10", desc:"Freshly prepared party sandwiches."},
    {id:26, name:"Cookies Gift Tray", category:"trays", price:2500, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkCNvnmP94wMflzdqU5SZ516bDsDBtRIi1VLCqtBVrjg&s=10", desc:"Premium assorted cookies."},
    {id:27, name:"Mixed Bakery Tray", category:"trays", price:4200, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgWrY286k-lKxGpf4ZkEDq8YsW5hpNXMMrsOpqt-786w&s=10", desc:"A collection of bakery favourites."},
    {id:28, name:"Celebration Dessert Tray", category:"trays", price:4500, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlqp-k3-ETclGmgnn4z6Rz1Ts8qJLrPIW2a9u8YQLOQw&s=10", desc:"Special dessert collection for events."},

    // ========== SAMOSAS (7) ==========
    {id:29, name:"Chicken Cheese Samosa", category:"samosas", price:180, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiqV5cohKYyH89JmxpFhnWyjx3YBvu6NEOqPkUOUu4yQ&s=10", desc:"Crispy samosa with chicken and cheese."},
    {id:30, name:"Beef Samosa", category:"samosas", price:170, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2mcCRC5SEuzB7wOH1e2g_FPBllpU_j_hWe5hflNNR7Q&s=10", desc:"Traditional spicy beef filling."},
    {id:31, name:"Vegetable Samosa", category:"samosas", price:120, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcyjFyYvmmm0o_n8VUX7GVasYWVUQR8aSfkmhhQTISAA&s=10", desc:"Fresh vegetables and aromatic spices."},
    {id:32, name:"Chicken Samosa", category:"samosas", price:160, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDDD7-899Q1suED3TZ9RVZiCqqSJamTvRqkECjV0RThA&s=10", desc:"Delicious seasoned chicken filling."},
    {id:33, name:"Potato Samosa", category:"samosas", price:100, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaEGGo_R8kjQO2RRReA0RxYp1NembLpOrlKcBEeEi0Pw&s=10", desc:"Classic potato samosa."},
    {id:34, name:"Cheese Samosa", category:"samosas", price:150, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFeogXJcBhgBrBhgnBQ-xCFRQVkqq5DuBAqHlkGi_h3Q&s=10", desc:"Golden crispy cheese-filled samosa."},
    {id:35, name:"Special Mix Samosa", category:"samosas", price:200, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQXw2Tr7JinWK5ez-2xWyGXQsvRIZ8EXy-DasbQsOo-Q&s=10", desc:"Our signature special filling."},

    // ========== ROLLS (7) ==========
    {id:36, name:"Chicken Roll", category:"rolls", price:250, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5UOzY0wmHq8HXXcdtib1zp2CcEgP-gMRXGcA1859kjA&s=10", desc:"Fresh chicken roll with special sauce."},
    {id:37, name:"Beef Roll", category:"rolls", price:280, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJp3KeE01PundiiXxbuTFz4cARl379VUGqRnFMTCVTpQ&s=10", desc:"Tender beef with delicious spices."},
    {id:38, name:"Chicken Cheese Roll", category:"rolls", price:300, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXjAG7O0G6eu48wf4qb8Y_BJ8Jrcg-i7ftK0YrcqewEQ&s=10", desc:"Chicken and melted cheese."},
    {id:39, name:"Zinger Roll", category:"rolls", price:320, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfpxnHZAeDXWjK8AbMoZgiLAgEf2KfMnhv7xwuHhjAvw&s=10", desc:"Crispy zinger with creamy sauce."},
    {id:40, name:"Malai Boti Roll", category:"rolls", price:300, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeJu8k1DDUcwzWWrFAHQ1iXEMUTa7mZdFTXxkep203Xg&s=10", desc:"Creamy malai boti filling."},
    {id:41, name:"BBQ Roll", category:"rolls", price:280, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA9gTXX1jIavPGIKCMQvFVP6bshVfPT74wTj2jgZD5VQ&s=10", desc:"Smoky BBQ chicken roll."},
    {id:42, name:"Special Mayo Roll", category:"rolls", price:270, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRyIYUQdsxtxWOoDyN9_4w81uyo-yugShojGl04uKYNQ&s=10", desc:"Creamy mayonnaise special roll."},

    // ========== SANDWICHES (7) ==========
    {id:43, name:"Club Sandwich", category:"sandwiches", price:450, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn6kKnqeP3h-EushpO352ZJhpcdArB5FVJJZaKtD75AQ&s=10", desc:"Classic triple-layer club sandwich."},
    {id:44, name:"Chicken Sandwich", category:"sandwiches", price:350, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_Wv1GXQkUsWe1-98DrUjIrqSiD6ldW_Nz14gmzTpuFQ&s=10", desc:"Fresh chicken and salad sandwich."},
    {id:45, name:"Cheese Sandwich", category:"sandwiches", price:300, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYPUKrFhaUibiVAn73hHBPM7cgvyhruqhKryF1kc_MPw&s=10", desc:"Creamy cheese sandwich."},
    {id:46, name:"Grilled Sandwich", category:"sandwiches", price:380, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyqfLz5UngmrX3P9Rd9S-cWezwhADjuq0m5bcq1T-wjw&s=10", desc:"Golden grilled sandwich."},
    {id:47, name:"Vegetable Sandwich", category:"sandwiches", price:280, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU0qW-du_nnt3YB_im8wYv79kJRSO2LqYw_1L3FCvAoQ&s=10", desc:"Fresh vegetables and herbs."},
    {id:48, name:"Chicken Cheese Sandwich", category:"sandwiches", price:420, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2ZbMGjjurzYCd7RWw6tsRJRYag_HOcga3ksz2Kh_kcg&s=10", desc:"Chicken with melted cheese."},
    {id:49, name:"BBQ Sandwich", category:"sandwiches", price:400, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoqQo2Hmnf77dqmVGT6GUnwYJPTFJWPbrZMCrviRlZXw&s=10", desc:"Smoky BBQ sandwich."},

    // ========== MITHAI (6) ==========
    {id:50, name:"Gulab Jamun", category:"mithai", price:120, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4392_rZmiBO76mANh3qCyuPEoqzTTQycVGqoUkh2ZBg&s=10", desc:"Soft traditional sweet in syrup."},
    {id:51, name:"Gajar Ka Halwa", category:"mithai", price:250, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkUHJ73bT-Nvhqb8yrqSO4htPFT5DpaufxXamyjdZ7Kg&s=10", desc:"Traditional carrot dessert."},
    {id:52, name:"Rasgulla", category:"mithai", price:130, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5a8MlIAaJsJi4qg9xEWyRWOVhBzhTP-V11GSbg6_o7g&s=10", desc:"Soft and delicious milk sweet."},
    {id:53, name:"Barfi", category:"mithai", price:150, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCSN5ld6Qdls0zG10gT8w7xqdj1VHSqah-UweSLKiCLQ&s=10", desc:"Classic milk-based sweet."},
    {id:54, name:"Kaju Katli", category:"mithai", price:350, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCPFhVIRdIl1sH5InYJI8Mc0LH9V5FK3ruK0zDtf-qVg&s=10", desc:"Premium cashew sweet."},
    {id:55, name:"Special Assorted Mithai", category:"mithai", price:1200, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYJx-LTt1cTtDN2rlGnhS3oWUqqQFhBOZnK5YxevHUYA&s=10", desc:"A beautiful collection of traditional mithai."}
];


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

const productContainer = document.getElementById("productContainer");
const resultCount = document.getElementById("resultCount");

function displayProducts(items) {

    if (!items.length) {
        productContainer.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <h3>No Products Found</h3>
                    <p>Try searching another delicious item.</p>
                </div>
            </div>`;
        resultCount.textContent = "0 Products";
        return;
    }

    productContainer.innerHTML = items.map(product => `
        <div class="col-lg-3 col-md-4 col-sm-6">
            <div class="product-card">

                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='https://placehold.co/600x400/FFF9F0/541B2B?text=Maison+Sucree';">

                    <span class="category-tag">
                        ${product.category.toUpperCase()}
                    </span>
                </div>

                <div class="product-info">
                    <small>MAISON SUCRÉE SIGNATURE</small>
                    <h3>${product.name}</h3>
                    <p>${product.desc}</p>

                    <div class="product-bottom">
                        <span class="price">Rs. ${product.price.toLocaleString("en-PK")}</span>
                        <button class="add-btn" onclick="addToCart(${product.id})">
                            <i class="fas fa-plus"></i> ADD
                        </button>
                    </div>
                </div>

            </div>
        </div>
    `).join("");

    resultCount.textContent = `${items.length} Products`;
}


// ==========================================
// FILTER PRODUCTS
// ==========================================

let activeCategory = "all";

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        activeCategory = button.dataset.category;

        filterProducts();

    });

});


// ==========================================
// SEARCH PRODUCTS
// ==========================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", filterProducts);

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filtered = products.filter(product => {

        const matchesCategory =
            activeCategory === "all" ||
            product.category === activeCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.desc.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;

    });

    displayProducts(filtered);

}


// ==========================================
// SHOPPING CART
// ==========================================

let cart = [];

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    showToast(`${product.name} added to your bag!`);

}


// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = `Rs. ${totalPrice.toLocaleString("en-PK")}`;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket fa-2x"></i>
                <p>Your shopping bag is empty.</p>
            </div>`;

        return;
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-row">

            <div>
                <h4>${item.name}</h4>

                <small>
                    Rs. ${item.price.toLocaleString("en-PK")} each
                </small>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                </div>
            </div>

            <div class="cart-line-price">
                Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}
            </div>

        </div>

    `).join("");

}


// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();

}


// ==========================================
// OPEN AND CLOSE CART
// ==========================================

function openCart() {

    document.getElementById("cartPanel").classList.add("open");

    document.getElementById("cartOverlay").classList.add("show");

}

function closeCart() {

    document.getElementById("cartPanel").classList.remove("open");

    document.getElementById("cartOverlay").classList.remove("show");

}


// ==========================================
// TOAST MESSAGE
// ==========================================

function showToast(message) {

    const toast = document.getElementById("toastMessage");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// ==========================================
// CHECKOUT
// ==========================================

function checkout() {

    if (cart.length === 0) {

        showToast("Your shopping bag is empty!");

        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const orderDetails = cart.map(item =>
        `${item.name} x ${item.quantity} = Rs. ${item.price * item.quantity}`
    ).join("\n");

    const message = `Hello MAISON SUCRÉE!

I would like to place an order:

${orderDetails}

Total: Rs. ${total.toLocaleString("en-PK")}

Please confirm my order.`;

    const whatsappNumber = "923001234567";

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

}


// ==========================================
// INITIALIZE MENU
// ==========================================

displayProducts(products);
updateCart();

