const buttons = document.querySelectorAll('.category-btn');
const frame = document.getElementById('catalog_frame');

buttons.forEach(button => {
    button.addEventListener('click', function(event) {
        event.preventDefault();

        // Забираємо active у всіх категорій
        buttons.forEach(btn => {
            btn.classList.remove('active');
        });

        // Додаємо active натиснутій категорії
        this.classList.add('active');

        // Відкриваємо сторінку категорії в iframe
        frame.src = this.dataset.page;
    });
});


const sortSelect = document.getElementById('sort_select');

function sendSort() {
    frame.contentWindow.postMessage({ sort: sortSelect.value }, '*');
}

sortSelect.addEventListener('change', sendSort);
frame.addEventListener('load', sendSort); // зберігає сортування після зміни категорії

const page = new URLSearchParams(window.location.search).get('page');
const names = ['badroom', 'kitchen', 'office', 'living']; // у порядку кнопок

if (names.includes(page)) {
    buttons[names.indexOf(page)].click();
} else if (page === 'warderobe') {
    buttons.forEach(btn => btn.classList.remove('active'));
    frame.src = 'categori/warderobe/warderobe.html';
}

(function () {
    const frame = document.getElementById('catalog_frame');

    // ---------- Головна сторінка: чекбокси ----------
    if (frame) {
        const boxes = [...document.querySelectorAll('.material input[type="checkbox"]')];
        const counter = document.querySelector('.catalog_top h2');

        const send = () => frame.contentWindow.postMessage({
            type: 'material-filter',
            materials: boxes.filter(box => box.checked).map(box => box.value)
        }, '*');

        boxes.forEach(box => box.addEventListener('change', send));
        frame.addEventListener('load', send);

        window.addEventListener('message', event => {
            if (event.source !== frame.contentWindow) return;
            if (event.data?.type === 'catalog-ready') send();
            if (event.data?.type === 'catalog-count') {
                counter.textContent = 'Знайдено: ' + event.data.count;
            }
        });
        return;
    }

    // ---------- Каталог в iframe: картки ----------
    const list = document.querySelector('.main_catalog_list');

    const empty = document.createElement('p');
    empty.textContent = 'За обраними матеріалами нічого не знайдено. Зніміть одну з позначок.';
    empty.style.display = 'none';
    list.after(empty);

    window.addEventListener('message', event => {
        if (event.source !== window.parent || event.data?.type !== 'material-filter') return;

        const selected = event.data.materials;
        let count = 0;

        list.querySelectorAll('.card_product').forEach(card => {
            const materials = (card.dataset.material || '').split(' ');
            // Показуємо, якщо нічого не обрано або є хоча б один з обраних матеріалів
            const visible = selected.length === 0 || selected.some(m => materials.includes(m));
            card.style.display = visible ? '' : 'none';
            if (visible) count++;
        });

        empty.style.display = count ? 'none' : '';
        window.parent.postMessage({ type: 'catalog-count', count }, '*');
    });

    window.parent.postMessage({ type: 'catalog-ready' }, '*');
})();