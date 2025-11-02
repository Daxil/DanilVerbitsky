function displayCollections() {
    const collectionsContainer = document.getElementById('collections-container');
    collectionsContainer.innerHTML = '';

    const collections = [...new Set(products.map(product => product.collection))];

    collections.forEach((collection, index) => {
        const collectionItem = document.createElement('div');
        collectionItem.className = 'collection-item' + (index === 0 ? ' active' : '');
        collectionItem.textContent = collection;
        collectionItem.setAttribute('data-collection', collection);
        collectionsContainer.appendChild(collectionItem);
    });

    const collectionItems = document.querySelectorAll('.collection-item');
    collectionItems.forEach(item => {
        item.addEventListener('click', function() {
            collectionItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            loadProducts(this.getAttribute('data-collection'));
        });
    });
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            preorder: product.preorder
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = "Добавлено!";
    setTimeout(() => {
        btn.textContent = originalText;
    }, 1500);

    event.stopPropagation();
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    displayCollections();

    if (products && products.length > 0) {
        const firstCollection = [...new Set(products.map(product => product.collection))][0];
        loadProducts(firstCollection);
    }
});

window.addEventListener('storage', function(e) {
    if (e.key === 'cart') {
        updateCartCount();
    }
});
