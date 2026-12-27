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