'use strict';

function renderCatalog() {
    const grid = document.querySelector('#products');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <article class="product" id="product-${product.id}" tabindex="-1">
            <div class="image">
                <a class="img">
                    <img src="${productImage(product.id)}" alt="${product.name}" width="370" height="440">
                </a>
                ${product.isNew ? '<span class="label">New</span>' : ''}
            </div>
            <div class="content">
                <div class="head">
                    <div class="title-category">
                        <h3 class="title"><a>${product.name}</a></h3>
                        <a class="category">Catalog</a>
                    </div>
                    <div class="price"><span>$${product.price}</span></div>
                </div>
            </div>
        </article>`).join('');
}

renderCatalog();
