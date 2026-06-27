/* ==========================================================================
   Aura Hijab - Application Logic
   ========================================================================== */

// 1. Product Database
const PRODUCTS = [
    {
        id: 1,
        title: "Terracotta Dream Hijab",
        fabric: "Premium Modal",
        category: "modal",
        price: 699,
        image: "hijab_terracotta.png",
        rating: 4.9,
        reviewsCount: 124,
        description: "Our signature Terracotta Dream hijab is made of premium modal fibers. Extremely soft, lightweight, and naturally breathable with a rich clay-earth color that matches beautifully with warm seasonal palettes.",
        colors: [
            { name: "Terracotta", hex: "#C86B55" },
            { name: "Dusty Rose", hex: "#E09A90" },
            { name: "Sage", hex: "#8FA89B" }
        ]
    },
    {
        id: 2,
        title: "Emerald Glow Hijab",
        fabric: "Luxury Satin Silk",
        category: "satin",
        price: 1199,
        image: "hijab_emerald.png",
        rating: 4.8,
        reviewsCount: 98,
        description: "Step into luxury with the Emerald Glow. Crafted from high-grade satin silk with a subtle shimmer. Designed with an elegant, non-slip interior draping that stays secure all day.",
        colors: [
            { name: "Emerald", hex: "#2A6F4E" },
            { name: "Golden Sand", hex: "#DDA15E" },
            { name: "Lavender", hex: "#9C85B2" }
        ]
    },
    {
        id: 3,
        title: "Dusty Rose Hijab",
        fabric: "Soft Breathable Georgette",
        category: "georgette",
        price: 499,
        image: "hijab_rose.png",
        rating: 4.7,
        reviewsCount: 86,
        description: "A soft, pastel dusty rose hijab fashioned from premium georgette fabric. Designed to be light and airy, perfect for hot weather and everyday styling.",
        colors: [
            { name: "Dusty Rose", hex: "#E09A90" },
            { name: "Terracotta", hex: "#C86B55" },
            { name: "Lavender", hex: "#9C85B2" }
        ]
    },
    {
        id: 4,
        title: "Lavender Haze Hijab",
        fabric: "Ribbed Comfort Jersey",
        category: "jersey",
        price: 399,
        image: "hijab_lavender.png",
        rating: 4.9,
        reviewsCount: 153,
        description: "Perfect for active lifestyles, the Lavender Haze is made of ribbed comfort jersey fabric. Features lightweight stretchiness, no ironing required, and stays firmly in place.",
        colors: [
            { name: "Lavender", hex: "#9C85B2" },
            { name: "Sage", hex: "#8FA89B" },
            { name: "Dusty Rose", hex: "#E09A90" }
        ]
    }
];

// 2. State Variables
let cart = [];
let appliedPromo = null;
let selectedShipping = "standard"; // standard or express
let activeDeliveryDate = null;
let trackingInterval = null;

const PROMO_CODES = {
    "AURA10": 0.10, // 10% off
    "WELCOME5": 0.05 // 5% off
};

// 3. DOM Elements
const bodyEl = document.body;
const mainHeader = document.getElementById("main-header");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const cartToggleBtn = document.getElementById("cart-toggle-btn");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");
const closeMobileNav = document.getElementById("close-mobile-nav");
const cartDrawer = document.getElementById("cart-drawer");
const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsList = document.getElementById("cart-items-list");
const emptyCartMsg = document.getElementById("empty-cart-msg");
const cartFooter = document.getElementById("cart-footer");
const cartCountBadge = document.getElementById("cart-count");
const cartDrawerCount = document.getElementById("cart-drawer-count");
const promoInput = document.getElementById("promo-input");
const applyPromoBtn = document.getElementById("apply-promo-btn");
const promoStatusMsg = document.getElementById("promo-status-msg");
const discountWrapper = document.getElementById("discount-wrapper");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDiscountEl = document.getElementById("cart-discount");
const cartShippingEl = document.getElementById("cart-shipping");
const cartTotalEl = document.getElementById("cart-total");
const proceedCheckoutBtn = document.getElementById("proceed-checkout-btn");
const backToShopBtn = document.getElementById("back-to-shop-btn");

// Checkout page elements
const checkoutModal = document.getElementById("checkout-modal");
const closeCheckoutBtn = document.getElementById("close-checkout-btn");
const checkoutSummaryList = document.getElementById("checkout-summary-list");
const checkoutSubtotalEl = document.getElementById("checkout-subtotal");
const checkoutDiscountWrapper = document.getElementById("checkout-discount-wrapper");
const checkoutDiscountEl = document.getElementById("checkout-discount");
const checkoutShippingEl = document.getElementById("checkout-shipping");
const checkoutTotalEl = document.getElementById("checkout-total");
const checkoutTotalBtnPrice = document.getElementById("checkout-total-btn-price");
const checkoutEstimatedDateSummary = document.getElementById("checkout-estimated-date-summary");

// Checkout Form Inputs
const checkoutForm = document.getElementById("checkout-shipping-form");
const custNameInput = document.getElementById("cust-name");
const custEmailInput = document.getElementById("cust-email");
const custPhoneInput = document.getElementById("cust-phone");
const custPincodeInput = document.getElementById("cust-pincode");
const custAddressInput = document.getElementById("cust-address");
const shipStandardRadio = document.getElementById("ship-standard");
const shipExpressRadio = document.getElementById("ship-express");
const standardEstimateDateEl = document.getElementById("standard-estimate-date");
const expressEstimateDateEl = document.getElementById("express-estimate-date");

// Credit Card Preview
const cardPreview = document.getElementById("card-preview");
const cardNumInput = document.getElementById("card-num");
const cardExpInput = document.getElementById("card-exp");
const cardCvvInput = document.getElementById("card-cvv");
const cardNumPreview = document.getElementById("card-number-preview");
const cardHolderPreview = document.getElementById("card-holder-preview");
const cardExpiryPreview = document.getElementById("card-expiry-preview");

// Success Screen elements
const successScreen = document.getElementById("success-screen");
const successOrderId = document.getElementById("success-order-id");
const trackerDeliveryDate = document.getElementById("tracker-delivery-date");
const successCustName = document.getElementById("success-cust-name");
const successCustAddress = document.getElementById("success-cust-address");
const successShipMethod = document.getElementById("success-ship-method");
const successTotalPaid = document.getElementById("success-total-paid");
const btnPrintReceipt = document.getElementById("btn-print-receipt");
const btnContinueShopping = document.getElementById("btn-continue-shopping");

// Quickview Modal elements
const quickviewModal = document.getElementById("quickview-modal");
const closeQuickviewBtn = document.getElementById("close-quickview-btn");
const modalProductDetail = document.getElementById("modal-product-detail");

// Countdown elements
const daysVal = document.getElementById("days-val");
const hoursVal = document.getElementById("hours-val");
const minsVal = document.getElementById("mins-val");
const secsVal = document.getElementById("secs-val");

// Filter buttons
const filterBtns = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

// ==========================================================================
// 4. Initialization & Event Listeners
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Theme setup from local storage
    if (localStorage.getItem("theme") === "dark") {
        bodyEl.classList.add("dark-mode");
        themeToggleBtn.querySelector("i").className = "fa-solid fa-sun";
    }
    
    setupEventListeners();
    updateCartUI();
    calculateEstimatedDates();
});

// Scroll Event for sticky navigation styling
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        mainHeader.classList.add("scrolled");
    } else {
        mainHeader.classList.remove("scrolled");
    }
    highlightActiveNavLink();
});

function setupEventListeners() {
    // Theme Toggle
    themeToggleBtn.addEventListener("click", toggleTheme);

    // Mobile Navigation
    mobileMenuBtn.addEventListener("click", () => mobileNav.classList.add("active"));
    closeMobileNav.addEventListener("click", () => mobileNav.classList.remove("active"));
    
    // Close mobile nav on click links
    document.querySelectorAll(".mobile-link").forEach(link => {
        link.addEventListener("click", () => mobileNav.classList.remove("active"));
    });

    // Cart Drawer Toggle
    cartToggleBtn.addEventListener("click", () => cartDrawer.classList.add("active"));
    closeCartBtn.addEventListener("click", () => cartDrawer.classList.remove("active"));
    cartDrawerOverlay.addEventListener("click", () => cartDrawer.classList.remove("active"));

    // Filter Products
    filterBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            filterBtns.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            filterProducts(e.target.dataset.filter);
        });
    });

    // Add to Cart Buttons in Grid
    document.querySelectorAll(".btn-add-to-cart").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });

    // Quick View Buttons in Grid
    document.querySelectorAll(".quick-view-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            openQuickView(id);
        });
    });

    // Quick View Close
    closeQuickviewBtn.addEventListener("click", () => {
        quickviewModal.style.display = "none";
    });

    // Promo Code Application
    applyPromoBtn.addEventListener("click", applyPromoCode);

    // Proceed to Checkout
    proceedCheckoutBtn.addEventListener("click", openCheckout);
    closeCheckoutBtn.addEventListener("click", closeCheckout);
    backToShopBtn.addEventListener("click", () => cartDrawer.classList.remove("active"));

    // Checkout Shipping Method Radios
    shipStandardRadio.addEventListener("change", () => handleShippingSpeedChange("standard"));
    shipExpressRadio.addEventListener("change", () => handleShippingSpeedChange("express"));

    // Real-Time Credit Card Inputs Formatters
    cardNumInput.addEventListener("input", formatCardNumber);
    custNameInput.addEventListener("input", (e) => {
        cardHolderPreview.innerText = e.target.value.toUpperCase() || "CARDHOLDER NAME";
    });
    cardExpInput.addEventListener("input", formatExpiryDate);
    cardCvvInput.addEventListener("input", (e) => {
        // card CVV visual effect
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    // Checkout Form Submit
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);

    // Print Receipt
    btnPrintReceipt.addEventListener("click", () => window.print());

    // Continue Shopping
    btnContinueShopping.addEventListener("click", resetToStoreHome);
}

// ==========================================================================
// 5. Themes & Nav Utilities
// ==========================================================================
function toggleTheme() {
    if (bodyEl.classList.contains("dark-mode")) {
        bodyEl.classList.remove("dark-mode");
        themeToggleBtn.querySelector("i").className = "fa-solid fa-moon";
        localStorage.setItem("theme", "light");
    } else {
        bodyEl.classList.add("dark-mode");
        themeToggleBtn.querySelector("i").className = "fa-solid fa-sun";
        localStorage.setItem("theme", "dark");
    }
}

function highlightActiveNavLink() {
    const scrollPosition = window.scrollY + 100;
    const sections = ["home", "shop", "features", "about"];
    
    sections.forEach(secId => {
        const el = document.getElementById(secId);
        if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                document.querySelectorAll(".nav-link").forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${secId}`) {
                        link.classList.add("active");
                    }
                });
            }
        }
    });
}

// ==========================================================================
// 6. Filtering & Catalog
// ==========================================================================
function filterProducts(category) {
    productCards.forEach(card => {
        if (category === "all" || card.dataset.category === category) {
            card.style.display = "flex";
            card.style.animation = "fade-in-checkout 0.4s ease forwards";
        } else {
            card.style.display = "none";
        }
    });
}

// ==========================================================================
// 7. Cart System (Adding, Increment, Decrement, UI updating)
// ==========================================================================
function addToCart(productId, quantity = 1, chosenColor = null) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Use first color as default if none specified
    const color = chosenColor || product.colors[0].name;

    // Check if item exists with same color in cart
    const existingIndex = cart.findIndex(item => item.product.id === productId && item.chosenColor === color);
    
    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            product: product,
            quantity: quantity,
            chosenColor: color
        });
    }

    updateCartUI();
    
    // Auto-open cart drawer as feedback
    cartDrawer.classList.add("active");
}

function updateQuantity(productId, colorName, newQuantity) {
    const index = cart.findIndex(item => item.product.id === productId && item.chosenColor === colorName);
    if (index === -1) return;

    if (newQuantity <= 0) {
        cart.splice(index, 1);
    } else {
        cart[index].quantity = newQuantity;
    }

    updateCartUI();
}

function removeFromCart(productId, colorName) {
    cart = cart.filter(item => !(item.product.id === productId && item.chosenColor === colorName));
    updateCartUI();
}

function updateCartUI() {
    // 1. Update count badges
    const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadge.innerText = totalItemsCount;
    cartDrawerCount.innerText = totalItemsCount;

    // 2. Render items list
    if (cart.length === 0) {
        emptyCartMsg.classList.remove("hidden");
        cartItemsList.style.display = "flex";
        cartFooter.classList.add("hidden");
        
        // Remove empty state formatting if list container is empty
        cartItemsList.querySelectorAll(".cart-item").forEach(item => item.remove());
    } else {
        emptyCartMsg.classList.add("hidden");
        cartFooter.classList.remove("hidden");
        
        // Remove existing items and rebuild
        cartItemsList.querySelectorAll(".cart-item").forEach(item => item.remove());

        cart.forEach(item => {
            const itemHTML = `
                <div class="cart-item">
                    <div class="cart-item-img-wrapper">
                        <img src="${item.product.image}" alt="${item.product.title}">
                    </div>
                    <div class="cart-item-details">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                            <h4 class="cart-item-title">${item.product.title}</h4>
                            <button class="btn-remove-item" onclick="removeFromCart(${item.product.id}, '${item.chosenColor}')" aria-label="Remove item">
                                <i class="fa-regular fa-trash-can"></i>
                            </button>
                        </div>
                        <p class="cart-item-fabric">${item.product.fabric} / Shade: <strong>${item.chosenColor}</strong></p>
                        <div class="cart-item-meta">
                            <div class="qty-control">
                                <button class="qty-btn" onclick="updateQuantity(${item.product.id}, '${item.chosenColor}', ${item.quantity - 1})" aria-label="Decrease quantity">-</button>
                                <span class="qty-val">${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${item.product.id}, '${item.chosenColor}', ${item.quantity + 1})" aria-label="Increase quantity">+</button>
                            </div>
                            <span class="cart-item-price">₹${(item.product.price * item.quantity).toFixed(0)}</span>
                        </div>
                    </div>
                </div>
            `;
            cartItemsList.insertAdjacentHTML("beforeend", itemHTML);
        });
    }

    // Calculate Prices
    calculateTotals();
}

function calculateTotals() {
    let subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    let discount = 0;

    if (appliedPromo) {
        discount = subtotal * PROMO_CODES[appliedPromo];
        discountWrapper.classList.remove("hidden");
        cartDiscountEl.innerText = `-₹${discount.toFixed(0)}`;
    } else {
        discountWrapper.classList.add("hidden");
    }

    let shippingCost = 0;
    if (selectedShipping === "express") {
        shippingCost = 150;
        cartShippingEl.innerText = `₹${shippingCost.toFixed(0)}`;
    } else {
        // Standard is free if items are present
        cartShippingEl.innerText = cart.length > 0 ? "Free" : "Calculated at Checkout";
    }

    let finalTotal = subtotal - discount + shippingCost;
    
    // Update labels
    cartSubtotalEl.innerText = `₹${subtotal.toFixed(0)}`;
    cartTotalEl.innerText = `₹${finalTotal.toFixed(0)}`;

    // Synced with checkout totals as well
    checkoutSubtotalEl.innerText = `₹${subtotal.toFixed(0)}`;
    checkoutShippingEl.innerText = shippingCost > 0 ? `₹${shippingCost.toFixed(0)}` : "Free";
    
    if (appliedPromo) {
        checkoutDiscountWrapper.classList.remove("hidden");
        checkoutDiscountEl.innerText = `-₹${discount.toFixed(0)}`;
    } else {
        checkoutDiscountWrapper.classList.add("hidden");
    }
    
    checkoutTotalEl.innerText = `₹${finalTotal.toFixed(0)}`;
    checkoutTotalBtnPrice.innerText = `₹${finalTotal.toFixed(0)}`;
}

function applyPromoCode() {
    const code = promoInput.value.trim().toUpperCase();
    if (!code) return;

    if (PROMO_CODES[code] !== undefined) {
        appliedPromo = code;
        promoStatusMsg.innerText = `Promo Code "${code}" applied (10% off)!`;
        promoStatusMsg.className = "promo-msg success";
        calculateTotals();
    } else {
        appliedPromo = null;
        promoStatusMsg.innerText = "Invalid Promo Code.";
        promoStatusMsg.className = "promo-msg error";
        calculateTotals();
    }
}

// ==========================================================================
// 8. Checkout Modal, Form Validation, Card Masking
// ==========================================================================
function openCheckout() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty. Add a product first!");
        return;
    }
    cartDrawer.classList.remove("active");
    checkoutModal.style.display = "block";
    bodyEl.style.overflow = "hidden"; // disable body scrolling

    // Populate checkout item summary
    checkoutSummaryList.innerHTML = "";
    cart.forEach(item => {
        const itemHTML = `
            <div class="checkout-summary-item">
                <img src="${item.product.image}" alt="${item.product.title}">
                <div class="c-summary-details">
                    <h4 class="c-summary-title">${item.product.title}</h4>
                    <span class="c-summary-qty">Qty: ${item.quantity} | Shade: ${item.chosenColor}</span>
                </div>
                <span class="c-summary-price">₹${(item.product.price * item.quantity).toFixed(0)}</span>
            </div>
        `;
        checkoutSummaryList.insertAdjacentHTML("beforeend", itemHTML);
    });

    calculateTotals();
    updateEstimatedDeliveryDisplay();
}

function closeCheckout() {
    checkoutModal.style.display = "none";
    bodyEl.style.overflow = "auto";
}

function handleShippingSpeedChange(method) {
    selectedShipping = method;
    
    // Update classes
    document.querySelectorAll(".shipping-card").forEach(card => card.classList.remove("active"));
    if (method === "standard") {
        shipStandardRadio.closest(".shipping-card").classList.add("active");
    } else {
        shipExpressRadio.closest(".shipping-card").classList.add("active");
    }

    calculateTotals();
    updateEstimatedDeliveryDisplay();
}

// Calculate delivery dates dynamically relative to current date
function calculateEstimatedDates() {
    const today = new Date();
    
    // Standard Shipping: 5 to 7 days
    const minStandardDate = new Date(today);
    minStandardDate.setDate(today.getDate() + 5);
    const maxStandardDate = new Date(today);
    maxStandardDate.setDate(today.getDate() + 7);

    // Express Shipping: 2 to 3 days
    const minExpressDate = new Date(today);
    minExpressDate.setDate(today.getDate() + 2);
    const maxExpressDate = new Date(today);
    maxExpressDate.setDate(today.getDate() + 3);

    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    
    const standardStr = `${minStandardDate.toLocaleDateString('en-US', options)} - ${maxStandardDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
    const expressStr = `${minExpressDate.toLocaleDateString('en-US', options)} - ${maxExpressDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;

    standardEstimateDateEl.innerText = `Estimated: ${standardStr}`;
    expressEstimateDateEl.innerText = `Estimated: ${expressStr}`;
}

function updateEstimatedDeliveryDisplay() {
    const today = new Date();
    const estimateDate = new Date(today);
    
    if (selectedShipping === "express") {
        estimateDate.setDate(today.getDate() + 2); // 2 days for express countdown
    } else {
        estimateDate.setDate(today.getDate() + 6); // 6 days standard countdown
    }
    
    activeDeliveryDate = estimateDate;
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateFormatted = estimateDate.toLocaleDateString('en-US', options);
    
    checkoutEstimatedDateSummary.innerText = `Estimated delivery: ${dateFormatted}`;
    trackerDeliveryDate.innerText = dateFormatted;
}

// Real-time Inputs formatters
function formatCardNumber(e) {
    let value = e.target.value.replace(/\D/g, "");
    let formatted = "";
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formatted += " ";
        }
        formatted += value[i];
    }
    e.target.value = formatted;
    cardNumPreview.innerText = formatted || "•••• •••• •••• ••••";
}

function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2) {
        e.target.value = value.substring(0, 2) + "/" + value.substring(2, 4);
    } else {
        e.target.value = value;
    }
    cardExpiryPreview.innerText = e.target.value || "MM/YY";
}

// Form validations
function validateForm() {
    let isValid = true;

    // Reset error styling
    document.querySelectorAll(".form-group").forEach(fg => fg.classList.remove("invalid"));

    // Name Validation
    if (custNameInput.value.trim() === "") {
        custNameInput.closest(".form-group").classList.add("invalid");
        isValid = false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(custEmailInput.value.trim())) {
        custEmailInput.closest(".form-group").classList.add("invalid");
        isValid = false;
    }

    // Phone Validation
    const phoneRegex = /^\+?[\d\s\-()]{7,15}$/;
    if (!phoneRegex.test(custPhoneInput.value.trim())) {
        custPhoneInput.closest(".form-group").classList.add("invalid");
        isValid = false;
    }

    // Zip/Pincode Validation
    if (custPincodeInput.value.trim().length < 5) {
        custPincodeInput.closest(".form-group").classList.add("invalid");
        isValid = false;
    }

    // Address Validation
    if (custAddressInput.value.trim() === "") {
        custAddressInput.closest(".form-group").classList.add("invalid");
        isValid = false;
    }

    // Card Details validation (simulated checksum logic check)
    const cardNumRaw = cardNumInput.value.replace(/\s/g, "");
    if (cardNumRaw.length !== 16 || isNaN(cardNumRaw)) {
        cardNumInput.closest(".form-group").classList.add("invalid");
        isValid = false;
    }

    // Card Expiry validation
    const expRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;
    if (!expRegex.test(cardExpInput.value.trim())) {
        cardExpInput.closest(".form-group").classList.add("invalid");
        isValid = false;
    }

    // Card CVV Validation
    if (cardCvvInput.value.trim().length !== 3 || isNaN(cardCvvInput.value.trim())) {
        cardCvvInput.closest(".form-group").classList.add("invalid");
        isValid = false;
    }

    return isValid;
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        // Focus first invalid item
        const firstInvalid = document.querySelector(".form-group.invalid input, .form-group.invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
    }

    // Complete Checkout: Save details & Display success page
    const orderId = "AH-" + Math.floor(10000 + Math.random() * 90000);
    const dateFormatted = activeDeliveryDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // Populate Success UI Elements
    successOrderId.innerText = `#${orderId}`;
    trackerDeliveryDate.innerText = dateFormatted;
    successCustName.innerText = custNameInput.value;
    successCustAddress.innerText = custAddressInput.value;
    successShipMethod.innerText = selectedShipping === "express" ? "Express Delivery (+₹150)" : "Standard Shipping (Free)";
    
    let totalAmt = checkoutTotalEl.innerText;
    successTotalPaid.innerText = totalAmt;

    // Show Success Screen
    checkoutModal.style.display = "none";
    successScreen.style.display = "block";
    bodyEl.style.overflow = "auto";
    window.scrollTo(0, 0);

    // Initialize Countdown Timer to Estimated Delivery Date
    startCountdown(activeDeliveryDate);

    // Simulated Tracking Updates
    startSimulatedTracking();
}

// ==========================================================================
// 9. Countdown Timer & Simulated Delivery Tracker Animation
// ==========================================================================
function startCountdown(targetDate) {
    function updateTimer() {
        const now = new Date().getTime();
        const distance = targetDate.getTime() - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            daysVal.innerText = "00";
            hoursVal.innerText = "00";
            minsVal.innerText = "00";
            secsVal.innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysVal.innerText = String(days).padStart(2, '0');
        hoursVal.innerText = String(hours).padStart(2, '0');
        minsVal.innerText = String(minutes).padStart(2, '0');
        secsVal.innerText = String(seconds).padStart(2, '0');
    }

    updateTimer();
    const countdownInterval = setInterval(updateTimer, 1000);
}

function startSimulatedTracking() {
    const steps = [
        { progress: 25, node: "step-placed", text: "Order placed successfully. We are preparing your elegant selection." },
        { progress: 50, node: "step-processing", text: "Quality checks completed. Your hijabs are packaged in our signature boxes." },
        { progress: 75, node: "step-shipped", text: "Parcel shipped! It is in transit via DHL Priority. Track code: DHL-8492048." },
        { progress: 100, node: "step-delivered", text: "Delivered! Welcome to your colourful modesty experience. Enjoy your hijabs!" }
    ];

    const progressFill = document.getElementById("tracking-progress-fill");
    const statusText = document.getElementById("tracking-status-detail-text");
    
    // Reset stages
    document.querySelectorAll(".step-node").forEach(node => node.classList.remove("active"));
    document.getElementById("step-placed").classList.add("active");
    progressFill.style.width = "25%";
    statusText.innerText = steps[0].text;

    let stepIndex = 0;

    if (trackingInterval) clearInterval(trackingInterval);

    // Fast-forward simulated progress updates every 15 seconds so user can see it live!
    trackingInterval = setInterval(() => {
        stepIndex++;
        if (stepIndex >= steps.length) {
            clearInterval(trackingInterval);
            return;
        }

        const step = steps[stepIndex];
        progressFill.style.width = `${step.progress}%`;
        
        // Active node styling
        for (let i = 0; i <= stepIndex; i++) {
            document.getElementById(steps[i].node).classList.add("active");
        }
        statusText.innerText = step.text;
    }, 15000);
}

// ==========================================================================
// 10. Quickview Details Rendering & Modal handlers
// ==========================================================================
function openQuickView(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    modalProductDetail.innerHTML = `
        <div class="modal-image-col">
            <img src="${product.image}" alt="${product.title}" id="quickview-img">
        </div>
        <div class="modal-info-col">
            <h2 class="modal-title">${product.title}</h2>
            <div class="modal-meta-row">
                <span class="modal-price">₹${product.price.toFixed(0)}</span>
                <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating}</span>
            </div>
            <p class="modal-desc">${product.description}</p>
            
            <div class="color-option-container">
                <h4 class="color-options-title">Select Color Shade</h4>
                <div class="color-palette-dots" id="quickview-color-dots">
                    ${product.colors.map((color, index) => `
                        <div class="color-dot ${index === 0 ? 'active' : ''}" data-color-name="${color.name}" onclick="selectModalColor(this, '${color.hex}')" aria-label="Select shade ${color.name}">
                            <div class="color-dot-inner" style="background-color: ${color.hex};"></div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <button class="btn btn-primary" onclick="addQuickviewProductToCart(${product.id})" id="quickview-add-btn">
                <i class="fa-solid fa-bag-shopping"></i> Add to Bag
            </button>
        </div>
    `;

    quickviewModal.style.display = "flex";
}

// Triggered inside Quickview
window.selectModalColor = function(dotEl, hexColor) {
    // Un-active all
    const container = dotEl.parentElement;
    container.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active"));
    dotEl.classList.add("active");
};

window.addQuickviewProductToCart = function(productId) {
    // Determine active color
    const activeDot = document.querySelector("#quickview-color-dots .color-dot.active");
    const color = activeDot ? activeDot.dataset.colorName : null;
    
    addToCart(productId, 1, color);
    
    // Close modal
    quickviewModal.style.display = "none";
};

// Global exports for inline HTML events
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;

// ==========================================================================
// 11. State Reset Handlers
// ==========================================================================
function resetToStoreHome() {
    // Clear tracking interval
    if (trackingInterval) clearInterval(trackingInterval);
    
    // Clear Cart
    cart = [];
    appliedPromo = null;
    selectedShipping = "standard";
    promoInput.value = "";
    promoStatusMsg.innerText = "";
    promoStatusMsg.className = "promo-msg";
    
    // Reset Form
    checkoutForm.reset();
    document.querySelectorAll(".form-group").forEach(fg => fg.classList.remove("invalid"));
    cardNumPreview.innerText = "•••• •••• •••• ••••";
    cardHolderPreview.innerText = "CARDHOLDER NAME";
    cardExpiryPreview.innerText = "MM/YY";
    shipStandardRadio.checked = true;
    handleShippingSpeedChange("standard");

    // Close screen
    successScreen.style.display = "none";
    updateCartUI();
    
    // Scroll to products
    window.location.hash = "#shop";
}
