'use strict';

document.querySelector('.contact-social').innerHTML = socialLinks(networks);
const contact = document.querySelector('#contact-form');
contact.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(contact);
    const message = fields.get('message').trim();
    if (!message) {
        contact.nextElementSibling.textContent = 'Please enter a message.';
        contact.elements.message.focus();
        return;
    }
    const subject = 'Message from ' + fields.get('name').trim();
    const body = message + '\n\nReply to ' + fields.get('email');
    contact.nextElementSibling.textContent = 'Send your message in your email app, or email christ@email.com directly.';
    location.href = `mailto:christ@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
