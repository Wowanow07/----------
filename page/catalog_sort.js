const container = document.querySelector('.main_catalog_list');
const original = [...container.querySelectorAll('.card_product')];

// Дістаємо число з тексту "24 999 ГРН"
function getPrice(card) {
    return Number(card.querySelector('.text_button h2').textContent.replace(/\D/g, ''));
}

window.addEventListener('message', event => {
    if (event.source !== window.parent) return;
    if (!event.data?.sort) return; // ігноруємо повідомлення фільтра

    const cards = [...original]; // початковий порядок = за популярністю
    if (event.data.sort === 'cheap') {
        cards.sort((a, b) => getPrice(a) - getPrice(b));
    }
    if (event.data.sort === 'expensive') {
        cards.sort((a, b) => getPrice(b) - getPrice(a));
    }

    // переміщаємо все посилання разом з карткою
    cards.forEach(card => container.appendChild(card.closest('.card_link') || card));
});