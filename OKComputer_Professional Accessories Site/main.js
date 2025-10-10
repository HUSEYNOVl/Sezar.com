// Luxury Accessories Business - Main JavaScript File
// Handles all interactions, animations, and functionality

// Global State Management
const AppState = {
    cart: JSON.parse(localStorage.getItem('luxuryCart')) || [],
    currentFilters: {
        category: 'all',
        priceRange: [0, 5000],
        colors: [],
        materials: []
    },
    products: [],
    isLoading: false
};

// Product Database
const PRODUCTS = [
    // Luxury Watches
    {
        id: 1,
        name: "Swiss Chronograph Classic",
        category: "watches",
        price: 2850,
        image: "https://kimi-web-img.moonshot.cn/img/cstimepieces.com/6e334a4a2e99196e264c70ba4b65144cf2177123.jpg",
        colors: ["silver", "gold"],
        materials: ["steel", "leather"],
        rating: 4.8,
        description: "Precision Swiss movement with classic leather strap and sapphire crystal."
    },
    {
        id: 2,
        name: "Minimalist Timepiece",
        category: "watches",
        price: 1650,
        image: "https://kimi-web-img.moonshot.cn/img/cstimepieces.com/6e334a4a2e99196e264c70ba4b65144cf2177123.jpg",
        colors: ["silver", "black"],
        materials: ["steel", "leather"],
        rating: 4.6,
        description: "Clean, modern design with premium materials and exceptional craftsmanship."
    },
    {
        id: 3,
        name: "Heritage Automatic Watch",
        category: "watches",
        price: 3200,
        image: "https://kimi-web-img.moonshot.cn/img/cstimepieces.com/6e334a4a2e99196e264c70ba4b65144cf2177123.jpg",
        colors: ["gold", "brown"],
        materials: ["gold", "leather"],
        rating: 4.9,
        description: "Traditional automatic movement in a sophisticated gold case."
    },
    // Fine Jewelry
    {
        id: 4,
        name: "Diamond Solitaire Necklace",
        category: "jewelry",
        price: 1850,
        image: "https://kimi-web-img.moonshot.cn/img/zoom.jewelryimages.net/1318fccd02c293ccfbfe7fa94d5a8a24e3a5fe99.jpg",
        colors: ["gold", "silver"],
        materials: ["gold", "diamond"],
        rating: 4.7,
        description: "Brilliant cut diamond pendant on delicate gold chain."
    },
    {
        id: 5,
        name: "Pearl Elegance Set",
        category: "jewelry",
        price: 950,
        image: "https://kimi-web-img.moonshot.cn/img/www.sydneyevan.com/075902fa7572a7ff874db580d1dfea36c0153a2d.jpg",
        colors: ["gold", "white"],
        materials: ["gold", "pearl"],
        rating: 4.5,
        description: "Lustrous pearls with gold accents, perfect for any occasion."
    },
    {
        id: 6,
        name: "Statement Gold Bracelet",
        category: "jewelry",
        price: 1250,
        image: "https://kimi-web-img.moonshot.cn/img/www.midwinter.co/4b9c32169a04b91c2ef833c5d0efabd11f5cffda.jpg",
        colors: ["gold"],
        materials: ["gold"],
        rating: 4.8,
        description: "Bold gold bracelet with intricate link design and secure clasp."
    },
    // Designer Handbags
    {
        id: 7,
        name: "Classic Leather Tote",
        category: "bags",
        price: 1850,
        image: "https://kimi-web-img.moonshot.cn/img/img4.dhresource.com/e25ff777e6cc24f1af44ec9f50f63ec1768e335b.jpg",
        colors: ["brown", "black", "tan"],
        materials: ["leather"],
        rating: 4.7,
        description: "Spacious tote crafted from premium leather with reinforced handles."
    },
    {
        id: 8,
        name: "Evening Clutch Collection",
        category: "bags",
        price: 650,
        image: "https://kimi-web-img.moonshot.cn/img/www.darveys.com/1dce3abdcf16ff645fb6d2addd96cefe5398df98.jpg",
        colors: ["black", "gold", "silver"],
        materials: ["leather", "satin"],
        rating: 4.4,
        description: "Elegant evening clutch with chain strap and magnetic closure."
    },
    {
        id: 9,
        name: "Crossbody Essential",
        category: "bags",
        price: 1250,
        image: "https://kimi-web-img.moonshot.cn/img/www.florenceleathermarket.com/0f074d3cb2e32ec9bb8256aeca35e5d3f879dee4.jpg",
        colors: ["brown", "black", "red"],
        materials: ["leather"],
        rating: 4.6,
        description: "Compact crossbody bag with adjustable strap and organized interior."
    },
    // Premium Accessories
    {
        id: 10,
        name: "Designer Sunglasses",
        category: "accessories",
        price: 350,
        image: "https://kimi-web-img.moonshot.cn/img/blogdesigneroptics.com/51d9014140dd5025f176022a5c171046c5227e2d.jpg",
        colors: ["black", "brown", "gold"],
        materials: ["acetate", "metal"],
        rating: 4.3,
        description: "UV protection lenses in stylish frames with premium finish."
    },
    {
        id: 11,
        name: "Luxury Leather Belt",
        category: "accessories",
        price: 450,
        image: "https://kimi-web-img.moonshot.cn/img/img4.dhresource.com/7fe7d88e9194916d31c469f058cf4023df9b0646.jpg",
        colors: ["brown", "black"],
        materials: ["leather", "metal"],
        rating: 4.5,
        description: "Handcrafted leather belt with polished metal buckle."
    },
    {
        id: 12,
        name: "Premium Wallet Collection",
        category: "accessories",
        price: 380,
        image: "https://kimi-web-img.moonshot.cn/img/www.st-dupont.com/8cf4156f8d61e7d8dd1f59f5260dfc82265c00b8.png",
        colors: ["brown", "black"],
        materials: ["leather"],
        rating: 4.4,
        description: "Slim bifold wallet with multiple card slots and bill compartment."
    }
];

// Initialize App
function initializeApp() {
    AppState.products = PRODUCTS;
    updateCartDisplay();
    initializeAnimations();
    setupEventListeners();
    
    // Page-specific initialization
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            initializeHomepage();
            break;
        case 'products':
            initializeProductsPage();
            break;
        case 'about':
            initializeAboutPage();
            break;
        case 'contact':
            initializeContactPage();
            break;
    }
}

// Utility Functions
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('products.html')) return 'products';
    if (path.includes('about.html')) return 'about';
    if (path.includes('contact.html')) return 'contact';
    return 'index';
}

function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(price);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Cart Management
function addToCart(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = AppState.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        AppState.cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartDisplay();
    showCartNotification(product.name);
    animateCartIcon();
}

function removeFromCart(productId) {
    AppState.cart = AppState.cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
}

function updateCartQuantity(productId, quantity) {
    const item = AppState.cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(0, quantity);
        if (item.quantity === 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartDisplay();
        }
    }
}

function getCartTotal() {
    return AppState.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartItemCount() {
    return AppState.cart.reduce((count, item) => count + item.quantity, 0);
}

function saveCart() {
    localStorage.setItem('luxuryCart', JSON.stringify(AppState.cart));
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const cartItems = document.getElementById('cart-items');
    
    if (cartCount) {
        const count = getCartItemCount();
        cartCount.textContent = count;
        cartCount.style.display = count > 0 ? 'block' : 'none';
    }
    
    if (cartTotal) {
        cartTotal.textContent = formatPrice(getCartTotal());
    }
    
    if (cartItems) {
        renderCartItems();
    }
}

function renderCartItems() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;
    
    cartItems.innerHTML = AppState.cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
                <div class="cart-item-controls">
                    <button class="quantity-btn minus" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">×</button>
                </div>
            </div>
        </div>
    `).join('');
}

function showCartNotification(productName) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">✓</span>
            <span class="notification-text">${productName} added to cart</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
}

function animateCartIcon() {
    const cartIcon = document.getElementById('cart-icon');
    if (cartIcon) {
        cartIcon.classList.add('bounce');
        setTimeout(() => cartIcon.classList.remove('bounce'), 600);
    }
}

// Product Filtering
function filterProducts(filters = AppState.currentFilters) {
    AppState.currentFilters = filters;
    
    let filteredProducts = [...AppState.products];
    
    // Category filter
    if (filters.category !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.category === filters.category
        );
    }
    
    // Price range filter
    filteredProducts = filteredProducts.filter(product => 
        product.price >= filters.priceRange[0] && 
        product.price <= filters.priceRange[1]
    );
    
    // Color filter
    if (filters.colors.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            filters.colors.some(color => product.colors.includes(color))
        );
    }
    
    // Material filter
    if (filters.materials.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            filters.materials.some(material => product.materials.includes(material))
        );
    }
    
    renderProductGrid(filteredProducts);
}

function renderProductGrid(products) {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-overlay">
                    <button class="quick-view-btn" onclick="openQuickView(${product.id})">
                        Quick View
                    </button>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-text">(${product.rating})</span>
                </div>
                <p class="product-price">${formatPrice(product.price)}</p>
            </div>
        </div>
    `).join('');
    
    // Animate product cards
    animateProductCards();
}

function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star filled">★</span>';
    }
    
    if (hasHalfStar) {
        stars += '<span class="star half">★</span>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<span class="star empty">★</span>';
    }
    
    return stars;
}

// Quick View Modal
function openQuickView(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('quick-view-modal');
    const modalContent = document.getElementById('quick-view-content');
    
    modalContent.innerHTML = `
        <div class="quick-view-container">
            <div class="quick-view-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="quick-view-details">
                <h2 class="quick-view-title">${product.name}</h2>
                <div class="quick-view-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-text">(${product.rating})</span>
                </div>
                <p class="quick-view-price">${formatPrice(product.price)}</p>
                <p class="quick-view-description">${product.description}</p>
                <div class="quick-view-colors">
                    <h4>Colors:</h4>
                    <div class="color-options">
                        ${product.colors.map(color => `
                            <button class="color-option ${color}" data-color="${color}"></button>
                        `).join('')}
                    </div>
                </div>
                <div class="quick-view-actions">
                    <button class="add-to-cart-btn large" onclick="addToCart(${product.id}); closeQuickView();">
                        Add to Cart
                    </button>
                    <button class="wishlist-btn" onclick="addToWishlist(${product.id})">
                        ♡ Wishlist
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Animate modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

function closeQuickView() {
    const modal = document.getElementById('quick-view-modal');
    modal.classList.remove('show');
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Animations
function initializeAnimations() {
    // Scroll animations
    if (typeof anime !== 'undefined') {
        setupScrollAnimations();
    }
    
    // Text animations
    animateTextElements();
}

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Stagger animation for child elements
                const children = entry.target.querySelectorAll('.stagger-child');
                if (children.length > 0) {
                    anime({
                        targets: children,
                        translateY: [20, 0],
                        opacity: [0, 1],
                        delay: anime.stagger(100),
                        duration: 600,
                        easing: 'easeOutQuart'
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
}

function animateTextElements() {
    // Animate hero text
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && typeof anime !== 'undefined') {
        anime({
            targets: heroTitle,
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 1000,
            delay: 500,
            easing: 'easeOutQuart'
        });
    }
}

function animateProductCards() {
    if (typeof anime !== 'undefined') {
        anime({
            targets: '.product-card',
            translateY: [30, 0],
            opacity: [0, 1],
            delay: anime.stagger(100),
            duration: 600,
            easing: 'easeOutQuart'
        });
    }
}

// Event Listeners
function setupEventListeners() {
    // Navigation
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('show');
        });
    }
    
    // Cart toggle
    const cartToggle = document.getElementById('cart-toggle');
    const cartDropdown = document.getElementById('cart-dropdown');
    
    if (cartToggle && cartDropdown) {
        cartToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            cartDropdown.classList.toggle('show');
        });
        
        // Close cart when clicking outside
        document.addEventListener('click', (e) => {
            if (!cartDropdown.contains(e.target) && !cartToggle.contains(e.target)) {
                cartDropdown.classList.remove('show');
            }
        });
    }
    
    // Modal close
    const modalClose = document.querySelector('.modal-close');
    const quickViewModal = document.getElementById('quick-view-modal');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeQuickView);
    }
    
    if (quickViewModal) {
        quickViewModal.addEventListener('click', (e) => {
            if (e.target === quickViewModal) {
                closeQuickView();
            }
        });
    }
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

// Form Handlers
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate form submission
    showNotification('Thank you for subscribing!', 'success');
    e.target.reset();
}

function handleContactSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Simulate form submission
    showNotification('Thank you for your message. We will get back to you soon!', 'success');
    e.target.reset();
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 4000);
}

// Page-specific initialization
function initializeHomepage() {
    // Initialize hero carousel if on homepage
    if (typeof Splide !== 'undefined') {
        const heroCarousel = document.getElementById('hero-carousel');
        if (heroCarousel) {
            new Splide(heroCarousel, {
                type: 'loop',
                autoplay: true,
                interval: 5000,
                pauseOnHover: true,
                arrows: false,
                pagination: true
            }).mount();
        }
    }
    
    // Initialize featured products
    renderFeaturedProducts();
}

function initializeProductsPage() {
    renderProductGrid(AppState.products);
    setupFilters();
}

function initializeAboutPage() {
    // Initialize timeline or other about-specific features
    setupScrollAnimations();
}

function initializeContactPage() {
    // Initialize contact form enhancements
    setupScrollAnimations();
}

function renderFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;
    
    const featuredProducts = AppState.products.slice(0, 8);
    
    featuredContainer.innerHTML = featuredProducts.map(product => `
        <div class="featured-product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3 class="featured-product-name">${product.name}</h3>
            <p class="featured-product-price">${formatPrice(product.price)}</p>
            <button class="featured-product-btn" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join('');
}

function setupFilters() {
    const categoryFilters = document.querySelectorAll('.category-filter');
    const priceSlider = document.getElementById('price-slider');
    const colorFilters = document.querySelectorAll('.color-filter');
    const materialFilters = document.querySelectorAll('.material-filter');
    const sortSelect = document.getElementById('sort-select');
    
    // Category filters
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active state
            categoryFilters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
            
            // Update filter
            AppState.currentFilters.category = filter.dataset.category;
            filterProducts();
        });
    });
    
    // Price slider
    if (priceSlider) {
        priceSlider.addEventListener('input', debounce((e) => {
            const maxPrice = parseInt(e.target.value);
            AppState.currentFilters.priceRange = [0, maxPrice];
            filterProducts();
        }, 300));
    }
    
    // Color filters
    colorFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            const color = filter.dataset.color;
            
            if (filter.classList.contains('active')) {
                filter.classList.remove('active');
                AppState.currentFilters.colors = AppState.currentFilters.colors.filter(c => c !== color);
            } else {
                filter.classList.add('active');
                AppState.currentFilters.colors.push(color);
            }
            
            filterProducts();
        });
    });
    
    // Material filters
    materialFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            const material = filter.dataset.material;
            
            if (filter.classList.contains('active')) {
                filter.classList.remove('active');
                AppState.currentFilters.materials = AppState.currentFilters.materials.filter(m => m !== material);
            } else {
                filter.classList.add('active');
                AppState.currentFilters.materials.push(material);
            }
            
            filterProducts();
        });
    });
    
    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            const sortBy = e.target.value;
            sortProducts(sortBy);
        });
    }
}

function sortProducts(sortBy) {
    let sortedProducts = [...AppState.products];
    
    switch(sortBy) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // Keep original order
            break;
    }
    
    renderProductGrid(sortedProducts);
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);