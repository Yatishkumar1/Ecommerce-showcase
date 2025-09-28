document.addEventListener('DOMContentLoaded', () => {

    // --- Sample Product Data ---
    const products = [
        {
            id: 1,
            name: "Wireless Headphones",
            category: "electronics",
            price: "₹1999.01",
            imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop",
            description: "High-fidelity wireless headphones with noise-cancellation and a 20-hour battery life."
        },
        {
            id: 2,
            name: "Classic T-Shirt",
            category: "apparel",
            price: "₹291.00",
            imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1980&auto=format&fit=crop",
            description: "A comfortable and stylish 100% cotton t-shirt, available in various sizes and colors."
        },
        {
            id: 3,
            name: "Running Shoes",
            category: "footwear",
            price: "₹2001.00",
            imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Lightweight and durable running shoes designed for maximum comfort and performance."
        },
        {
            id: 4,
            name: "Smart Watch",
            category: "electronics",
            price: "₹1991.51",
            imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1964&auto=format&fit=crop",
            description: "Stay connected with this sleek smartwatch featuring fitness tracking and notification alerts."
        },
        {
            id: 5,
            name: "Denim Jacket",
            category: "apparel",
            price: "₹1501.00",
            imageUrl: "https://plus.unsplash.com/premium_photo-1671030274122-b6ac34f87b8b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fGRlbmltJTIwamFja2V0fGVufDB8fDB8fHww",
            description: "A timeless denim jacket that adds a cool, casual layer to any outfit."
        },
        {
            id: 6,
            name: "Leather Boots",
            category: "footwear",
            price: "₹7451.00",
            imageUrl: "https://images.unsplash.com/photo-1638609348722-aa2a3a67db26?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fGxlYXRoZXIlMjBib290c3xlbnwwfHwwfHx8MA%3D%3D",
            description: "Handcrafted leather boots perfect for any season, combining style and durability."
        },
        {
            id: 7,
            name: "Denim Jeans",
            category: "apparel",
            price: "₹2501.00",
            imageUrl: "https://images.unsplash.com/photo-1637689071204-29c76f78eb05?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "One of the best denim jeans,it is also stretchable."
        },
        {
            id: 8,
            name: "Hoodie",
            category: "apparel",
            price: "₹2011.00",
            imageUrl: "https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Classic unisex hoodie made from soft, breathable cotton blend for everyday comfort."
        },
        {
            id: 9,
            name: "Air Jordan",
            category: "footwear",
            price: "₹7101.00",
            imageUrl: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Iconic Air Jordan sneakers featuring premium materials, cushioned midsole, and timeless basketball-inspired design."
        },
        {
            id: 10,
            name: "Macbook",
            category: "electronics",
            price: "$1251.00",
            imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Elegant Apple MacBook delivering top-tier performance, brilliant Retina visuals, and up to 18 hours of battery on the go"
        },
        {
            id: 11,
            name: "Wireless Keyboard",
            category: "electronics",
            price: "₹951.00",
            imageUrl: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Compact wireless keyboard featuring quiet, low-profile keys, long-lasting battery, and seamless multi-device pairing."
        },
        {
            id: 12,
            name: "Casual Shoes",
            category: "footwear",
            price: "₹951.00",
            imageUrl: "https://images.unsplash.com/photo-1562183241-b937e95585b6?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Breathable casual shoes with cushioned insoles and durable rubber outsole for all-day support."
        },
    ];

    // --- DOM Elements ---
    const gallery = document.getElementById('product-gallery');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('product-modal');
    const closeModalBtn = document.querySelector('.close-btn');

    // --- Functions ---

    // Function to display products in the gallery
    const displayProducts = (filteredProducts) => {
        gallery.innerHTML = ''; // Clear existing products
        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.dataset.id = product.id;
            productCard.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.price}</p>
                </div>
            `;
            gallery.appendChild(productCard);
        });
    };

    // Function to open the modal with product details
    const openModal = (productId) => {
        const product = products.find(p => p.id === parseInt(productId));
        if (product) {
            document.getElementById('modal-img').src = product.imageUrl;
            document.getElementById('modal-title').textContent = product.name;
            document.getElementById('modal-price').textContent = product.price;
            document.getElementById('modal-description').textContent = product.description;
            modal.classList.remove('hidden');
        }
    };

    // Function to close the modal
    const closeModal = () => {
        modal.classList.add('hidden');
    };

    // --- Event Listeners ---

    // Filter button clicks
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Manage active button style
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.dataset.category;
            if (category === 'all') {
                displayProducts(products);
            } else {
                const filteredProducts = products.filter(product => product.category === category);
                displayProducts(filteredProducts);
            }
        });
    });

    // Product card clicks (using event delegation)
    gallery.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        if (card) {
            openModal(card.dataset.id);
        }
    });

    // Modal close events
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) { // Close if clicked on the overlay background
            closeModal();
        }
    });

    // --- Initial Load ---
    displayProducts(products);
});