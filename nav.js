const btnMenu = document.getElementById("btn-menu");
const liensNav = document.getElementById("liens-nav");

btnMenu.addEventListener("click", function () {
    liensNav.classList.toggle("ouvert");
});