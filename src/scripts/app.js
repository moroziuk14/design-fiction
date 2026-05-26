"use strict";

const menuToggle = document.querySelector(".menu-btn");
const menuCloseBtn = document.querySelector(".menu__close");
const menu = document.querySelector(".menu");
const menuLinks = document.querySelectorAll(".menu__el a");

if(menuToggle){
    menuToggle.addEventListener("click", menuOpen);

if (menuCloseBtn) {
    menuCloseBtn.addEventListener("click", closeMenu);
 }
    for(let menuLink of menuLinks){
        menuLink.addEventListener("click", closeMenu);
    }
}

function menuOpen(){
    menu.classList.toggle("menu--open");
}

function closeMenu(){
    menu.classList.remove("menu--open");
}

