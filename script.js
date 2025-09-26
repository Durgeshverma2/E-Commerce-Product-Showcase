const products = {
    1: {
        name: "Premium Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Experience crystal-clear audio with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and memory foam ear cushions for maximum comfort during extended use.",
        features: [
            "Active noise cancellation technology",
            "30-hour battery life",
            "Bluetooth 5.0 with 30ft range",
            "Memory foam ear cushions",
            "Built-in microphone for calls"
        ],
        rating: 4.5,
        reviews: [
            { name: "Rahul Sharma", rating: 5, date: "2023-10-15", text: "These headphones are amazing! Noise cancellation is perfect and battery lasts long." },
            { name: "Priya Verma", rating: 4, date: "2023-10-10", text: "Great sound quality, very comfortable. Slightly heavy after long use." }
        ]
    },
    2: {
        name: "Organic Cotton T-Shirt",
        price: 999,
        image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dCUyMHNoaXJ0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
        description: "Made from 100% certified organic cotton, comfortable and eco-friendly. Classic fit for daily wear.",
        features: [
            "100% certified organic cotton",
            "Classic regular fit",
            "Machine washable",
            "Available in multiple colors",
            "Ethically produced"
        ],
        rating: 4,
        reviews: [
            { name: "Ankit Gupta", rating: 5, date: "2023-10-18", text: "Very comfortable and fits perfectly. Love that it's organic!" },
            { name: "Neha Singh", rating: 4, date: "2023-10-05", text: "Good quality shirt, shrank slightly after washing." }
        ]
    },
    3: {
        name: "Ceramic Pour Over Coffee Maker",
        price: 1999,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c291cmNlciUyMHBvdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Brew perfect coffee with handcrafted ceramic pour over coffee maker.",
        features: [
            "Handcrafted ceramic construction",
            "Optimal extraction design",
            "Easy to clean",
            "Includes permanent filter",
            "Dishwasher safe"
        ],
        rating: 5,
        reviews: [
            { name: "Suresh Reddy", rating: 5, date: "2023-10-20", text: "Makes the best coffee at home. Beautiful design!" },
            { name: "Kavita Mehta", rating: 5, date: "2023-09-28", text: "Perfect cup every time. I love it!" }
        ]
    },
    4: {
        name: "Vintage Leather Backpack",
        price: 899,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFnfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
        description: "Genuine leather vintage-style backpack with multiple compartments and padded straps.",
        features: [
            "Genuine leather construction",
            "Multiple compartments",
            "Padded laptop sleeve",
            "Adjustable shoulder straps",
            "Vintage brass hardware"
        ],
        rating: 4.5,
        reviews: [
            { name: "Manish Kapoor", rating: 5, date: "2023-10-12", text: "Stylish and functional. High-quality leather and comfortable." },
            { name: "Sonal Joshi", rating: 4, date: "2023-10-08", text: "Beautiful backpack with lots of space. Zippers sometimes stuck." }
        ]
    },
    5: {
        name: "Fitness Smart Watch",
        price: 1599,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNtYXJ0JTIwd2F0Y2h8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
        description: "Track your fitness goals with heart rate, sleep, and notifications.",
        features: [
            "Heart rate monitoring",
            "Sleep tracking",
            "Water resistant up to 50m",
            "7-day battery life",
            "Smart notifications"
        ],
        rating: 4,
        reviews: [
            { name: "Rohit Kumar", rating: 4, date: "2023-10-22", text: "Great for workouts. Battery lasts long." },
            { name: "Pooja Sharma", rating: 3, date: "2023-10-14", text: "Works well but app could improve." }
        ]
    },
    6: {
        name: "Modern LED Desk Lamp",
        price: 499,
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGxhbXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
        description: "LED desk lamp with adjustable brightness and flexible gooseneck.",
        features: [
            "Energy-efficient LED technology",
            "Touch control interface",
            "5 brightness levels",
            "Flexible gooseneck design",
            "USB charging port"
        ],
        rating: 3.5,
        reviews: [
            { name: "Vikram Desai", rating: 4, date: "2023-10-16", text: "Perfect for home office. Adjustable brightness is great." },
            { name: "Radhika Nair", rating: 3, date: "2023-10-05", text: "Good lamp but base is lightweight and tips over easily." }
        ]
    }
};

const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');
const modal = document.getElementById('productModal');
const closeModal = document.querySelector('.close-modal');
const viewButtons = document.querySelectorAll('.view-btn');
const cartButtons = document.querySelectorAll('.cart-btn');
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const decreaseQty = document.getElementById('decreaseQty');
const increaseQty = document.getElementById('increaseQty');
const productQty = document.getElementById('productQty');
const modalAddToCart = document.getElementById('modalAddToCart');
const reviewsContainer = document.getElementById('reviewsContainer');
const submitReview = document.getElementById('submitReview');

let cart = [];
let currentProductId = null;

updateCartCount();

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const filter = button.getAttribute('data-filter');
        productCards.forEach(card => {
            card.style.display = (filter === 'all' || card.getAttribute('data-category') === filter) ? 'block' : 'none';
        });
    });
});


viewButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productId = button.getAttribute('data-product');
        currentProductId = productId;
        const product = products[productId];
        if (product) {
            document.getElementById('modalImg').src = product.image;
            document.getElementById('modalTitle').textContent = product.name;
            document.getElementById('modalPrice').textContent = `₹${product.price.toLocaleString()}`;
            document.getElementById('modalDescription').textContent = product.description;
            document.getElementById('modalRating').innerHTML = `${generateStars(product.rating)} <span>${product.rating} (${product.reviews.length} reviews)</span>`;
            
            const featuresList = document.getElementById('modalFeatures');
            featuresList.innerHTML = '';
            product.features.forEach(feature => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-check"></i> ${feature}`;
                featuresList.appendChild(li);
            });

            productQty.value = 1;
            loadReviews(product.reviews);
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

cartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productId = button.getAttribute('data-product');
        addToCart(productId, 1);
    });
});

modalAddToCart.addEventListener('click', () => {
    if (currentProductId) {
        const quantity = parseInt(productQty.value);
        addToCart(currentProductId, quantity);
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

decreaseQty.addEventListener('click', () => {
    if (parseInt(productQty.value) > 1) productQty.value = parseInt(productQty.value) - 1;
});
increaseQty.addEventListener('click', () => productQty.value = parseInt(productQty.value) + 1);

cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
});
closeCart.addEventListener('click', closeCartSidebar);
overlay.addEventListener('click', closeCartSidebar);

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = 'auto';
}

submitReview.addEventListener('click', () => {
    const name = document.getElementById('reviewerName').value;
    const rating = document.getElementById('reviewRating').value;
    const text = document.getElementById('reviewText').value;
    
    if (!name || !text) return alert('Please fill in all fields');

    if (currentProductId) {
        const newReview = {
            name,
            rating: parseInt(rating),
            date: new Date().toISOString().split('T')[0],
            text
        };
        products[currentProductId].reviews.push(newReview);
        const totalRating = products[currentProductId].reviews.reduce((sum, review) => sum + review.rating, 0);
        products[currentProductId].rating = (totalRating / products[currentProductId].reviews.length).toFixed(1);
        loadReviews(products[currentProductId].reviews);
        document.getElementById('reviewerName').value = '';
        document.getElementById('reviewRating').value = '5';
        document.getElementById('reviewText').value = '';
        alert('Thank you for your review!');
    }
});

function addToCart(productId, quantity) {
    const product = products[productId];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) existingItem.quantity += quantity;
    else cart.push({ id: productId, name: product.name, price: product.price, image: product.image, quantity });

    updateCartCount();
    updateCartDisplay();

    const confirmation = document.createElement('div');
    confirmation.textContent = `${quantity} ${product.name} added to cart!`;
    confirmation.style.position = 'fixed';
    confirmation.style.bottom = '20px';
    confirmation.style.right = '20px';
    confirmation.style.background = '#2ecc71';
    confirmation.style.color = 'white';
    confirmation.style.padding = '10px 20px';
    confirmation.style.borderRadius = '5px';
    confirmation.style.zIndex = '1000';
    confirmation.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
    document.body.appendChild(confirmation);
    setTimeout(() => document.body.removeChild(confirmation), 3000);
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = 'Total: ₹0';
        return;
    }
    
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                <div class="cart-item-quantity">
                    <button class="decrease" data-id="${item.id}">-</button>
                    <input type="number" value="${item.quantity}" min="1" readonly>
                    <button class="increase" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = `Total: ₹${total.toLocaleString()}`;

    document.querySelectorAll('.decrease').forEach(btn => btn.addEventListener('click', e => {
        const id = e.target.getAttribute('data-id');
        const item = cart.find(item => item.id === id);
        if (item.quantity > 1) item.quantity--;
        else cart = cart.filter(i => i.id !== id);
        updateCartCount(); updateCartDisplay();
    }));

    document.querySelectorAll('.increase').forEach(btn => btn.addEventListener('click', e => {
        const id = e.target.getAttribute('data-id');
        const item = cart.find(item => item.id === id);
        item.quantity++;
        updateCartCount(); updateCartDisplay();
    }));

    document.querySelectorAll('.remove-item').forEach(btn => btn.addEventListener('click', e => {
        const id = e.target.closest('.remove-item').getAttribute('data-id');
        cart = cart.filter(item => item.id !== id);
        updateCartCount(); updateCartDisplay();
    }));
}

function loadReviews(reviews) {
    reviewsContainer.innerHTML = '';
    if (reviews.length === 0) return reviewsContainer.innerHTML = '<p>No reviews yet. Be the first to review!</p>';
    reviews.forEach(review => {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review';
        reviewElement.innerHTML = `
            <div class="review-header">
                <span class="reviewer">${review.name}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="review-rating">${generateStars(review.rating)}</div>
            <p>${review.text}</p>
        `;
        reviewsContainer.appendChild(reviewElement);
    });
}

function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
    if (hasHalfStar) stars += '<i class="fas fa-star-half-alt"></i>';
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) stars += '<i class="far fa-star"></i>';
    return stars;
}
