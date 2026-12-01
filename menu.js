
// ==========================================
// MAISON SUCRÉE - LUXURY MENU JAVASCRIPT
// ==========================================

// PRODUCT DATABASE - 55 PRODUCTS

const products = [

    // ========== CAKES (10) ==========
    {id:1, name:"Chocolate Fudge Cake", category:"cakes", price:2500, image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600", desc:"Rich chocolate cake with smooth fudge."},
    {id:2, name:"Red Velvet Cake", category:"cakes", price:2800, image:"https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600", desc:"Classic red velvet with cream cheese."},
    {id:3, name:"Black Forest Cake", category:"cakes", price:2600, image:"https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600", desc:"Chocolate, cream and cherries."},
    {id:4, name:"Vanilla Dream Cake", category:"cakes", price:2200, image:"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600", desc:"Soft vanilla sponge with buttercream."},
    {id:5, name:"Strawberry Cake", category:"cakes", price:2700, image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600", desc:"Fresh strawberry cream cake."},
    {id:6, name:"Lotus Biscoff Cake", category:"cakes", price:3200, image:"https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600", desc:"Delicious caramel biscuit layers."},
    {id:7, name:"Oreo Crunch Cake", category:"cakes", price:2900, image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600", desc:"Chocolate cake with Oreo crunch."},
    {id:8, name:"Pineapple Cake", category:"cakes", price:2300, image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600", desc:"Light pineapple cream delight."},
    {id:9, name:"Coffee Walnut Cake", category:"cakes", price:3000, image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600", desc:"Coffee cream with crunchy walnuts."},
    {id:10, name:"Caramel Crunch Cake", category:"cakes", price:3100, image:"https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=600", desc:"Caramel cream with crispy topping."},

    // ========== PASTRIES (10) ==========
    {id:11, name:"Chocolate Pastry", category:"pastries", price:350, image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600", desc:"Soft chocolate layered pastry."},
    {id:12, name:"Red Velvet Pastry", category:"pastries", price:400, image:"https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600", desc:"Elegant red velvet cream pastry."},
    {id:13, name:"Black Forest Pastry", category:"pastries", price:380, image:"https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600", desc:"Chocolate sponge with cherries."},
    {id:14, name:"Vanilla Pastry", category:"pastries", price:300, image:"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600", desc:"Classic vanilla cream pastry."},
    {id:15, name:"Strawberry Pastry", category:"pastries", price:400, image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600", desc:"Strawberry cream special."},
    {id:16, name:"Lotus Pastry", category:"pastries", price:450, image:"https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600", desc:"Lotus biscuit creamy pastry."},
    {id:17, name:"Oreo Pastry", category:"pastries", price:420, image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600", desc:"Oreo chocolate cream pastry."},
    {id:18, name:"Pineapple Pastry", category:"pastries", price:320, image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600", desc:"Fresh pineapple cream."},
    {id:19, name:"Coffee Pastry", category:"pastries", price:380, image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600", desc:"Coffee flavoured cream pastry."},
    {id:20, name:"Caramel Pastry", category:"pastries", price:400, image:"https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=600", desc:"Smooth caramel cream delight."},

    // ========== TRAYS (8) ==========
    {id:21, name:"Chocolate Dessert Tray", category:"trays", price:3500, image:"https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600", desc:"A luxurious chocolate dessert platter."},
    {id:22, name:"Assorted Pastry Tray", category:"trays", price:4000, image:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600", desc:"Selection of handcrafted pastries."},
    {id:23, name:"Mini Cake Tray", category:"trays", price:3800, image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600", desc:"Mini cakes for every celebration."},
    {id:24, name:"Brownie Party Tray", category:"trays", price:3200, image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600", desc:"Rich chocolate brownie selection."},
    {id:25, name:"Sandwich Party Tray", category:"trays", price:2800, image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600", desc:"Freshly prepared party sandwiches."},
    {id:26, name:"Cookies Gift Tray", category:"trays", price:2500, image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600", desc:"Premium assorted cookies."},
    {id:27, name:"Mixed Bakery Tray", category:"trays", price:4200, image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600", desc:"A collection of bakery favourites."},
    {id:28, name:"Celebration Dessert Tray", category:"trays", price:4500, image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600", desc:"Special dessert collection for events."},

    // ========== SAMOSAS (7) ==========
    {id:29, name:"Chicken Cheese Samosa", category:"samosas", price:180, image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600", desc:"Crispy samosa with chicken and cheese."},
    {id:30, name:"Beef Samosa", category:"samosas", price:170, image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600", desc:"Traditional spicy beef filling."},
    {id:31, name:"Vegetable Samosa", category:"samosas", price:120, image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600", desc:"Fresh vegetables and aromatic spices."},
    {id:32, name:"Chicken Samosa", category:"samosas", price:160, image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600", desc:"Delicious seasoned chicken filling."},
    {id:33, name:"Potato Samosa", category:"samosas", price:100, image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600", desc:"Classic potato samosa."},
    {id:34, name:"Cheese Samosa", category:"samosas", price:150, image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600", desc:"Golden crispy cheese-filled samosa."},
    {id:35, name:"Special Mix Samosa", category:"samosas", price:200, image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600", desc:"Our signature special filling."},

    // ========== ROLLS (7) ==========
    {id:36, name:"Chicken Roll", category:"rolls", price:250, image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600", desc:"Fresh chicken roll with special sauce."},
    {id:37, name:"Beef Roll", category:"rolls", price:280, image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600", desc:"Tender beef with delicious spices."},
    {id:38, name:"Chicken Cheese Roll", category:"rolls", price:300, image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600", desc:"Chicken and melted cheese."},
    {id:39, name:"Zinger Roll", category:"rolls", price:320, image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600", desc:"Crispy zinger with creamy sauce."},
    {id:40, name:"Malai Boti Roll", category:"rolls", price:300, image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600", desc:"Creamy malai boti filling."},
    {id:41, name:"BBQ Roll", category:"rolls", price:280, image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600", desc:"Smoky BBQ chicken roll."},
    {id:42, name:"Special Mayo Roll", category:"rolls", price:270, image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600", desc:"Creamy mayonnaise special roll."},

    // ========== SANDWICHES (7) ==========
    {id:43, name:"Club Sandwich", category:"sandwiches", price:450, image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600", desc:"Classic triple-layer club sandwich."},
    {id:44, name:"Chicken Sandwich", category:"sandwiches", price:350, image:"https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600", desc:"Fresh chicken and salad sandwich."},
    {id:45, name:"Cheese Sandwich", category:"sandwiches", price:300, image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600", desc:"Creamy cheese sandwich."},
    {id:46, name:"Grilled Sandwich", category:"sandwiches", price:380, image:"https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600", desc:"Golden grilled sandwich."},
    {id:47, name:"Vegetable Sandwich", category:"sandwiches", price:280, image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600", desc:"Fresh vegetables and herbs."},
    {id:48, name:"Chicken Cheese Sandwich", category:"sandwiches", price:420, image:"https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600", desc:"Chicken with melted cheese."},
    {id:49, name:"BBQ Sandwich", category:"sandwiches", price:400, image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600", desc:"Smoky BBQ sandwich."},

    // ========== MITHAI (6) ==========
    {id:50, name:"Gulab Jamun", category:"mithai", price:120, image:"https://images.unsplash.com/photo-1605197161470-5d7f7b5e8f4b?w=600", desc:"Soft traditional sweet in syrup."},
    {id:51, name:"Gajar Ka Halwa", category:"mithai", price:250, image:"https://images.unsplash.com/photo-1605197161470-5d7f7b5e8f4b?w=600", desc:"Traditional carrot dessert."},
    {id:52, name:"Rasgulla", category:"mithai", price:130, image:"https://images.unsplash.com/photo-1605197161470-5d7f7b5e8f4b?w=600", desc:"Soft and delicious milk sweet."},
    {id:53, name:"Barfi", category:"mithai", price:150, image:"https://images.unsplash.com/photo-1605197161470-5d7f7b5e8f4b?w=600", desc:"Classic milk-based sweet."},
    {id:54, name:"Kaju Katli", category:"mithai", price:350, image:"https://images.unsplash.com/photo-1605197161470-5d7f7b5e8f4b?w=600", desc:"Premium cashew sweet."},
    {id:55, name:"Special Assorted Mithai", category:"mithai", price:1200, image:"https://images.unsplash.com/photo-1605197161470-5d7f7b5e8f4b?w=600", desc:"A beautiful collection of traditional mithai."}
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

