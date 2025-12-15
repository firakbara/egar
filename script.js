// ============================================
// SHUTTLE PRO - BADMINTON CATALOG WEBSITE
// JavaScript Functions
// ============================================

// DOM Elements
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const backToTop = document.getElementById('backToTop');
const promoPopup = document.getElementById('promoPopup');
const closePopup = document.getElementById('closePopup');
const shopNowBtn = document.getElementById('shopNowBtn');
const orderModal = document.getElementById('orderModal');
const orderForm = document.getElementById('orderForm');
const quickOrderForm = document.getElementById('quickOrderForm');

// Current product for modal
let currentProduct = {
    name: '',
    price: 0
};

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to Top Button
    if (window.scrollY > 500) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when clicking nav links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.querySelector('i').classList.remove('fa-times');
        menuToggle.querySelector('i').classList.add('fa-bars');
    });
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id], header[id]');
const navLinksItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinksItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// PROMO POPUP
// ============================================
// Show popup after 2 seconds
setTimeout(() => {
    // Check if popup was closed in this session
    if (!sessionStorage.getItem('popupClosed')) {
        promoPopup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}, 2000);

// Close popup
closePopup.addEventListener('click', () => {
    promoPopup.classList.remove('active');
    document.body.style.overflow = '';
    sessionStorage.setItem('popupClosed', 'true');
});

// Shop Now button in popup
shopNowBtn.addEventListener('click', () => {
    promoPopup.classList.remove('active');
    document.body.style.overflow = '';
    sessionStorage.setItem('popupClosed', 'true');
});

// Close popup when clicking outside
promoPopup.addEventListener('click', (e) => {
    if (e.target === promoPopup) {
        promoPopup.classList.remove('active');
        document.body.style.overflow = '';
        sessionStorage.setItem('popupClosed', 'true');
    }
});

// ============================================
// ORDER MODAL
// ============================================
function openOrderModal(productName, price) {
    currentProduct.name = productName;
    currentProduct.price = price;

    document.getElementById('modalProductName').textContent = productName;
    document.getElementById('modalProductPrice').textContent = formatCurrency(price);

    orderModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
    orderModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal when clicking outside
orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
        closeOrderModal();
    }
});

// ============================================
// QUICK ORDER FORM (Modal)
// ============================================
quickOrderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('quickName').value;
    const phone = document.getElementById('quickPhone').value;
    const qty = document.getElementById('quickQty').value;
    const address = document.getElementById('quickAddress').value;

    const message = createWhatsAppMessage(name, phone, currentProduct.name, qty, address, '', currentProduct.price * qty);

    sendToWhatsApp(message);
    closeOrderModal();
    quickOrderForm.reset();
});

// ============================================
// MAIN ORDER FORM
// ============================================
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const product = document.getElementById('productSelect').value;
    const qty = document.getElementById('quantity').value;
    const address = document.getElementById('customerAddress').value;
    const notes = document.getElementById('notes').value;

    // Extract price from product string
    const priceMatch = product.match(/Rp\s*([\d.]+)/);
    let price = 0;
    if (priceMatch) {
        price = parseInt(priceMatch[1].replace(/\./g, ''));
    }

    const message = createWhatsAppMessage(name, phone, product, qty, address, notes, price * qty);

    sendToWhatsApp(message);

    // Show success message
    showNotification('Terima kasih! Pesanan Anda sedang diproses via WhatsApp.');
    orderForm.reset();
});

// ============================================
// HELPER FUNCTIONS
// ============================================
function formatCurrency(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

function createWhatsAppMessage(name, phone, product, qty, address, notes, total) {
    let message = `🏸 *PESANAN BARU - SHUTTLE PRO*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *Data Pelanggan:*\n`;
    message += `• Nama: ${name}\n`;
    message += `• No. HP: ${phone}\n\n`;
    message += `📦 *Detail Pesanan:*\n`;
    message += `• Produk: ${product}\n`;
    message += `• Jumlah: ${qty}\n`;
    message += `• Total: ${formatCurrency(total)}\n\n`;
    message += `📍 *Alamat Pengiriman:*\n`;
    message += `${address}\n\n`;

    if (notes) {
        message += `📝 *Catatan:*\n${notes}\n\n`;
    }

    message += `━━━━━━━━━━━━━━━━━━━━\n`;
    message += `Terima kasih telah berbelanja di Shuttle Pro! 🙏`;

    return encodeURIComponent(message);
}

function sendToWhatsApp(message) {
    const phoneNumber = '6282245091996';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #00cec9 0%, #81ecec 100%);
        color: #0f0f1a;
        padding: 20px 30px;
        border-radius: 12px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0, 206, 201, 0.4);
        z-index: 10001;
        animation: slideIn 0.5s ease;
        max-width: 350px;
    `;
    notification.textContent = message;

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);

    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease forwards';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 4000);
}

// ============================================
// BACK TO TOP
// ============================================
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// NEWSLETTER FORM
// ============================================
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value;

    if (email) {
        showNotification('Terima kasih! Anda akan menerima update promo terbaru.');
        e.target.reset();
    }
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all product cards and feature cards
document.querySelectorAll('.product-card, .feature-card, .testimonial-card, .contact-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ============================================
// KEYBOARD ACCESSIBILITY
// ============================================
document.addEventListener('keydown', (e) => {
    // Close popup with Escape key
    if (e.key === 'Escape') {
        if (promoPopup.classList.contains('active')) {
            promoPopup.classList.remove('active');
            document.body.style.overflow = '';
            sessionStorage.setItem('popupClosed', 'true');
        }
        if (orderModal.classList.contains('active')) {
            closeOrderModal();
        }
    }
});

// ============================================
// LAZY LOADING IMAGES
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
});

// ============================================
// CATEGORY FILTER
// ============================================
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const category = button.dataset.category;

        productCards.forEach(card => {
            const cardCategory = card.querySelector('.product-category').textContent.toLowerCase();

            // Determine if card should be shown
            let shouldShow = false;

            if (category === 'all') {
                shouldShow = true;
            } else if (category === 'raket' && cardCategory.includes('raket')) {
                shouldShow = true;
            } else if (category === 'sepatu' && cardCategory.includes('sepatu')) {
                shouldShow = true;
            } else if (category === 'pakaian' && (cardCategory.includes('pakaian') || cardCategory.includes('jersey'))) {
                shouldShow = true;
            } else if (category === 'aksesoris' &&
                (cardCategory.includes('aksesoris') ||
                    cardCategory.includes('shuttlecock') ||
                    cardCategory.includes('tas') ||
                    cardCategory.includes('senar') ||
                    cardCategory.includes('perlengkapan'))) {
                shouldShow = true;
            }

            if (shouldShow) {
                card.classList.remove('hidden');
                card.classList.add('show');
            } else {
                card.classList.add('hidden');
                card.classList.remove('show');
            }
        });
    });
});

// ============================================
// PRODUCT COUNTER
// ============================================
function updateProductCount() {
    const visibleProducts = document.querySelectorAll('.product-card:not(.hidden)').length;
    const totalProducts = document.querySelectorAll('.product-card').length;
    console.log(`Showing ${visibleProducts} of ${totalProducts} products`);
}

// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Animate products on load
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('show');
    });
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c🏸 Shuttle Pro - Katalog Badminton', 'color: #6c5ce7; font-size: 20px; font-weight: bold;');
console.log('%cToko Online Perlengkapan Badminton Terlengkap!', 'color: #00cec9; font-size: 14px;');
console.log('%c📦 15 Produk Premium Tersedia!', 'color: #fd79a8; font-size: 12px;');

