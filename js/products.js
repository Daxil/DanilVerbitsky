const products = [
    {
        id: 1,
        name: "1-01",
        price: 2500,
        preorder: true,
        images: ["photo/1-01.png", "photo/1-02.png"],
        total: 100,
        collection: "2025 1-01 Fall/Winter"
    },
    {
        id: 2,
        name: "1-02",
        price: 2500,
        preorder: true,
        images: ["photo/1-11.png", "photo/1-12.png"],
        total: 100,
        collection: "2025 1-01 Fall/Winter"
    }
];

function loadProducts(collection = null) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    let filteredProducts = collection ? products.filter(product => product.collection === collection) : products;

    filteredProducts.forEach(function(product) {
        const column = document.createElement('div');
        column.className = 'col-custom-5 mb-4';

        column.innerHTML = `
            <a class="card-link" href="items.html?id=${product.id}">
                <div class="card product-card h-100">
                    <div class="position-relative">
                        <div class="product-image-container">
                            <img src="${product.images[0]}"
                                 data-original="${product.images[0]}"
                                 data-hover="${product.images[1] ? product.images[1] : product.images[0]}"
                                 class="card-img-top product-image hover-image"
                                 alt="${product.name}">
                        </div>
                        ${product.preorder ? '<span class="badge bg-dark text-white preorder-badge">Предзаказ</span>' : ''}
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text">${product.price} руб.</p>
                    </div>
                </div>
            </a>
        `;

        container.appendChild(column);
    });

    addImageHoverEffects();
}

function addImageHoverEffects() {
    const hoverImages = document.querySelectorAll('.hover-image');

    hoverImages.forEach(function(image) {
        const originalSource = image.getAttribute('data-original');
        const hoverSource = image.getAttribute('data-hover');

        const preloadImage = new Image();
        preloadImage.src = hoverSource;

        image.parentElement.parentElement.addEventListener('mouseenter', function() {
            image.src = hoverSource;
        });

        image.parentElement.parentElement.addEventListener('mouseleave', function() {
            image.src = originalSource;
        });

        image.addEventListener('error', function() {
            console.error('Ошибка загрузки изображения:', this.src);
            this.src = originalSource;
        });
    });
}

function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}
