let selectedSize = null;

const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.getElementById('closeModal');
const prevBtn = document.getElementById('prevImage');
const nextBtn = document.getElementById('nextImage');
const imageCounter = document.getElementById('imageCounter');

let currentImageIndex = 0;
let productImages = [];
let isZoomed = false;
let startX, startY, moveX, moveY;

function openModal(index) {
    currentImageIndex = index;
    updateModalImage();
    modal.classList.add('show');
    setTimeout(() => {
        modalImg.classList.add('zoomed');
        isZoomed = true;
    }, 50);
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    modalImg.classList.remove('zoomed');
    isZoomed = false;
    setTimeout(() => {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }, 300);
}

function updateModalImage() {
    modalImg.src = productImages[currentImageIndex].src;
    imageCounter.textContent = `${currentImageIndex + 1} / ${productImages.length}`;
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % productImages.length;
    updateModalImage();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + productImages.length) % productImages.length;
    updateModalImage();
}

closeModal.addEventListener('click', closeImageModal);
prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);

modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeImageModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeImageModal();
    } else if (e.key === 'ArrowRight') {
        nextImage();
    } else if (e.key === 'ArrowLeft') {
        prevImage();
    }
});

modalImg.addEventListener('dblclick', function() {
    if (isZoomed) {
        this.classList.remove('zoomed');
        isZoomed = false;
    } else {
        this.classList.add('zoomed');
        isZoomed = true;
    }
});

modalImg.addEventListener('mousedown', function(e) {
    if (!isZoomed) return;

    e.preventDefault();
    startX = e.clientX - this.offsetLeft;
    startY = e.clientY - this.offsetTop;

    this.style.cursor = 'grabbing';

    document.addEventListener('mousemove', dragImage);
    document.addEventListener('mouseup', stopDrag);
});

function dragImage(e) {
    if (!isZoomed) return;

    e.preventDefault();
    moveX = e.clientX - startX;
    moveY = e.clientY - startY;

    modalImg.style.left = moveX + 'px';
    modalImg.style.top = moveY + 'px';
    modalImg.style.position = 'absolute';
}

function stopDrag() {
    document.removeEventListener('mousemove', dragImage);
    document.removeEventListener('mouseup', stopDrag);
    modalImg.style.cursor = 'grab';
}

modalImg.addEventListener('load', function() {
    this.style.left = '0';
    this.style.top = '0';
    this.style.position = 'static';
});

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

function addToCart(product, quantity, size) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProductIndex = cart.findIndex(item =>
        item.id === product.id && item.size === size
    );

    if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity,
            size: size,
            image: product.images[0]
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span>✓</span>
            <p>${message}</p>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function loadProduct() {
    console.log('Loading product with ID:', productId);
    const product = getProductById(productId);

    if (!product) {
        console.error('Product not found with ID:', productId);
        window.location.href = 'index.html';
        return;
    }

    console.log('Product found:', product);

    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productPrice').textContent = `${product.price} руб.`;
    document.getElementById('productDescription').textContent = product.description;

    if (product.preorder) {
        document.getElementById('preorderBadge').style.display = 'block';
    }

    const gallery = document.getElementById('imageGallery');
    console.log('Gallery element:', gallery);

    gallery.innerHTML = '';

    product.images.forEach((imageSrc, index) => {
        console.log('Adding image:', imageSrc);

        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = `${product.name} - фото ${index + 1}`;
        img.loading = "lazy";

        img.addEventListener('load', function() {
            console.log('Image loaded:', imageSrc);
            img.classList.add('loaded');
        });

        img.addEventListener('error', function() {
            console.error('Error loading image:', imageSrc);
        });

        if (index === 0) img.classList.add('active');

        img.addEventListener('click', () => {
            productImages = Array.from(gallery.querySelectorAll('img'));
            openModal(index);
        });

        gallery.appendChild(img);
    });

    const detailsContainer = document.getElementById('productDetails');
    detailsContainer.innerHTML = `
        <h4>Информация о товаре:</h4>
        <ul>
            <li><strong>В наличии:</strong> ${product.inStock} шт.</li>
            <li><strong>Всего произведено:</strong> ${product.total} шт.</li>
            <li><strong>Коллекция:</strong> ${product.collection}</li>
        </ul>
    `;

    const sizeOptions = document.querySelectorAll('.size-option');
    const sizeError = document.getElementById('sizeError');

    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            sizeOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            selectedSize = this.getAttribute('data-size');
            sizeError.style.display = 'none';
        });
    });

    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');

    decreaseBtn.addEventListener('click', () => {
        if (quantityInput.value > 1) {
            quantityInput.value = parseInt(quantityInput.value) - 1;
        }
    });

    increaseBtn.addEventListener('click', () => {
        if (quantityInput.value < 10) {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        }
    });

    document.getElementById('addToCartBtn').addEventListener('click', function() {
        if (!selectedSize) {
            sizeError.style.display = 'block';
            return;
        }

        const quantity = parseInt(quantityInput.value);
        addToCart(product, quantity, selectedSize);
        showNotification(`Товар "${product.name}" добавлен в корзину`);
    });

    updateCartCount();
}

document.addEventListener('DOMContentLoaded', loadProduct);
