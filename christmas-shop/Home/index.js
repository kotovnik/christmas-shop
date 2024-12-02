"use strict";
// BURGER = 22 points
const burgerClick = document.querySelector('.burger');
const navMenu = document.querySelector('.nav');
const navMenuLink = navMenu.querySelectorAll('.nav-item');
// клик на бургер
burgerClick.addEventListener('click', function() {
    burgerClick.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.classList.toggle('hidden');
});
// клик на ссылку в меню
navMenuLink.forEach(function (link) {
    link.addEventListener("click", function () {
        burgerClick.classList.toggle('active');
        navMenu.classList.toggle('open');
        document.body.classList.toggle('hidden');
    })
});
// клик мимо меню (другая область и исключение)
document.addEventListener("click", function (link) {
    if (!link.target.classList.contains('burger') && !link.target.classList.contains('stick') && !link.target.closest('nav-list')) {
        burgerClick.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.classList.remove('hidden');
    };
});
// SLIDER - SLIDER - SLIDER = 18 points
const sliderBtnLeft = document.querySelector('.left');
const sliderBtnRight = document.querySelector('.right');
const slider = document.querySelector('.slider-wrapper');
window.addEventListener('resize', resize);
let width;
let count = 0;
let steps;
let step;
function resize() {
    slider.scrollLeft = 0; // при изменении ширины окна позиция слайдера обнуляется
    console.log('resize');
    width = slider.clientWidth;
    console.log(`Width при resize = ${width}`);
    console.log(`widthWindow = ${document.querySelector('.slider').clientWidth}`)
    steps = (document.querySelector('.slider').clientWidth <= 768) ?
    () => 6 :
    () => 3;
    console.log(steps());
    step = Math.round((slider.scrollWidth - slider.clientWidth) / steps());
    console.log(`STEP${step}`);
}
resize();
console.log(slider.clientWidth); // 1276 при максимальном
console.log(slider.scrollWidth); // 1989 - длина слайдера
console.log(`slider.scrollLeft ${slider.scrollLeft}`); // scrollLeft-ширина прокрутки

sliderBtnLeft.addEventListener('click', moveL);
sliderBtnRight.addEventListener('click', moveR);
function moveR() {
    // count++;
    // animationSliderRight();
    // console.log(count);
    slider.scrollLeft += step;
    slider.classList.add('transition-left');
}
function moveL() {
    // count++;
    // animationSliderLeft();
    // console.log(count);
    slider.scrollLeft -= step;
    slider.classList.add('transition-right');
}
slider.addEventListener('animationend', (animation) => {
    console.log("заходит"); // появляется
    if (animation.animationName === 'move-left') {
        slider.classList.remove('transition-left');
    }
    if (animation.animationName === 'move-right') {
        slider.classList.remove('transition-right');
    }
});
sliderBtnLeft.addEventListener('click', moveL);
sliderBtnRight.addEventListener('click', moveR);

// MODAL MODAL MODAL MODAL 18 points
const cards = document.querySelectorAll('.card');
const modalCard = () => {
    console.log('card кликается');
}
cards.forEach(function (card) {
    card.addEventListener('click', modalCard)
});
// работа с json

async function getData() {
    console.log("getData started");
    try {
        const url = "../json/gifts.json";
        const respon = await fetch(url); // async -await - синтаксический сахар фуи
        const data = await respon.json(); // получить данные из body

        // const arrayOfTenImg = data.results;
        // imgWrap.innerHTML = '';
        // arrayOfTenImg.map((item) => {
        //     const img = document.createElement("img");
        //     img.classList.add("img-apii");
        //     // img.src = item.links.download;
        //     img.src = item.urls.small;

        //     imgWrap.appendChild(img);
        // })

        console.log('getData: data:', data);

        return arrayOfTenImg;
    } catch (error) { // шаблон для отлова ошибок
        console.log(error);
    }
}

window.onload = function () {
    getData();
};






// function animationSliderLeft() {
//     console.log('Анимация ВЛЕВО должна начаться');
//     slider.style.transform = 'translate(-'+step+'px)';
// }
// function animationSliderRight() {
//     console.log('анимация ВПРАВО должна начаться');
//     slider.style.transform = 'translate(+'+step+'px)';
// }

// const moveLeft = () => {
//     slider.classList.add('transition-left');
//     slider.classList.remove('transition-right');
//     // sliderBtnLeft.removeEventListener('click', moveLeft);
//     // sliderBtnRight.removeEventListener('click', moveRight);
// };
// const moveRight = () => {
//     slider.classList.add('transition-right');
//     slider.classList.remove('transition-left');
//     // sliderBtnRight.removeEventListener('click', moveRight);
//     // sliderBtnLeft.removeEventListener('click', moveLeft);
// };
// sliderBtnLeft.addEventListener('click', moveLeft);
// sliderBtnRight.addEventListener('click', moveRight);