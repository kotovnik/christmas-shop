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