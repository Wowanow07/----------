const menu = document.querySelector('.menu-wrapper');

menu.addEventListener('mouseenter', () => {
    menu.classList.add('active');
});

menu.addEventListener('mouseleave', () => {
    menu.classList.remove('active');
});