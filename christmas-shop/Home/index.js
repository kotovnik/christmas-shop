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
const sliderWrapper = document.querySelector('.slider');
const slider = document.querySelector('.slider-wrapper');
sliderBtnLeft.addEventListener('click', moveL);
sliderBtnRight.addEventListener('click', moveR);
window.addEventListener('resize', resize);
let steps;
let stepWidth;
let currentStep = 0;
function resize() {
    slider.style.transform = `translateX(0px)`; // при изменении ширины окна позиция слайдера обнуляется
    sliderBtnRight.classList.remove("disabled-btn");
    currentStep = 0;
    sliderBtnLeft.classList.add("disabled-btn");
    steps = (document.querySelector('.slider').clientWidth <= 768) ? 6 : 3;
    console.log("steps: ", steps);
    stepWidth = Math.round((slider.scrollWidth - slider.clientWidth) / steps);
    console.log("stepWidth: ", stepWidth);
    console.log("slider.scrollWidth: ", slider.scrollWidth); // 1989 - длина слайдера
    console.log("slider.clientWidth: ", slider.clientWidth); // 1276 при максимальном
}
resize();

function moveR() {
    // slider.scrollLeft += stepWidth;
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

            card.addEventListener("click", function () {
                shadowAll.classList.add('shadow');
                document.body.classList.add('body-hidden');
                modalWindow.classList.add('show');

                const modalCardImg = modalWindow.querySelector(".card-img");
                if (item.category === "For Work") {
                    modalCardImg.src = "../assets/images/gift-for-work.png";
                } else  if (item.category === "For Health") {
                    modalCardImg.src = "../assets/images/gift-for-health.png";
                } else  if (item.category === "For Harmony") {
                    modalCardImg.src = "../assets/images/gift-for-harmony.png";
                }

                const modalCardText = modalWindow.querySelector(".card-text");
                modalCardText.innerHTML = item.category;
                if (item.category === "For Work") {
                    modalCardText.classList.add('for-work');
                } else  if (item.category === "For Health") {
                    modalCardText.classList.add('for-health');
                } else  if (item.category === "For Harmony") {
                    modalCardText.classList.add('for-harmony');
                }

                const modalCardTitle = modalWindow.querySelector('.card-title');
                modalCardTitle.innerHTML = item.name;
                const modalCardParagraph = modalWindow.querySelector('.modal-card-text');
                modalCardParagraph.innerHTML = item.description;

                const superpowerLive = modalWindow.querySelector("#superpower-live");
                superpowerLive.innerHTML = item.superpowers.live;
                const superpowerCreate = modalWindow.querySelector("#superpower-create");
                superpowerCreate.innerHTML = item.superpowers.create;
                const superpowerLove = modalWindow.querySelector("#superpower-love");
                superpowerLove.innerHTML = item.superpowers.love;
                const superpowerDream = modalWindow.querySelector("#superpower-dream");
                superpowerDream.innerHTML = item.superpowers.dream;

                const snowflakeBox = modalWindow.querySelector('#live-icon-box'); // контейнер картинок create-icon-box
                const snowflakeBoxCreate = modalWindow.querySelector('#create-icon-box');
                const snowflakeBoxLove = modalWindow.querySelector('#love-icon-box');
                const snowflakeBoxDream = modalWindow.querySelector('#dream-icon-box');

                snowflakeBox.innerHTML = '';
                snowflakeBoxCreate.innerHTML = '';
                snowflakeBoxLove.innerHTML = '';
                snowflakeBoxDream.innerHTML = '';

                for (let i = 0; i < item.superpowers.live[1]; i += 1) {
                    // console.log("itteration: ", i);
                    const snowflakeModal = document.createElement('img');
                    snowflakeModal.classList.add("modal-icon");
                    snowflakeModal.src = "../assets/svg/snowflake-modal.svg";
                    snowflakeBox.appendChild(snowflakeModal);
                }
                for (let k = 0; k < (5 - item.superpowers.live[1]); k += 1) {
                    const snowflakeModal = document.createElement('img');
                    snowflakeModal.classList.add("modal-icon");
                    snowflakeModal.src = "../assets/svg/snowflake-opasity-modal.svg";
                    snowflakeBox.appendChild(snowflakeModal);
                }
                for (let i = 0; i < item.superpowers.create[1]; i += 1) {
                    // console.log("itteration: ", i);
                    const snowflakeModal = document.createElement('img');
                    snowflakeModal.classList.add("modal-icon");
                    snowflakeModal.src = "../assets/svg/snowflake-modal.svg";
                    snowflakeBoxCreate.appendChild(snowflakeModal);
                }
                for (let k = 0; k < (5 - item.superpowers.create[1]); k += 1) {
                    const snowflakeModal = document.createElement('img');
                    snowflakeModal.classList.add("modal-icon");
                    snowflakeModal.src = "../assets/svg/snowflake-opasity-modal.svg";
                    snowflakeBoxCreate.appendChild(snowflakeModal);
                }
                for (let i = 0; i < item.superpowers.love[1]; i += 1) {
                    // console.log("itteration: ", i);
                    const snowflakeModal = document.createElement('img');
                    snowflakeModal.classList.add("modal-icon");
                    snowflakeModal.src = "../assets/svg/snowflake-modal.svg";
                    snowflakeBoxLove.appendChild(snowflakeModal);
                }
                for (let k = 0; k < (5 - item.superpowers.love[1]); k += 1) {
                    const snowflakeModal = document.createElement('img');
                    snowflakeModal.classList.add("modal-icon");
                    snowflakeModal.src = "../assets/svg/snowflake-opasity-modal.svg";
                    snowflakeBoxLove.appendChild(snowflakeModal);
                }
                for (let i = 0; i < item.superpowers.dream[1]; i += 1) {
                    const snowflakeModal = document.createElement('img');
                    snowflakeModal.classList.add("modal-icon");
                    snowflakeModal.src = "../assets/svg/snowflake-modal.svg";
                    snowflakeBoxDream.appendChild(snowflakeModal);
                }
                for (let k = 0; k < (5 - item.superpowers.dream[1]); k += 1) {
                    const snowflakeModal = document.createElement('img');
                    snowflakeModal.classList.add("modal-icon");
                    snowflakeModal.src = "../assets/svg/snowflake-opasity-modal.svg";
                    snowflakeBoxDream.appendChild(snowflakeModal);
                }
            });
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

// cards.forEach(function (card) {
//     card.addEventListener("click", function () {
//         shadowAll.classList.add('shadow');
//         document.body.classList.add('body-hidden');
//         modalWindow.classList.add('show');
//     });
// });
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
    let days = Math.floor(timeDifference / 86400000);
    let hours = Math.floor((timeDifference % 86400000) / 3600000);
    let minutes = Math.floor((timeDifference % 3600000) / 60000);
    let seconds = Math.floor((timeDifference % 60000) / 1000);
    const day = document.querySelector('.days');
    day.innerHTML = days;
    const hour = document.querySelector('.hours');
    hour.innerHTML = hours;
    const minute = document.querySelector('.minutes');
    minute.innerHTML = minutes;
    const second = document.querySelector('.seconds');
    second.innerHTML = seconds;
}, 1000);
