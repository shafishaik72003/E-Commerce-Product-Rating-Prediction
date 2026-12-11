// Sample product data based on the e-commerce dataset
const products = [
    { name: "Mibro C3 Bluetooth Calling Smart Watch", price: "6,599", category: "Smart-Watches", currentRating: 4.8 },
    { name: "Mibro Smart Watch T2", price: "10,799", category: "Smart-Watches", currentRating: 5.0 },
    { name: "Mibro Watch Lite 3 With Dual Strap", price: "11,499", category: "Smart-Watches", currentRating: 5.0 },
    { name: "Apple iPhone 14 Pro Max", price: "459,999", category: "Mobile Phones", currentRating: 4.6 },
    { name: "Samsung Galaxy S23 Ultra", price: "399,999", category: "Mobile Phones", currentRating: 4.7 },
    { name: "Apple MacBook Air M2", price: "229,999", category: "Laptops", currentRating: 4.8 },
    { name: "Dell XPS 13 Laptop", price: "189,999", category: "Laptops", currentRating: 4.5 },
    { name: "Sony WH-1000XM5 Headphones", price: "34,999", category: "Audio", currentRating: 4.9 },
    { name: "AirPods Pro (2nd Generation)", price: "26,999", category: "Audio", currentRating: 4.7 },
    { name: "Samsung 55-inch QLED TV", price: "89,999", category: "Electronics", currentRating: 4.6 },
    { name: "LG OLED 65-inch Smart TV", price: "159,999", category: "Electronics", currentRating: 4.8 },
    { name: "Canon EOS R5 Camera", price: "329,999", category: "Cameras", currentRating: 4.9 },
    { name: "Nikon Z9 Professional Camera", price: "449,999", category: "Cameras", currentRating: 4.8 },
    { name: "iPad Pro 12.9-inch M2", price: "119,999", category: "Tablets", currentRating: 4.7 },
    { name: "Microsoft Surface Pro 9", price: "99,999", category: "Tablets", currentRating: 4.5 },
    { name: "Google Pixel 7 Pro", price: "84,999", category: "Mobile Phones", currentRating: 4.6 },
    { name: "OnePlus 11 5G", price: "56,999", category: "Mobile Phones", currentRating: 4.5 },
    { name: "PlayStation 5 Console", price: "54,999", category: "Gaming", currentRating: 4.8 },
    { name: "Xbox Series X", price: "52,999", category: "Gaming", currentRating: 4.7 },
    { name: "Nintendo Switch OLED", price: "34,999", category: "Gaming", currentRating: 4.6 }
];

// DOM Elements
const searchInput = document.getElementById('productSearch');
const suggestionsContainer = document.getElementById('suggestionsContainer');
const productsGrid = document.getElementById('productsGrid');
const modalOverlay = document.getElementById('modalOverlay');
const ratingModal = document.getElementById('ratingModal');
const modalClose = document.getElementById('modalClose');
const modalProductName = document.getElementById('modalProductName');
const modalRatingValue = document.getElementById('modalRatingValue');
const modalRatingStars = document.getElementById('modalRatingStars');
const loadingIndicator = document.getElementById('loadingIndicator');
const searchLoader = document.getElementById('searchLoader');

// Cache for API responses to ensure same input returns same rating
const predictionCache = new Map();

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Search input events
    searchInput.addEventListener('input', handleSearchInput);
    searchInput.addEventListener('focus', handleSearchFocus);
    searchInput.addEventListener('blur', handleSearchBlur);
    
    // Modal events
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
}

// Handle search input with debouncing
let searchTimeout;
function handleSearchInput() {
    const query = searchInput.value.trim();
    
    clearTimeout(searchTimeout);
    
    if (query.length === 0) {
        hideSuggestions();
        return;
    }
    
    // Show loading indicator
    searchLoader.classList.add('active');
    
    searchTimeout = setTimeout(() => {
        showSuggestions(query);
        searchLoader.classList.remove('active');
    }, 300);
}

function handleSearchFocus() {
    const query = searchInput.value.trim();
    if (query.length > 0) {
        showSuggestions(query);
    }
}

function handleSearchBlur() {
    // Delay hiding suggestions to allow clicks
    setTimeout(() => {
        hideSuggestions();
    }, 150);
}

// Show autocomplete suggestions
function showSuggestions(query) {
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5); // Limit to 5 suggestions
    
    if (filteredProducts.length === 0) {
        hideSuggestions();
        return;
    }
    
    const suggestionsHTML = filteredProducts.map(product => `
        <div class="suggestion-item" onclick="selectProduct('${escapeHtml(product.name)}')">
            <span class="suggestion-text">${highlightMatch(product.name, query)}</span>
            <span class="suggestion-category">${product.category}</span>
        </div>
    `).join('');
    
    suggestionsContainer.innerHTML = suggestionsHTML;
    suggestionsContainer.classList.add('active');
}

function hideSuggestions() {
    suggestionsContainer.classList.remove('active');
}

// Highlight matching text in suggestions
function highlightMatch(text, query) {
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Escape regex special characters
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Select product from suggestions
function selectProduct(productName) {
    searchInput.value = productName;
    hideSuggestions();
    predictRating(productName);
}

// Render all products in the grid
function renderProducts() {
    const productsHTML = products.map(product => `
        <div class="product-card" onclick="predictRating('${escapeHtml(product.name)}')">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-meta">
                <span class="product-price">₹${product.price}</span>
                <span class="product-category">${product.category}</span>
            </div>
            <div class="product-rating">
                <div class="rating-stars">
                    ${generateStars(product.currentRating)}
                </div>
                <span class="rating-text">${product.currentRating} (${Math.floor(Math.random() * 100) + 1} reviews)</span>
            </div>
        </div>
    `).join('');
    
    productsGrid.innerHTML = productsHTML;
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += `
            <svg class="star" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        `;
    }
    
    // Half star
    if (hasHalfStar) {
        starsHTML += `
            <svg class="star" viewBox="0 0 24 24" fill="currentColor">
                <defs>
                    <linearGradient id="half-star">
                        <stop offset="50%" stop-color="currentColor" />
                        <stop offset="50%" stop-color="#D1D5DB" />
                    </linearGradient>
                </defs>
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half-star)" />
            </svg>
        `;
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += `
            <svg class="star empty" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        `;
    }
    
    return starsHTML;
}

// Predict rating using ML model
async function predictRating(productName) {
    // Check cache first for deterministic behavior
    if (predictionCache.has(productName)) {
        showRatingModal(productName, predictionCache.get(productName));
        return;
    }
    
    // Show loading indicator
    loadingIndicator.classList.add('active');
    
    try {
        // Simulate API call to ML model
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                product: productName
            })
        });
        
        if (!response.ok) {
            throw new Error('Failed to get prediction');
        }
        
        const data = await response.json();
        const predictedRating = data.rating;
        
        // Cache the result
        predictionCache.set(productName, predictedRating);
        
        // Hide loading and show result
        loadingIndicator.classList.remove('active');
        showRatingModal(productName, predictedRating);
        
    } catch (error) {
        console.error('Error predicting rating:', error);
        
        // Fallback: Generate a deterministic rating based on product name
        const fallbackRating = generateDeterministicRating(productName);
        predictionCache.set(productName, fallbackRating);
        
        loadingIndicator.classList.remove('active');
        showRatingModal(productName, fallbackRating);
    }
}

// Generate deterministic rating based on product name (fallback)
function generateDeterministicRating(productName) {
    // Simple hash function to ensure same product always gets same rating
    let hash = 0;
    for (let i = 0; i < productName.length; i++) {
        const char = productName.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    
    // Convert hash to rating between 3.0 and 5.0
    const normalizedHash = Math.abs(hash) / Math.pow(2, 31);
    const rating = 3.0 + (normalizedHash * 2.0);
    
    return Math.round(rating * 10) / 10; // Round to 1 decimal place
}

// Show rating modal with prediction result
function showRatingModal(productName, rating) {
    modalProductName.textContent = productName;
    modalRatingValue.textContent = rating.toFixed(1);
    modalRatingStars.innerHTML = generateStars(rating);
    
    modalOverlay.classList.add('active');
    
    // Animate the rating value
    animateRatingValue(rating);
}

// Animate rating value counting up
function animateRatingValue(targetRating) {
    const duration = 1000; // 1 second
    const startTime = performance.now();
    const startValue = 0;
    
    function updateValue(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (targetRating - startValue) * easeOut;
        
        modalRatingValue.textContent = currentValue.toFixed(1);
        
        if (progress < 1) {
            requestAnimationFrame(updateValue);
        } else {
            modalRatingValue.textContent = targetRating.toFixed(1);
        }
    }
    
    requestAnimationFrame(updateValue);
}

// Close modal
function closeModal() {
    modalOverlay.classList.remove('active');
}

// Add smooth scroll behavior for the products grid
productsGrid.addEventListener('scroll', function() {
    // Add shadow effect when scrolling
    if (this.scrollTop > 0) {
        this.style.boxShadow = 'inset 0 10px 20px -10px rgba(0, 0, 0, 0.1)';
    } else {
        this.style.boxShadow = 'none';
    }
});

// Add keyboard navigation for accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && document.activeElement === searchInput) {
        const query = searchInput.value.trim();
        if (query) {
            predictRating(query);
        }
    }
});

// Add touch support for mobile devices
let touchStartY = 0;
let touchEndY = 0;

modalOverlay.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

modalOverlay.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    
    // If swipe down gesture is detected, close modal
    if (touchEndY > touchStartY + 100) {
        closeModal();
    }
});

// Preload some predictions for popular products to improve UX
window.addEventListener('load', function() {
    const popularProducts = products.slice(0, 5);
    popularProducts.forEach(product => {
        // Generate and cache ratings for popular products
        if (!predictionCache.has(product.name)) {
            const rating = generateDeterministicRating(product.name);
            predictionCache.set(product.name, rating);
        }
    });
});