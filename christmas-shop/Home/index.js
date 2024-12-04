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
const sliderBtnLeft = document.querySelector('#left');
const sliderBtnRight = document.querySelector('#right');
const slider = document.querySelector('.slider-wrapper');
window.addEventListener('resize', resize);
// let width;
// let count = 0;
let steps;
let stepWidth;
let currentStep = 0;

function resize() {
    slider.scrollLeft = 0; // при изменении ширины окна позиция слайдера обнуляется
    sliderBtnLeft.classList.add("disabled-btn");
    // console.log('resize');
    // width = slider.clientWidth;
    // console.log(`Width при resize = ${width}`);
    // console.log(`widthWindow = ${document.querySelector('.slider').clientWidth}`)
    // steps = (document.querySelector('.slider').clientWidth <= 768) ?
    // () => 6 :
    // () => 3;
    steps = (document.querySelector('.slider').clientWidth <= 768) ? 6 : 3;
    console.log("steps: ", steps);
    stepWidth = Math.round((slider.scrollWidth - slider.clientWidth) / steps);
    console.log("stepWidth: ", stepWidth);
    console.log("slider.scrollWidth: ", slider.scrollWidth);
    console.log("slider.clientWidth: ", slider.clientWidth);
    // console.log(`STEP${stepWidth}`);
}
resize();
// console.log(slider.clientWidth); // 1276 при максимальном
// console.log(slider.scrollWidth); // 1989 - длина слайдера
// console.log(`slider.scrollLeft ${slider.scrollLeft}`); // scrollLeft-ширина прокрутки

sliderBtnLeft.addEventListener('click', moveL);
sliderBtnRight.addEventListener('click', moveR);
function moveR() {
    // count++;
    // animationSliderRight();
    // console.log(count);
    // slider.scrollLeft += stepWidth;
    // slider.classList.add('transition-left');
    console.log("[moveR] currentStep: ", currentStep);
    if (currentStep < steps) {
        currentStep++;
        updateSliderPosition();
      }
    if (currentStep === steps) {
        sliderBtnRight.classList.add("disabled-btn");
    } else {
        sliderBtnLeft.classList.remove("disabled-btn");
    }
}
function moveL() {
    // count++;
    // animationSliderLeft();
    // console.log(count);
    // slider.scrollLeft -= stepWidth;
    // slider.classList.add('transition-right');
    console.log("[moveL] currentStep: ", currentStep);
    if (currentStep > 0) {
        currentStep--;
        updateSliderPosition();
      }
    if (currentStep === 0) {
        sliderBtnLeft.classList.add("disabled-btn");
    } else {
        sliderBtnRight.classList.remove("disabled-btn");
    }

}
function updateSliderPosition() {
    console.log("updateSliderPosition: ", currentStep * stepWidth);
    slider.style.transform = `translateX(-${currentStep * stepWidth}px)`;
  }
// slider.addEventListener('animationend', (animation) => {
//     // console.log("заходит"); // появляется
//     if (animation.animationName === 'move-left') {
//         slider.classList.remove('transition-left');
//     }
//     if (animation.animationName === 'move-right') {
//         slider.classList.remove('transition-right');
//     }
// });
sliderBtnLeft.addEventListener('click', moveL);
sliderBtnRight.addEventListener('click', moveR);

// CARDS
const cardContainer = document.querySelector(".best-gifts-container-cards");
// работа с json
let arrayOfCards = [];
async function getData() {
    // console.log("getData started");
    try {
        const url = "../json/gifts.json";
        const respon = await fetch(url); // async -await - синтаксический сахар фуи
        arrayOfCards = await respon.json(); // получить данные из body
        cardContainer.innerHTML = '';
        for (let i = 0; i < 4; i += 1) {
            const item = arrayOfCards[getRandomInt(36)];
            const card = document.createElement('div');
            card.classList.add("card");

            const imgWrap = document.createElement('div');
            imgWrap.classList.add('card-img-wrapper');

            const cardImg = document.createElement('img');
            cardImg.classList.add('card-img');
            if (item.category === "For Work") {
                cardImg.src = "../assets/images/gift-for-work.png";
            } else  if (item.category === "For Health") {
                cardImg.src = "../assets/images/gift-for-health.png";
            } else  if (item.category === "For Harmony") {
                cardImg.src = "../assets/images/gift-for-harmony.png";
            }
            imgWrap.appendChild(cardImg);
            card.appendChild(imgWrap);

            const cardContent = document.createElement('div');
            cardContent.classList.add("card-content");

            const cardText = document.createElement('p');
            cardText.classList.add('card-text');
            if (item.category === "For Work") {
                cardText.classList.add('for-work');
            } else  if (item.category === "For Health") {
                cardText.classList.add('for-health');
            } else  if (item.category === "For Harmony") {
                cardText.classList.add('for-harmony');
            }
            cardText.innerText = item.category;
            cardContent.appendChild(cardText);

            const cardTitle = document.createElement('h3');
            cardTitle.classList.add('card-title');
            cardTitle.innerText = item.name;
            cardContent.appendChild(cardTitle);
            card.appendChild(cardContent);

            cardContainer.appendChild(card);
            // console.log('cardText', item.category);
            // console.log('card-title', item.name);
        }

        // console.log('getData: data:', arrayOfCards);
        // console.log('name', arrayOfCards);

        return arrayOfCards;
    } catch (error) { // шаблон для отлова ошибок
        console.log(error);
    }
}

window.onload = function () {
    getData();
};

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}
// MODAL MODAL MODAL MODAL 18 points
const shadowAll = document.querySelector('.all');
const cards = document.querySelectorAll('.best-gifts-container-cards');
const modalWindow = document.querySelector('.modal-window');
const chestBox = document.querySelector('.chest-box');
console.log(cards);

cards.forEach(function (card) {
    console.log('CARD', card);
    card.addEventListener("click", function () {
        // console.log('клаик срабатывает');
        shadowAll.classList.add('shadow');
        document.body.classList.add('body-hidden');
        modalWindow.classList.add('show');
    });
});
chestBox.addEventListener('click', function() {
    shadowAll.classList.remove('shadow');
    document.body.classList.remove('body-hidden');
    modalWindow.classList.remove('show');
});
shadowAll.addEventListener('click', function() {
    shadowAll.classList.remove('shadow');
    document.body.classList.remove('body-hidden');
    modalWindow.classList.remove('show');
});

// TIMER
let newYear = new Date(Date.UTC(2025, 0, 1, 0, 0, 0));
const timerForEverySeconds = setInterval(function() {
    let thisMoment = new Date();
    let timeDifference = newYear - thisMoment;
    // console.log(newYear);
    // console.log(thisMoment);
    // console.log(timeDifference); // 2471710294
    let days = Math.floor(timeDifference / 86400000);
    // console.log(days); // 28days
    let hours = Math.floor((timeDifference % 86400000) / 3600000);
    // console.log(hours); // 14hours
    let minutes = Math.floor((timeDifference % 3600000) / 60000);
    // console.log(minutes); // 26minutes
    let seconds = Math.floor((timeDifference % 60000) / 1000);
    // console.log(seconds); // 40seconds
    const day = document.querySelector('.days');
    day.innerHTML = days;
    const hour = document.querySelector('.hours');
    hour.innerHTML = hours;
    const minute = document.querySelector('.minutes');
    minute.innerHTML = minutes;
    const second = document.querySelector('.seconds');
    second.innerHTML = seconds;
}, 1000);
