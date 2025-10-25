document.addEventListener('DOMContentLoaded', () => {
    // --- CONFIGURATION & STATE ---
    const defaultConfig = {
        exchangeRate: 162.5,
        adminFee: 2500
    };
    let config = loadConfig();
    let currentDiscountPercent = 0;

    // --- DOM ELEMENTS ---
    const elements = {
        robuxAmountInput: document.getElementById('robux-amount'),
        usernameInput: document.getElementById('username'),
        priceOutput: document.getElementById('price-output'),
        adminFeeDisplay: document.getElementById('admin-fee'),
        totalPriceDisplay: document.getElementById('total-price'),
        buyNowBtn: document.getElementById('buy-now-btn'),
        purchaseStatus: document.getElementById('purchase-status'),
        gamePassInfo: document.getElementById('game-pass-info'),
        settingsBtn: document.getElementById('settings-btn'),
        closeModalBtn: document.getElementById('close-modal-btn'),
        saveSettingsBtn: document.getElementById('save-settings-btn'),
        settingsModal: document.getElementById('settings-modal'),
        exchangeRateInput: document.getElementById('exchange-rate'),
        adminFeeInput: document.getElementById('admin-fee-input'),
        couponInput: document.getElementById('coupon'),
        submitCouponBtn: document.getElementById('submit-coupon-btn'),
        discountAmountDisplay: document.getElementById('discount-amount'),
        addToCartBtn: document.getElementById('add-to-cart-btn')
    };

    // --- HELPER FUNCTIONS ---
    function formatCurrency(amount) {
        return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
    }

    function loadConfig() {
        const savedConfig = localStorage.getItem('robuxSellerConfig');
        return savedConfig ? JSON.parse(savedConfig) : { ...defaultConfig };
    }

    function saveConfig(newConfig) {
        localStorage.setItem('robuxSellerConfig', JSON.stringify(newConfig));
    }

    // --- CORE LOGIC ---
    function updateSummary() {
        const robuxAmount = parseInt(elements.robuxAmountInput.value) || 0;
        const basePrice = robuxAmount * config.exchangeRate;
        const discountAmount = basePrice * currentDiscountPercent;
        const discountedPrice = basePrice - discountAmount;
        const adminFee = config.adminFee;
        const totalPrice = discountedPrice + adminFee;

        elements.priceOutput.textContent = formatCurrency(basePrice);
        elements.discountAmountDisplay.textContent = formatCurrency(discountAmount);
        elements.adminFeeDisplay.textContent = formatCurrency(adminFee);
        elements.totalPriceDisplay.textContent = formatCurrency(totalPrice);

        if (robuxAmount > 0) {
            const robuxToEarn = Math.ceil(robuxAmount / 0.7);
            elements.gamePassInfo.innerHTML = `
                To get <strong>${robuxAmount.toLocaleString('id-ID')} Robux</strong>, a developer would need to sell game passes worth a total of <strong>${robuxToEarn.toLocaleString('id-ID')} Robux</strong>.
            `;
        } else {
            elements.gamePassInfo.innerHTML = '';
        }
    }

    // --- EVENT HANDLERS ---
    function handleApplyCoupon() {
        const couponCode = elements.couponInput.value.trim().toUpperCase();
        if (couponCode === 'DISCOUNT10') {
            currentDiscountPercent = 0.10; // 10% discount
            elements.purchaseStatus.textContent = 'Coupon "DISCOUNT10" applied successfully!';
            elements.purchaseStatus.className = 'success';
        } else {
            currentDiscountPercent = 0;
            elements.purchaseStatus.textContent = 'Invalid coupon code entered.';
            elements.purchaseStatus.className = 'error';
        }
        updateSummary();
    }

    function handleAddToCart() {
        const username = elements.usernameInput.value.trim();
        const robuxAmount = parseInt(elements.robuxAmountInput.value) || 0;

        if (!username || robuxAmount <= 0) {
            elements.purchaseStatus.textContent = 'Please enter a username and a valid Robux amount before adding to cart.';
            elements.purchaseStatus.className = 'error';
            return;
        }

        elements.purchaseStatus.textContent = `${robuxAmount.toLocaleString('id-ID')} Robux for "${username}" has been added to your cart.`;
        elements.purchaseStatus.className = 'success';
    }

    function handleBuyNow() {
        // ... (rest of the function is unchanged)
        const username = elements.usernameInput.value.trim();
        const robuxAmount = parseInt(elements.robuxAmountInput.value) || 0;

        elements.purchaseStatus.className = '';

        if (!username) {
            elements.purchaseStatus.textContent = 'Please enter a username.';
            elements.purchaseStatus.className = 'error';
            return;
        }
        if (robuxAmount <= 0) {
            elements.purchaseStatus.textContent = 'Please enter a valid Robux amount.';
            elements.purchaseStatus.className = 'error';
            return;
        }

        elements.purchaseStatus.textContent = 'Processing your purchase...';
        elements.purchaseStatus.className = 'processing';

        setTimeout(() => {
            elements.purchaseStatus.textContent = `Purchase successful! ${robuxAmount.toLocaleString('id-ID')} Robux for "${username}" is on the way.`;
            elements.purchaseStatus.className = 'success';
        }, 2000);
    }

    function toggleModal(show) {
        // ... (unchanged)
        if (show) {
            elements.exchangeRateInput.value = config.exchangeRate;
            elements.adminFeeInput.value = config.adminFee;
            elements.settingsModal.classList.remove('hidden');
        } else {
            elements.settingsModal.classList.add('hidden');
        }
    }

    function handleSaveSettings() {
        // ... (unchanged)
        const newRate = parseFloat(elements.exchangeRateInput.value);
        const newFee = parseInt(elements.adminFeeInput.value);

        if (!isNaN(newRate) && newRate > 0) {
            config.exchangeRate = newRate;
        }
        if (!isNaN(newFee) && newFee >= 0) {
            config.adminFee = newFee;
        }

        saveConfig(config);
        updateSummary();
        toggleModal(false);
    }

    // --- INITIALIZATION ---
    function init() {
        elements.robuxAmountInput.addEventListener('input', updateSummary);
        elements.buyNowBtn.addEventListener('click', handleBuyNow);
        elements.submitCouponBtn.addEventListener('click', handleApplyCoupon);
        elements.addToCartBtn.addEventListener('click', handleAddToCart);

        // Modal listeners
        elements.settingsBtn.addEventListener('click', () => toggleModal(true));
        elements.closeModalBtn.addEventListener('click', () => toggleModal(false));
        elements.settingsModal.addEventListener('click', (e) => {
            if (e.target === elements.settingsModal) {
                toggleModal(false);
            }
        });
        elements.saveSettingsBtn.addEventListener('click', handleSaveSettings);

        updateSummary();
    }

    init();
});