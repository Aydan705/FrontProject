'use strict';

function onSwipe(element, move) {
    let start = null;
    element.addEventListener('pointerdown', event => {
        if (event.button !== 0 || event.target.closest('button, a, .dots')) return;
        start = event.clientX;
        element.setPointerCapture(event.pointerId);
    });
    element.addEventListener('dragstart', event => event.preventDefault());
    element.addEventListener('pointercancel', () => start = null);
    element.addEventListener('pointerup', event => {
        if (start === null) return;
        const distance = start - event.clientX;
        if (Math.abs(distance) > 35) move(Math.sign(distance));
        start = null;
    });
}

function initCarousel(container, selector) {
    const slides = container.querySelectorAll(selector);
    const dots = container.querySelector('.dots');
    let current = 0;

    function show(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, position) => {
            const selected = position === current;
            slide.hidden = !selected;
            slide.classList.toggle('active', selected);
            dots.children[position].classList.toggle('active', selected);
            dots.children[position].firstElementChild.setAttribute('aria-pressed', String(selected));
        });
    }

    slides.forEach((slide, index) => {
        const dot = document.createElement('li');
        dot.innerHTML = `<button aria-label="Show slide ${index + 1}"></button>`;
        dot.addEventListener('click', () => show(index));
        dots.append(dot);
    });
    onSwipe(container, step => show(current + step));
    show(0);
}
