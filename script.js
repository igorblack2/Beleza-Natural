// Dados dos produtos
const products = [
    {
        id: 1,
        name: "Sérum Facial Vitamina C",
        category: "skincare",
        price: 149.90,
        oldPrice: 189.90,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
        description: "Sérum facial com vitamina C pura que clareia, hidrata e previne o envelhecimento precoce da pele.",
        features: ["Vitamina C 20%", "Ácido Hialurônico", "Antioxidante", "30ml"]
    },
    {
        id: 2,
        name: "Base Líquida Matte Longa Duração",
        category: "maquiagem",
        price: 89.90,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
        description: "Base de alta cobertura com acabamento matte que dura até 24 horas sem oxidar.",
        features: ["Alta Cobertura", "Oil Free", "FPS 20", "30ml"]
    },
    {
        id: 3,
        name: "Hidratante Facial com Ácido Hialurônico",
        category: "skincare",
        price: 129.90,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400",
        description: "Hidratante facial leve que proporciona hidratação intensa por 24 horas.",
        features: ["Ácido Hialurônico", "Textura Leve", "Não Comedogênico", "50ml"]
    },
    {
        id: 4,
        name: "Perfume Floral Eau de Parfum 100ml",
        category: "perfumaria",
        price: 239.90,
        oldPrice: 299.90,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
        description: "Perfume feminino com notas florais e frutadas, perfeito para o dia a dia.",
        features: ["Notas Florais", "Duração 8h", "Eau de Parfum", "100ml"]
    },
    {
        id: 5,
        name: "Shampoo Reparador com Óleo de Argan",
        category: "cabelos",
        price: 59.90,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400",
        description: "Shampoo que repara fios danificados e devolve o brilho natural aos cabelos.",
        features: ["Óleo de Argan", "Sem Sulfato", "Reparação Profunda", "300ml"]
    },
    {
        id: 6,
        name: "Kit 12 Pincéis Profissionais",
        category: "maquiagem",
        price: 159.90,
        oldPrice: 199.90,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
        description: "Kit completo com 12 pincéis de alta qualidade para maquiagem profissional.",
        features: ["12 Pincéis", "Cerdas Sintéticas", "Cabo de Madeira", "Estojo Incluso"]
    },
    {
        id: 7,
        name: "Protetor Solar Facial FPS 60",
        category: "skincare",
        price: 79.90,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?w=400",
        description: "Protetor solar facial com alta proteção e toque seco, ideal para pele oleosa.",
        features: ["FPS 60", "Toque Seco", "Resistente à Água", "50ml"]
    },
    {
        id: 8,
        name: "Hidratante Corporal Manteiga de Karité",
        category: "corpo",
        price: 59.90,
        oldPrice: 69.90,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=400",
        description: "Hidratante corporal ultra nutritivo com manteiga de karité para pele macia.",
        features: ["Manteiga de Karité", "Hidratação 48h", "Perfume Delicado", "400ml"]
    }
];

// Carrinho de compras
let cart = [];
let wishlist = [];

// Slider do Hero
const heroSlider = document.getElementById('heroSlider');
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        dots[i].classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
            dots[i].classList.add('active');
        }
    });
    currentSlide = index;
}

function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
}

function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
}

document.getElementById('nextBtn').addEventListener('click', () => {
    nextSlide();
    resetInterval();
});

document.getElementById('prevBtn').addEventListener('click', () => {
    prevSlide();
    resetInterval();
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        resetInterval();
    });
});

function startInterval() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}

startInterval();

// Menu Mobile
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
});

// Filtro de Produtos
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        productCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Adicionar ao Carrinho
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    showNotification('Produto adicionado ao carrinho!');
}

// Adicionar aos Favoritos
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = wishlist.find(item => item.id === productId);
    
    if (existingItem) {
        wishlist = wishlist.filter(item => item.id !== productId);
        showNotification('Produto removido dos favoritos!');
    } else {
        wishlist.push(product);
        showNotification('Produto adicionado aos favoritos!');
    }
    
    updateWishlist();
}

// Atualizar Carrinho
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Atualizar Quantidade
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Remover do Carrinho
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Produto removido do carrinho!');
}

// Atualizar Wishlist
function updateWishlist() {
    const wishlistCount = document.getElementById('wishlistCount');
    wishlistCount.textContent = wishlist.length;
}

// Visualização Rápida
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-info">
            <span class="product-category">${product.category}</span>
            <h2>${product.name}</h2>
            <div class="product-rating">
                ${getStars(product.rating)}
                <span>(${product.rating})</span>
            </div>
            <div class="product-price">
                ${product.oldPrice ? `<span class="price-old">R$ ${product.oldPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                <span class="price-new">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
            </div>
            <p class="modal-description">${product.description}</p>
            <div class="modal-features">
                <h4>Características:</h4>
                <ul>
                    ${product.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                </ul>
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">
                    Adicionar ao Carrinho
                </button>
                <button class="btn btn-secondary" onclick="addToWishlist(${product.id}); closeModal();">
                    <i class="far fa-heart"></i> Favoritar
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Fechar Modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.getElementById('modalClose').addEventListener('click', closeModal);

// Gerar Estrelas
function getStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Carrinho Sidebar
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const overlay = document.getElementById('overlay');

cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

cartClose.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
    closeModal();
});

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Seu carrinho está vazio!');
        return;
    }
    
    let message = 'Olá! Gostaria de finalizar o seguinte pedido:%0A%0A';
    let total = 0;
    
    cart.forEach(item => {
        message += `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}%0A`;
        total += item.price * item.quantity;
    });
    
    message += `%0ATotal: R$ ${total.toFixed(2).replace('.', ',')}`;
    
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
}

// Calculadora de CEP
const cepForm = document.getElementById('cepForm');
const cepInput = document.getElementById('cepInput');
const cepResult = document.getElementById('cepResult');

cepForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cep = cepInput.value.replace(/\D/g, '');
    
    if (cep.length === 8) {
        // Simulação de cálculo de frete
        cepResult.style.display = 'block';
        document.getElementById('resultCep').textContent = cep.replace(/^(\d{5})(\d)/, '$1-$2');
        document.getElementById('resultPrazo').textContent = '3 a 5 dias úteis';
        document.getElementById('resultValor').textContent = cart.length > 0 && cart.reduce((sum, item) => sum + item.price * item.quantity, 0) > 199 ? 'Grátis' : 'R$ 25,00';
    } else {
        showNotification('Digite um CEP válido!');
    }
});

// Newsletter
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Cadastro realizado com sucesso! Verifique seu e-mail.');
    newsletterForm.reset();
});

// Notificação
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Adicionar animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Scroll suave para links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Lazy loading de imagens
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// Animação de scroll
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .review-card, .category-card, .delivery-card').forEach(el => {
    scrollObserver.observe(el);
});

// Carregar mais produtos
document.getElementById('loadMoreBtn').addEventListener('click', () => {
    showNotification('Carregando mais produtos...');
    // Simulação de carregamento
    setTimeout(() => {
        showNotification('Todos os produtos carregados!');
    }, 1500);
});

// Busca de produtos
const searchInput = document.getElementById('searchInput');
const searchForm = document.querySelector('.search-form');

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm) {
        productCards.forEach(card => {
            const title = card.querySelector('.product-title').textContent.toLowerCase();
            if (title.includes(searchTerm)) {
                card.style.display = 'block';
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                card.style.display = 'none';
            }
        });
        
        showNotification(`Encontrados produtos relacionados a "${searchInput.value}"`);
    }
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.classList.remove('scroll-up');
        return;
    }
    
    if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
        header.classList.remove('scroll-up');
        header.classList.add('scroll-down');
    } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
        header.classList.remove('scroll-down');
        header.classList.add('scroll-up');
    }
    
    lastScroll = currentScroll;
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('Beleza Natural - Loja Virtual carregada com sucesso!');
});