document.addEventListener("DOMContentLoaded", function () {

    // ЛІЧИЛЬНИК ТОВАРУ

    let count = 1;

    const countValue = document.getElementById("count_value");
    const plusButton = document.getElementById("pluss_count");
    const minusButton = document.getElementById("minus_count");

    if (countValue && plusButton && minusButton) {

        plusButton.addEventListener("click", function () {
            count++;
            countValue.textContent = count;
        });

        minusButton.addEventListener("click", function () {
            if (count > 1) {
                count--;
                countValue.textContent = count;
            }
        });
    }


    // ГАЛЕРЕЯ ФОТОГРАФІЙ

    const mainImg = document.getElementById("main_img");
    const miniImgs = document.querySelectorAll(".mini_img img");

    if (mainImg) {
    miniImgs.forEach(function (img) {

        img.addEventListener("click", function () {

            if (mainImg.src === this.src) return;

            const oldSrc = mainImg.src;
            const clickedImg = this;

            mainImg.style.opacity = "0";
            clickedImg.style.opacity = "0";

            setTimeout(function () {

                mainImg.src = clickedImg.src;
                clickedImg.src = oldSrc;

                mainImg.style.opacity = "1";
                clickedImg.style.opacity = "1";

            }, 350);

        });

    });
}

});


document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".tab-button");
    const contents = document.querySelectorAll(".tab-content");

    buttons.forEach(button => {
        button.addEventListener("click", function () {

            // Прибираємо активний клас з кнопок
            buttons.forEach(btn => btn.classList.remove("active"));

            // Активуємо натиснуту кнопку
            this.classList.add("active");

            // Приховуємо всі блоки
            contents.forEach(content => content.classList.remove("active"));

            // Показуємо потрібний блок
            const tabId = this.getAttribute("data-tab");
            document.getElementById(tabId).classList.add("active");

        });
    });

});