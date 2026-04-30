// ===== ПРЕЛОАДЕР =====
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('hide');
    }, 1500);
});

// ===== КАСТОМНЫЙ КУРСОР =====
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
    });
    
    // Эффект при наведении на кликабельные элементы
    const hoverElements = document.querySelectorAll('a, button, .order-icon, .filter-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '60px';
            cursor.style.height = '60px';
            cursor.style.borderColor = '#D98E5B';
            cursor.style.backgroundColor = 'rgba(217,142,91,0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '40px';
            cursor.style.height = '40px';
            cursor.style.backgroundColor = 'transparent';
        });
    });
}

// ===== НАВИГАЦИЯ (SCROLL + МОБИЛЬНОЕ МЕНЮ) =====
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Активная ссылка при скролле
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ===== ПЛАВНАЯ ПРОКРУТКА =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== КНОПКА НАВЕРХ =====
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== ДАННЫЕ ТОВАРОВ =====
const products = [
    { name: "Круассан классический", desc: "Масляный, слоёный, с хрустящей корочкой", price: "190 ₽", category: "croissant", img: "croissant", emoji: "🥐" },
    { name: "Круассан с шоколадом", desc: "Нежное тесто с кусочками бельгийского шоколада", price: "230 ₽", category: "croissant", img: "croissant", emoji: "🍫" },
    { name: "Багет традиционный", desc: "Хрустящий французский багет", price: "120 ₽", category: "bread", img: "baguette", emoji: "🥖" },
    { name: "Хлеб бородинский", desc: "Ржаной на закваске с кориандром", price: "150 ₽", category: "bread", img: "borodinsky", emoji: "🍞" },
    { name: "Синнабон", desc: "Коричный вихрь со сливочным сыром", price: "230 ₽", category: "dessert", img: "cinnamon", emoji: "🍥" },
    { name: "Эклер", desc: "Заварной с шоколадным кремом", price: "180 ₽", category: "dessert", img: "eclair", emoji: "🍫" }
];

const imagesMap = {
    croissant: 'https://images.pexels.com/photos/5704315/pexels-photo-5704315.jpeg?auto=compress&cs=tinysrgb&w=600',
    baguette: 'https://images.pexels.com/photos/263683/pexels-photo-263683.jpeg?auto=compress&cs=tinysrgb&w=600',
    borodinsky: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=600',
    cinnamon: 'https://images.pexels.com/photos/2067408/pexels-photo-2067408.jpeg?auto=compress&cs=tinysrgb&w=600',
    eclair: 'https://images.pexels.com/photos/6223699/pexels-photo-6223699.jpeg?auto=compress&cs=tinysrgb&w=600'
};

// ===== РЕНДЕР МЕНЮ =====
function renderMenu(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-img" style="background-image: url('${imagesMap[product.img]}')">
                <span>${product.emoji}</span>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-price">
                    <span>${product.price}</span>
                    <span class="order-icon" data-name="${product.name}">
                        <i class="fas fa-shopping-bag"></i>
                    </span>
                </div>
            </div>
        </div>
    `).join('');
    
    // Добавляем обработчики заказа
    document.querySelectorAll('.order-icon').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productName = btn.getAttribute('data-name');
            showNotification(`🍪 ${productName} добавлен в корзину!`, 'success');
        });
    });
}

// ===== ФИЛЬТРАЦИЯ МЕНЮ =====
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        renderMenu(filter);
    });
});

// ===== УВЕДОМЛЕНИЯ =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Добавляем стили для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== ФОРМА БРОНИРОВАНИЯ =====
const form = document.getElementById('bookingForm');
const msgDiv = document.getElementById('formMessage');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('nameInput').value.trim();
        const phone = document.getElementById('phoneInput').value.trim();
        
        if (!name || !phone) {
            showNotification('❓ Пожалуйста, укажите имя и телефон', 'error');
            return;
        }
        
        showNotification(`✨ Спасибо, ${name}! Мы перезвоним вам на ${phone}`, 'success');
        form.reset();
    });
}

// ===== SCROLL REVEAL (AOS инициализация) =====
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// ===== ПАРАЛЛАКС ЭФФЕКТ =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-bg');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===== АНИМАЦИЯ ПОЯВЛЕНИЯ ТЕКСТА В HERO =====
const slogan = document.querySelector('.hero-slogan');
if (slogan) {
    const text = slogan.textContent;
    slogan.textContent = '';
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            slogan.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    setTimeout(typeWriter, 500);
}

// ===== СКРОЛЛ К СЕКЦИИ =====
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
}

// Инициализация меню
renderMenu();

console.log('🍞 Добрая Булочка готова! Сайт премиум-класса 🥐✨');