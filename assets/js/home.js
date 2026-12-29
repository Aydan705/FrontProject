'use strict';

initCarousel(document.querySelector('.hero-slider'), '.hero-item');
initCarousel(document.querySelector('.testimonial-slider'), '.single-testimonial');

document.querySelectorAll('.blog-item').forEach(article => {
    const text = article.querySelector('[id]');
    const button = article.querySelector('button');
    article.addEventListener('click', event => {
        if (!event.target.closest('button, a')) return;
        event.preventDefault();
        text.hidden = !text.hidden;
        button.textContent = text.hidden ? 'Read More' : 'Read Less';
        button.setAttribute('aria-expanded', String(!text.hidden));
    });
});

document.querySelector('.subscribe-form').addEventListener('submit', event => {
    event.preventDefault();
    const address = event.target.querySelector('input').value.trim();
    event.target.nextElementSibling.textContent = 'Confirm your subscription request in your email app.';
    location.href = 'mailto:christ@email.com?subject=Newsletter&body=' +
        encodeURIComponent('Please subscribe ' + address + ' to the Christmas newsletter.');
});
