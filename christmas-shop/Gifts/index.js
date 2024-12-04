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

// CARDS
const cardContainer = document.querySelector(".best-gifts-container-cards");
// работа с json
let arrayOfCards = [];
async function getData() {
    console.log("getData started");
    try {
        const url = "../json/gifts.json";
        const respon = await fetch(url); // async -await - синтаксический сахар фуи
        arrayOfCards = await respon.json(); // получить данные из body
        cardContainer.innerHTML = '';
        arrayOfCards.map((item, index) => {
            const card = document.createElement('div');
            card.classList.add("card");
            // card.id = index;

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
        })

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
// MODAL MODAL MODAL MODAL 18 points
const shadowAll = document.querySelector('.all');
// const cards = document.querySelectorAll('.card');
const modalWindow = document.querySelector('.modal-window');
const chestBox = document.querySelector('.chest-box');
// console.log("cards: ", cards);

// cards.forEach(function (card ) {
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

// BUTTON BACK TO TOP
window.addEventListener('resize', resize);
const backToTop = document.querySelector('.back-to-top');
const header = document.querySelector('.header-wrapper');

let width;
let height;
function resize() {
    width = document.body.clientWidth;
    height = document.body.scrollHeight;
    if (width <= 768 && (window.top.length >= 300 || window.scrollY >= 300)) {
        backToTop.style.display = 'flex';
    }
    if (width > 768 || (window.top.length < 300 || window.scrollY < 300)) {
        backToTop.style.display = 'none';
    }
    backToTop.addEventListener('click', function() {
        backToTop.style.display = 'none';
    });
    window.addEventListener('scroll', function() {
        if ((window.scrollY < 300) || (width > 768)) {
            backToTop.style.display = 'none';
        }
        if ((window.scrollY >= 300) && (width <= 768)) {
            backToTop.style.display = 'flex';
        }
    });
}
resize();

// TABS TABS TABS TABS
const tabs = document.querySelectorAll('.tab');
const tabAll = document.querySelector('.tab-all');
const tabForWork = document.querySelector('.tab-for-work');
const tabForHeakth = document.querySelector('.tab-for-health');
const tabForHarmony = document.querySelector('.tab-for-harmony');

const paragraphForWork = document.querySelectorAll('.for-work');
const paragraphForHealth = document.querySelectorAll('.for-health');
const paragraphForHarmony = document.querySelectorAll('for-harmony');

function pushedBtn(pushed) {
    tabs.forEach(tabButton => tabButton.classList.remove('non-interactive'));

    let cardClass = "card-text";
    if (pushed.target.classList.contains('tab-for-work')){
        console.log('This is tab-for-work !!!!!');
        cardClass = "for-work"
    }
    if (pushed.target.classList.contains('tab-for-health')){
        console.log('This is tab-for-health !!!!!');
        cardClass = "for-health"
    }
    if (pushed.target.classList.contains('tab-for-harmony')){
        console.log('This is tab-for-harmony !!!!!');
        cardClass = "for-harmony"
    }
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const paragraphElement = card.querySelector('p.'+cardClass);
        if (paragraphElement){
            card.style.display = "flex"
        } else {
            card.style.display = "none"
        }
    })

    pushed.target.classList.add('non-interactive');
}
tabs.forEach(tabBtn => {
    tabBtn.addEventListener('click', pushedBtn);
})


