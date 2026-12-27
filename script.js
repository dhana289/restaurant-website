// FOOD ITEMS DATA

const foodItems = {
    "Non-Veg Starters": [
        {
            name: "Chicken 65",
            price: 180,
            image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
            description: "Crispy and spicy chicken starter."
        },
        {
            name: "Chicken Tikka",
            price: 220,
            image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500",
            description: "Delicious grilled chicken tikka."
        },
        {
            name: "Chicken Lollipop",
            price: 200,
            image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500",
            description: "Crunchy chicken lollipop."
        }
    ],

    "Veg Starters": [
        {
            name: "Paneer Tikka",
            price: 160,
            image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500",
            description: "Soft paneer with spicy masala."
        },
        {
            name: "Veg Manchurian",
            price: 130,
            image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500",
            description: "Crispy vegetable balls."
        },
        {
            name: "Gobi 65",
            price: 120,
            image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500",
            description: "Spicy crispy cauliflower."
        }
    ],

    "Non-Veg Soups": [
        {
            name: "Chicken Soup",
            price: 100,
            image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500",
            description: "Warm and tasty chicken soup."
        },
        {
            name: "Chicken Manchow Soup",
            price: 120,
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500",
            description: "Spicy chicken manchow soup."
        },
        {
            name: "Hot and Sour Chicken Soup",
            price: 130,
            image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500",
            description: "Hot and sour flavored soup."
        }
    ],

    "Veg Soups": [
        {
            name: "Tomato Soup",
            price: 80,
            image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500",
            description: "Fresh tomato creamy soup."
        },
        {
            name: "Sweet Corn Soup",
            price: 90,
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500",
            description: "Healthy sweet corn soup."
        },
        {
            name: "Vegetable Soup",
            price: 100,
            image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500",
            description: "Fresh vegetable soup."
        }
    ],

    "Fish & Sea food": [
        {
            name: "Fish Fry",
            price: 220,
            image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500",
            description: "Crispy and spicy fish fry."
        },
        {
            name: "Prawns Fry",
            price: 250,
            image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500",
            description: "Fresh spicy prawns fry."
        },
        {
            name: "Fish Curry",
            price: 200,
            image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500",
            description: "Traditional fish curry."
        }
    ],

    "Main Course": [
        {
            name: "Chicken Biryani",
            price: 250,
            image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500",
            description: "Authentic spicy chicken biryani."
        },
        {
            name: "Veg Biryani",
            price: 180,
            image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500",
            description: "Delicious vegetable biryani."
        },
        {
            name: "Paneer Butter Masala",
            price: 190,
            image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500",
            description: "Creamy paneer butter masala."
        }
    ],

    "Noodles": [
        {
            name: "Veg Noodles",
            price: 120,
            image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500",
            description: "Fresh vegetable noodles."
        },
        {
            name: "Chicken Noodles",
            price: 160,
            image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500",
            description: "Spicy chicken noodles."
        },
        {
            name: "Schezwan Noodles",
            price: 150,
            image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=500",
            description: "Hot and spicy Schezwan noodles."
        }
    ],

    "Salads": [
        {
            name: "Fresh Vegetable Salad",
            price: 100,
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
            description: "Healthy fresh vegetable salad."
        },
        {
            name: "Fruit Salad",
            price: 120,
            image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500",
            description: "Fresh seasonal fruit salad."
        },
        {
            name: "Green Salad",
            price: 90,
            image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500",
            description: "Fresh green salad."
        }
    ],

    "Desserts": [
        {
            name: "Chocolate Ice Cream",
            price: 100,
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500",
            description: "Rich chocolate ice cream."
        },
        {
            name: "Chocolate Cake",
            price: 150,
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
            description: "Soft and delicious chocolate cake."
        },
        {
            name: "Gulab Jamun",
            price: 80,
            image: "https://images.unsplash.com/photo-1666190092159-5f2b1b1b7c9d?w=500",
            description: "Sweet and soft gulab jamun."
        }
    ]
};


// CART DATA

let cart = [];


// CREATE FOOD DETAILS POPUP

const foodOverlay = document.createElement("div");

foodOverlay.className = "food-details-overlay";

foodOverlay.innerHTML = `
    <div class="food-details-box">
        <button class="close-popup" id="closeFoodPopup">&times;</button>
        <h2 id="foodCategoryTitle"></h2>
        <div class="food-list" id="foodList"></div>
    </div>
`;

document.body.appendChild(foodOverlay);


// CREATE CART POPUP

const cartOverlay = document.createElement("div");

cartOverlay.className = "cart-overlay";

cartOverlay.innerHTML = `
    <div class="cart-box">
        <button class="close-popup" id="closeCartPopup">&times;</button>
        <h2>My Cart</h2>
        <div id="cartItems"></div>
        <div class="cart-total" id="cartTotal">Total: ₹0</div>
    </div>
`;

document.body.appendChild(cartOverlay);


// ADD CART BUTTON TO NAVBAR

const navbar = document.querySelector(".navbar-nav");

const cartButton = document.createElement("button");

cartButton.className = "cart-nav-btn";

cartButton.innerHTML = `
    Cart <span class="cart-count" id="cartCount">0</span>
`;

navbar.appendChild(cartButton);


// OPEN FOOD DETAILS

document.querySelectorAll(".menu-item-link").forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const category = link
            .closest(".menu-item-card")
            .querySelector(".menu-card-title")
            .textContent
            .trim();

        showFoodItems(category);

    });

});


// DISPLAY FOOD ITEMS

function showFoodItems(category) {

    const foodList = document.getElementById("foodList");

    document.getElementById("foodCategoryTitle").textContent = category;

    foodList.innerHTML = "";

    foodItems[category].forEach(function (food) {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}"
                onerror="this.src='https://placehold.co/400x250?text=Food+Image'">

            <h3>${food.name}</h3>

            <p>${food.description}</p>

            <div class="food-price">₹${food.price}</div>

            <button class="add-to-cart-btn">
                Add to Cart
            </button>
        `;

        foodCard.querySelector(".add-to-cart-btn")
            .addEventListener("click", function () {

                addToCart(food);

            });

        foodList.appendChild(foodCard);

    });

    foodOverlay.style.display = "flex";

}


// CLOSE FOOD POPUP

document.getElementById("closeFoodPopup").addEventListener("click", function () {

    foodOverlay.style.display = "none";

});


// ADD FOOD TO CART

function addToCart(food) {

    const existingItem = cart.find(function (item) {

        return item.name === food.name;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: food.name,
            price: food.price,
            quantity: 1
        });

    }

    updateCart();

    alert(food.name + " added to cart!");

}


// OPEN CART

cartButton.addEventListener("click", function () {

    updateCart();

    cartOverlay.style.display = "flex";

});


// CLOSE CART

document.getElementById("closeCartPopup").addEventListener("click", function () {

    cartOverlay.style.display = "none";

});


// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;

    let totalQuantity = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty!</p>
        `;

    }

    cart.forEach(function (item, index) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        totalQuantity += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price} × ${item.quantity} = ₹${itemTotal}</p>
            </div>

            <div class="quantity-controls">
                <button class="decrease-btn">-</button>

                <span>${item.quantity}</span>

                <button class="increase-btn">+</button>
            </div>

            <button class="remove-cart-item">Remove</button>
        `;


        // DECREASE QUANTITY

        cartItem.querySelector(".decrease-btn")
            .addEventListener("click", function () {

                item.quantity--;

                if (item.quantity <= 0) {

                    cart.splice(index, 1);

                }

                updateCart();

            });


        // INCREASE QUANTITY

        cartItem.querySelector(".increase-btn")
            .addEventListener("click", function () {

                item.quantity++;

                updateCart();

            });


        // REMOVE ITEM

        cartItem.querySelector(".remove-cart-item")
            .addEventListener("click", function () {

                cart.splice(index, 1);

                updateCart();

            });


        cartItems.appendChild(cartItem);

    });


    cartCount.textContent = totalQuantity;

    cartTotal.textContent = "Total: ₹" + total;

}


// CLOSE POPUPS WHEN CLICKING OUTSIDE

foodOverlay.addEventListener("click", function (event) {

    if (event.target === foodOverlay) {

        foodOverlay.style.display = "none";

    }

});

cartOverlay.addEventListener("click", function (event) {

    if (event.target === cartOverlay) {

        cartOverlay.style.display = "none";

    }

});