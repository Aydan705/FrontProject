'use strict';

const products = [
    {
        id: 1, name: 'Holiday Candle', price: 38, isNew: true,
        description: 'A warm ivory pillar candle surrounded by evergreen sprigs and red berries. The small wreath makes a festive centrepiece for your Christmas table.',
        material: 'Wax and decorative greenery',
        info: 'Choose an ivory, red or striped candle to match the rest of your holiday decorations. Place the candle on a heat-resistant holder and keep decorations clear of the flame.',
        review: 'The little red berries look lovely with our Christmas table linen.'
    },
    {
        id: 2, name: 'Christmas Tree', price: 38,
        description: 'A classic evergreen tree dressed with red ornaments, golden garlands and a shining star. Little wrapped parcels complete the scene at its base.',
        material: 'Synthetic greenery and ribbon',
        info: 'The tree comes decorated from top to bottom. Gently spread the branches and arrange the parcels around its base for a welcoming holiday display.',
        review: 'The golden star is my favourite detail on this tree.'
    },
    {
        id: 3, name: 'Santa Claus Doll', price: 38,
        description: 'A smiling Santa with a snowy white beard, striped hat and green mittens. His outstretched arms are ready to welcome the whole family.',
        material: 'Painted resin',
        info: 'Set this seated Santa on a mantel or bookshelf. His compact shape fits neatly between cards and other holiday keepsakes.',
        review: 'Santa looks so cheerful on the shelf beside our tree.'
    },
    {
        id: 4, name: 'Holiday Cap', price: 38, isNew: true,
        description: 'A bright red Santa cap with a soft white trim and fluffy pom-pom. A comfortable finishing touch for family photos and holiday parties.',
        material: 'Plush polyester',
        info: 'The wide turn-up keeps the cap comfortably in place. Spot clean with a damp cloth and allow to air dry before storing.',
        review: 'The soft white cuff was comfortable all evening.'
    },
    {
        id: 5, name: 'Holiday Doll', price: 38,
        description: 'A little snowman ringing a golden bell, wrapped in a red scarf and matching holly-trimmed hat. A playful winter decoration for a desk or windowsill.',
        material: 'Painted resin',
        info: 'Display the snowman alone or pair it with Santa to create a winter scene. Use a soft dry cloth to dust the painted details.',
        review: 'We put the snowman next to our advent calendar.'
    },
    {
        id: 6, name: 'Holiday Candle', price: 38,
        description: 'Three golden pillar candles nestled in pine sprigs, with a satin bow and matching gold stars. The different heights give the arrangement a soft, layered glow.',
        material: 'Wax, ribbon and decorative greenery',
        info: 'Arrange these three pillars as a group or space them along a table. Remove all ribbons and decorative pieces before lighting.',
        review: 'The gold ribbon matched our holiday place settings perfectly.'
    }
];

const productById = id => products.find(product => product.id === Number(id));
const productImage = id => `assets/img/product/${id}.jpg`;
const detailsLink = id => `product-details.html?id=${id}`;
const money = amount => '$' + amount.toFixed(2);
const colors = { Mint: '#51bd99', Green: '#83a931', Red: '#c8001e', Black: '#414141' };
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);

function readList(key) {
    try {
        const items = JSON.parse(localStorage.getItem(key));
        return Array.isArray(items) ? items : [];
    } catch {
        return [];
    }
}

function readCart() {
    return readList('cart').filter(item =>
        item && Number.isInteger(item.id) && productById(item.id) &&
        Number.isSafeInteger(item.quantity) && item.quantity > 0 &&
        (item.color === '' || Object.hasOwn(colors, item.color))
    );
}

function readWishlist() {
    return readList('wishlist').filter(id => Number.isInteger(id) && productById(id));
}

let noticeTimer;
function notify(message) {
    const notice = document.querySelector('#notification');
    notice.textContent = message;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.textContent = '', 2400);
}

function saveList(key, items) {
    try {
        localStorage.setItem(key, JSON.stringify(items));
    } catch {
        notify('Please enable browser storage to save your items.');
        return false;
    }
    document.dispatchEvent(new Event('shoppingchange'));
    return true;
}

function toggleWishlist(id) {
    const wishlist = readWishlist();
    const saved = wishlist.includes(id);
    const updated = saved ? wishlist.filter(value => value !== id) : [...wishlist, id];
    if (saveList('wishlist', updated)) {
        notify(saved ? 'Removed from wishlist' : 'Added to wishlist');
    }
}

function addToCart(id, quantity = 1, color = '') {
    const cart = readCart();
    const item = cart.find(entry => entry.id === id && entry.color === color);
    if (item) {
        item.quantity += quantity;
    } else {
        cart.push({ id, quantity, color });
    }
    if (saveList('cart', cart)) {
        notify(`${productById(id).name} added to cart`);
    }
}
