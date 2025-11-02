let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartSize = document.getElementById('selectedSize')
    const checkoutBtn = document.getElementById('checkoutBtn');


    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;


    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart-message">
                <p>Ваша корзина пуста</p>
                <a href="index.html" class="continue-shopping">Продолжить покупки</a>
            </div>
        `;
        checkoutBtn.disabled = true;
        updateOrderSummary(0);
        return;
    }

    checkoutBtn.disabled = false;


    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <div class="cart-item-price">${item.price}<br>
                ${item.size} size
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="changeQuantity(${index}, -1)">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1"
                           onchange="updateItemQuantity(${index}, this.value)">
                    <button class="quantity-btn" onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">×</button>
        `;
        cartItems.appendChild(cartItem);
    });


    const subtotal = cart.reduce((total, item) => {
        const price = parseFloat(item.price.replace(/[^\d.]/g, ''));
        return total + (price * item.quantity);
    }, 0);

    updateOrderSummary(subtotal);
}

function updateOrderSummary(subtotal) {
    const total = subtotal ;

    document.getElementById('subtotal').textContent = `${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `${total.toFixed(2)}`;
}

function changeQuantity(index, delta) {
    const newQuantity = cart[index].quantity + delta;
    if (newQuantity >= 1 && newQuantity <= 10) {
        cart[index].quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
    }
}

function updateItemQuantity(index, quantity) {
    quantity = parseInt(quantity);
    if (quantity >= 1 && quantity <= 10) {
        cart[index].quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function checkout() {
    // Валидация формы
    const email = document.getElementById('email').value;
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const country = document.getElementById('country').value;

    if (!email || !firstName || !lastName || !address || !city || !country) {
        alert('Пожалуйста, заполните все обязательные поля');
        return;
    }


    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    alert(`Заказ оформлен! Способ оплаты: ${paymentMethod}`);


    localStorage.removeItem('cart');
    cart = [];
    updateCart();
}

document.addEventListener('DOMContentLoaded', () => {
    updateCart();


    document.getElementById('checkoutBtn').addEventListener('click', checkout);

    const formFields = ['email', 'firstName', 'lastName', 'address', 'city', 'country', 'zip'];
    formFields.forEach(field => {
        const element = document.getElementById(field);
        if (element) {

            const savedValue = localStorage.getItem(`checkout_${field}`);
            if (savedValue) {
                element.value = savedValue;
            }

            element.addEventListener('change', () => {
                localStorage.setItem(`checkout_${field}`, element.value);
            });
        }
    });
});
