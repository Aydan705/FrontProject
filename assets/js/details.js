'use strict';

const product = productById(params.get('id')) || products[0];
document.title = product.name + ' | Christ Christmas Gift Shop';
document.querySelector('#product-name').textContent = product.name;
document.querySelector('.rating').innerHTML = '<i class="fa fa-star"></i>'.repeat(5);
document.querySelector('#price').textContent = money(product.price);
document.querySelector('#description').textContent = product.description;
document.querySelector('#more-info').textContent = product.info;
document.querySelector('#reviews').textContent = '★★★★★  ' + product.review;
document.querySelector('#data-sheet').innerHTML = `
    <tr><th>Product</th><td>${product.name}</td></tr>
    <tr><th>Material</th><td>${product.material}</td></tr>
    <tr><th>Availability</th><td>In Stock</td></tr>`;

document.querySelector('#colors').innerHTML = Object.entries(colors).map(([name, color]) =>
    `<input type="radio" name="color" value="${name}" aria-label="${name}" title="${name}" style="background-color: ${color}">`
).join('');
document.querySelector('.buy').innerHTML = quantityControl(1) +
    `<button class="shop-button" data-add="${product.id}">Add to Cart</button>`;
document.querySelector('#save').dataset.wish = product.id;
refreshShopping();

const link = encodeURIComponent(location.href);
document.querySelector('#email-friend').href = `mailto:?subject=${encodeURIComponent(product.name)}&body=${link}`;
document.querySelector('#print').addEventListener('click', () => window.print());
document.querySelector('.share').insertAdjacentHTML('beforeend', socialLinks({
    facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + link,
    twitter: 'https://twitter.com/intent/tweet?url=' + link,
    instagram: networks.instagram,
    'pinterest-p': 'https://www.pinterest.com/pin/create/button/?url=' + link
}));

const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(button => {
            const panel = document.getElementById(button.getAttribute('aria-controls'));
            panel.hidden = tab !== button;
            button.setAttribute('aria-pressed', String(tab === button));
        });
    });
});

// Only the first candle has a separate set of photos in the template.
// For the other products the extra views show close-ups of the same item.
function galleryViews(id) {
    if (id === 1) {
        return [1, 2, 3, 4].map(number => ({
            photo: `assets/img/product-details/${number}.jpg`,
            thumbnail: `assets/img/product-details/thumb-${number}.jpg`,
            position: 'center'
        }));
    }
    return ['center', 'top', 'middle', 'bottom'].map(position => ({
        photo: productImage(id), thumbnail: productImage(id), position
    }));
}

const views = galleryViews(product.id);
const mainPhoto = document.querySelector('#main-photo');
const previews = document.querySelector('#previews');
let selected = 0;

function selectImage(index) {
    selected = (index + views.length) % views.length;
    const photo = views[selected];
    mainPhoto.src = photo.photo;
    mainPhoto.alt = `${product.name}, view ${selected + 1}`;
    mainPhoto.className = photo.position;
    previews.innerHTML = '';
    for (let offset = 0; offset < 3; offset++) {
        const number = (selected + offset) % views.length;
        const view = views[number];
        const button = document.createElement('button');
        button.setAttribute('aria-label', `View image ${number + 1}`);
        button.setAttribute('aria-pressed', String(number === selected));
        button.innerHTML = `<img src="${view.thumbnail}" class="${view.position}" alt="">`;
        button.addEventListener('click', () => selectImage(number));
        previews.append(button);
    }
}

document.querySelector('#previous').addEventListener('click', () => selectImage(selected - 1));
document.querySelector('#next').addEventListener('click', () => selectImage(selected + 1));
onSwipe(mainPhoto, step => selectImage(selected + step));
selectImage(0);
