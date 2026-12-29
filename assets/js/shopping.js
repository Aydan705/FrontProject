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
                <a class="img">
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
                        <h3 class="title"><a>${product.name}</a></h3>
                        <a class="category" href="shop.html">Catalog</a>
                    </div>
                    <div class="price"><span>$${product.price}</span></div>
                </div>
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

function renderList(cart, wishlist) {
    const list = document.querySelector('#list');
    if (!list) return;

    const entries = wishlist.map(id => ({ id }));
    if (!entries.length) {
        list.innerHTML = `<p>Your ${page} is empty.</p>`;
        return;
    }
    const columns = ['#', 'Image', 'Product Name', 'Stock Status',
        'Price', 'Remove'];

    const rows = entries.map((item, index) => {
        const product = productById(item.id);
        const cells = [
            index + 1,
            `<a><img src="${productImage(item.id)}" alt="${product.name}"></a>`,
            `<a>${product.name}</a> ${item.color || ''}`,
            'In Stock',
            money(product.price),
                `<button data-wish="${item.id}" aria-label="Remove ${product.name} from wishlist"><i class="fa fa-trash-o"></i></button>`
        ];
        return '<tr>' + cells.map((cell, i) => `<td data-label="${columns[i]}">${cell}</td>`).join('') + '</tr>';
    });
    list.innerHTML = `<table>
        <thead><tr>${columns.map(label => `<th>${label}</th>`).join('')}</tr></thead>
        <tbody>${rows.join('')}</tbody>
    </table>`;
}

function refreshShopping() {
    const wishlist = readWishlist();
    renderList([], wishlist);
    document.querySelectorAll('.wishlist, #save').forEach(button => {
        const saved = wishlist.includes(Number(button.dataset.wish));
        button.setAttribute('aria-pressed', String(saved));
        const icon = button.querySelector('i');
        if (icon.classList.contains('fa')) icon.className = saved ? 'fa fa-heart' : 'fa fa-heart-o';
        else icon.className = saved ? 'ion-ios-heart' : 'ion-ios-heart-outline';
    });
}

document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { wish, add, step, remove } = button.dataset;
    if (wish) toggleWishlist(Number(wish));
});
document.addEventListener('shoppingchange', refreshShopping);
window.addEventListener('storage', refreshShopping);
window.addEventListener('pageshow', refreshShopping);
renderCatalog();
refreshShopping();
