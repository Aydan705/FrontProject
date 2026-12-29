'use strict';

function renderCatalog() {
    const grid = document.querySelector('#products');
    if (!grid) return;

    const query = page === 'shop' ? (params.get('q') || '').trim().toLowerCase() : '';
    const matches = products.filter(product => product.name.toLowerCase().includes(query));
    if (query) {
        const summary = document.querySelector('#search-result');
        summary.hidden = false;
        summary.textContent = `${matches.length} results for “${query}” • `;
        const clear = document.createElement('a');
        clear.href = 'shop.html';
        clear.textContent = 'Show all products';
        summary.append(clear);
    }

    grid.innerHTML = matches.map(product => `
        <article class="product" id="product-${product.id}" tabindex="-1">
            <div class="image">
                <a class="img" href="${detailsLink(product.id)}">
                    <img src="${productImage(product.id)}" alt="${product.name}" width="370" height="440">
                </a>
                <button class="wishlist" data-wish="${product.id}" aria-label="Save ${product.name}">
                    <i class="fa fa-heart-o"></i>
                </button>
                ${product.isNew ? '<span class="label">New</span>' : ''}
            </div>
            <div class="content">
                <div class="head">
                    <div class="title-category">
                        <h3 class="title"><a href="${detailsLink(product.id)}">${product.name}</a></h3>
                        <a class="category" href="shop.html">Catalog</a>
                    </div>
                    <div class="price"><span>$${product.price}</span></div>
                </div>
                <div class="action-button"><button data-add="${product.id}">Add to Cart</button></div>
            </div>
        </article>`).join('');

    if (page === 'shop' && !query) setupProductIndex();
}

function setupProductIndex() {
    const nav = document.querySelector('.product-index');
    nav.hidden = false;
    nav.innerHTML = products.map(product =>
        `<a href="#product-${product.id}" title="${product.name}">${product.id}</a>`
    ).join('') + '<a class="next" aria-label="Next product"><i class="fa fa-angle-right"></i></a>';

    function selectLink() {
        const links = [...nav.querySelectorAll('a:not(.next)')];
        const current = links.find(link => link.hash === location.hash) || links[0];
        links.forEach(link => link.classList.toggle('current', link === current));
        const next = (links.indexOf(current) + 1) % links.length;
        nav.querySelector('.next').href = links[next].hash;
    }
    window.addEventListener('hashchange', selectLink);
    selectLink();
}

function quantityControl(quantity, index = '') {
    return `<div class="quantity" data-index="${index}">
        <button aria-label="Decrease quantity" data-step="-1"><i class="fa fa-angle-left"></i></button>
        <input aria-label="Quantity" type="number" min="1" step="1" value="${quantity}">
        <button aria-label="Increase quantity" data-step="1"><i class="fa fa-angle-right"></i></button>
    </div>`;
}

function totalPrice(cart) {
    const total = cart.reduce((sum, item) => sum + productById(item.id).price * item.quantity, 0);
    return money(total);
}

function removeButton(index, name) {
    return `<button data-remove="${index}" aria-label="Remove ${name} from cart"><i class="fa fa-trash-o"></i></button>`;
}

function renderMiniCart(cart) {
    document.querySelector('#count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    const miniCart = document.querySelector('#mini-cart');
    const rows = cart.map((item, index) => {
        const product = productById(item.id);
        return `<div class="mini-item">
            <a href="${detailsLink(item.id)}"><img src="${productImage(item.id)}" alt="${product.name}"></a>
            <div>
                <a href="${detailsLink(item.id)}">${product.name}</a>
                <p>${item.color} ${item.quantity} × ${money(product.price)}</p>
            </div>
            ${removeButton(index, product.name)}
        </div>`;
    });
    miniCart.innerHTML = `
        ${rows.join('') || '<p>Your cart is empty.</p>'}
        <div class="total">Total <strong>${totalPrice(cart)}</strong></div>
        <a class="shop-button" href="cart.html">View cart</a>`;
}

function renderList(cart, wishlist) {
    const list = document.querySelector('#list');
    if (!list) return;

    const isCart = page === 'cart';
    const entries = isCart ? cart : wishlist.map(id => ({ id }));
    if (!entries.length) {
        list.innerHTML = `<p>Your ${page} is empty.</p>`;
        return;
    }
    const columns = ['#', 'Image', 'Product Name', isCart ? 'Quantity' : 'Stock Status',
        'Price', isCart ? 'Total' : 'Add to Cart', 'Remove'];

    const rows = entries.map((item, index) => {
        const product = productById(item.id);
        const cells = [
            index + 1,
            `<a href="${detailsLink(item.id)}"><img src="${productImage(item.id)}" alt="${product.name}"></a>`,
            `<a href="${detailsLink(item.id)}">${product.name}</a> ${item.color || ''}`,
            isCart ? quantityControl(item.quantity, index) : 'In Stock',
            money(product.price),
            isCart ? money(item.quantity * product.price) : `<button class="shop-button" data-add="${item.id}">Add to Cart</button>`,
            isCart ? removeButton(index, product.name) :
                `<button data-wish="${item.id}" aria-label="Remove ${product.name} from wishlist"><i class="fa fa-trash-o"></i></button>`
        ];
        return '<tr>' + cells.map((cell, i) => `<td data-label="${columns[i]}">${cell}</td>`).join('') + '</tr>';
    });
    list.innerHTML = `<table>
        <thead><tr>${columns.map(label => `<th>${label}</th>`).join('')}</tr></thead>
        <tbody>${rows.join('')}</tbody>
    </table>`;
    if (isCart) list.innerHTML += `<div class="total">Total <strong>${totalPrice(cart)}</strong></div>`;
}

function refreshShopping() {
    const cart = readCart();
    const wishlist = readWishlist();
    renderMiniCart(cart);
    renderList(cart, wishlist);
    document.querySelectorAll('.wishlist, #save').forEach(button => {
        const saved = wishlist.includes(Number(button.dataset.wish));
        button.setAttribute('aria-pressed', String(saved));
        const icon = button.querySelector('i');
        if (icon.classList.contains('fa')) icon.className = saved ? 'fa fa-heart' : 'fa fa-heart-o';
        else icon.className = saved ? 'ion-ios-heart' : 'ion-ios-heart-outline';
    });
}

function updateQuantity(control, step = 0) {
    const input = control.querySelector('input');
    const value = Number(input.value);
    const quantity = Number.isSafeInteger(value) ? Math.max(1, value + step) : 1;
    input.value = quantity;
    if (page === 'cart') {
        const cart = readCart();
        cart[control.dataset.index].quantity = quantity;
        saveList('cart', cart);
    }
    return quantity;
}

document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { wish, add, step, remove } = button.dataset;
    if (wish) toggleWishlist(Number(wish));
    if (add) {
        const control = document.querySelector('.buy .quantity');
        const quantity = control ? updateQuantity(control) : 1;
        const color = document.querySelector('#colors :checked')?.value || '';
        addToCart(Number(add), quantity, color);
    }
    if (step) updateQuantity(button.closest('.quantity'), Number(step));
    if (remove !== undefined) {
        const cart = readCart();
        cart.splice(Number(remove), 1);
        if (saveList('cart', cart)) notify('Removed from cart');
    }
});

document.addEventListener('change', event => {
    if (event.target.matches('.quantity input')) updateQuantity(event.target.parentElement);
});
document.addEventListener('shoppingchange', refreshShopping);
window.addEventListener('storage', refreshShopping);
window.addEventListener('pageshow', refreshShopping);
renderCatalog();
refreshShopping();
