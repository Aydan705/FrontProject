'use strict';

const networks = {
    facebook: 'https://www.facebook.com/',
    twitter: 'https://x.com/',
    linkedin: 'https://www.linkedin.com/',
    instagram: 'https://www.instagram.com/',
    'pinterest-p': 'https://www.pinterest.com/'
};

function socialLinks(links) {
    return Object.entries(links).map(([icon, url]) =>
        `<a href="${url}" target="_blank" rel="noopener" aria-label="${icon}"><i class="fa fa-${icon}"></i></a>`
    ).join('');
}

const logo = '<img src="assets/img/logo.png" width="113" height="60" alt="Christ">';
const activeMenu = { home: 'Home', shop: 'Shop', product: 'Shop', contact: 'Contact', cart: 'Pages', wishlist: 'Pages' };

document.querySelector('#site-header').innerHTML = `
    <div class="container top-bar">
        <div class="social">${socialLinks(networks)}</div>
        <a class="brand" href="index.html">${logo}</a>
        <div class="account">
            <button aria-controls="account-links" aria-expanded="false">My Account</button>
            <div class="popup" id="account-links" hidden>
                <a href="wishlist.html">Wishlist</a>
                <a href="cart.html">Shopping Cart</a>
            </div>
            <a href="wishlist.html">Wishlist</a>
            <button class="basket" aria-label="Shopping cart" aria-controls="mini-cart" aria-expanded="false">
                <i class="fa fa-shopping-cart"></i><span id="count">0</span>
            </button>
            <div class="popup" id="mini-cart" hidden></div>
        </div>
    </div>
    <div class="nav-bar">
        <div class="container nav-row">
            <a class="small-brand" href="index.html">${logo}</a>
            <button class="menu-toggle" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i class="ion-navicon"></i></button>
            <nav id="menu" aria-label="Main">
                <a href="index.html">Home</a>
                <div class="dropdown">
                    <a href="shop.html">Shop</a>
                    <button aria-label="Shop menu" aria-controls="shop-menu" aria-expanded="false">+</button>
                    <div class="submenu" id="shop-menu">
                        <a href="shop.html">Shop Page</a>
                        <a href="product-details.html">Product Details</a>
                    </div>
                </div>
                <a href="index.html#about">About</a>
                <div class="dropdown">
                    <a href="cart.html">Pages</a>
                    <button aria-label="Pages menu" aria-controls="pages-menu" aria-expanded="false">+</button>
                    <div class="submenu" id="pages-menu">
                        <a href="cart.html">Cart</a>
                        <a href="wishlist.html">Wishlist</a>
                    </div>
                </div>
                <a href="index.html#blog">Blog</a>
                <a href="contact.html">Contact</a>
            </nav>
            <button class="search-toggle" aria-label="Search" aria-expanded="false" aria-controls="search">
                <i class="ion-ios-search-strong"></i>
            </button>
            <form id="search" role="search" action="shop.html" hidden>
                <input type="search" name="q" placeholder="Search..." aria-label="Search products" required>
                <button aria-label="Submit search"><i class="ion-ios-search-strong"></i></button>
            </form>
        </div>
    </div>
    <a class="to-top" href="#site-header" aria-label="Back to top" hidden><i class="fa fa-angle-up"></i></a>`;

document.querySelectorAll('#menu a').forEach(link => {
    if (link.textContent === activeMenu[page]) link.classList.add('active');
});

document.querySelector('footer').innerHTML = `
    <div class="container">
        <div class="footer-top">
            <div class="footer-widget" id="about">
                <a href="index.html"><img src="assets/img/footer-logo.png" alt="Christ"></a>
                <p>Contrary to popular belief, Lorem Ipsum is nosimply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over Lorem Ipsum is nosimply random text.</p>
            </div>
            <div class="footer-widget">
                <h2 class="widget-title">Information</h2>
                <ul>
                    <li><a href="index.html#about">About us</a></li>
                    <li><a href="shop.html">Shop</a></li>
                    <li><a href="cart.html">Shopping cart</a></li>
                    <li><a href="wishlist.html">Wishlist</a></li>
                    <li><a href="index.html#blog">Blog</a></li>
                    <li><a href="contact.html">Contact us</a></li>
                </ul>
            </div>
            <div class="footer-widget">
                <h2 class="widget-title">Categories</h2>
                <ul>
                    <li><a href="shop.html?q=cap">Costumes</a></li>
                    <li><a href="shop.html?q=candle">Candles</a></li>
                    <li><a href="shop.html?q=doll">Dolls</a></li>
                    <li><a href="shop.html?q=tree">Christmas Trees</a></li>
                    <li><a href="shop.html">Decorations</a></li>
                </ul>
            </div>
            <div class="footer-widget">
                <h2 class="widget-title">Contact Us</h2>
                <ul>
                    <li><span>Address:</span> House 09, Road 3, Dhaka</li>
                    <li><span>Phone:</span> +99 854 785 65</li>
                    <li><span>Fax:</span> +55 784 7585</li>
                    <li><span>Email:</span> <a href="mailto:christ@email.com">christ@email.com</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom"><p>Powered by <a href="https://hastech.company/">HasTech</a>.</p></div>
    </div>`;

const header = document.querySelector('#site-header');
const bar = header.querySelector('.nav-bar');
const topBar = header.querySelector('.top-bar');
const menu = header.querySelector('#menu');
const backToTop = header.querySelector('.to-top');

function updateNavigation() {
    bar.classList.toggle('stuck', window.scrollY >= topBar.offsetHeight);
    backToTop.hidden = window.scrollY < 300;
}

function setExpanded(button, open) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', String(open));
    if (panel === menu) {
        menu.classList.toggle('open', open);
        button.firstElementChild.className = open ? 'ion-android-close' : 'ion-navicon';
    } else if (panel.classList.contains('submenu')) {
        button.textContent = open ? '−' : '+';
    } else {
        panel.hidden = !open;
        if (panel.id === 'search') {
            button.firstElementChild.className = open ? 'ion-android-close' : 'ion-ios-search-strong';
            if (open) panel.querySelector('input').focus();
        }
    }
}

function closePanels(target) {
    header.querySelectorAll('[aria-expanded="true"]').forEach(button => {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        if (!panel.contains(target) && !button.contains(target)) setExpanded(button, false);
    });
}

document.addEventListener('click', event => {
    closePanels(event.target);
    const button = event.target.closest('#site-header [aria-controls]');
    if (button) setExpanded(button, button.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePanels(null);
});
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();
