"use strict";

const menuToggle = document.querySelector(".menu-btn");
const menuCloseBtn = document.querySelector(".menu__close");
const menu = document.querySelector(".menu");
const menuLinks = document.querySelectorAll(".menu__el a");

if (menuToggle) {
    menuToggle.addEventListener("click", menuOpen);

    if (menuCloseBtn) {
        menuCloseBtn.addEventListener("click", closeMenu);
    }
    for (let menuLink of menuLinks) {
        menuLink.addEventListener("click", closeMenu);
    }
}

function menuOpen() {
    menu.classList.toggle("menu--open");
}

function closeMenu() {
    menu.classList.remove("menu--open");
}


//timer
const targetDate = new Date('2026-09-01T00:00:00').getTime();
//.getTime() - millisecondes depuis le 01.01 1970

function updateTimer() {
    const now = new Date().getTime(); //now - l'heure actuelle
  
    let diff = targetDate - now;  //diff -  la différence entre la date cible et l'heure actuelle
   
    if (diff <= 0) return; //le temps est écoulé - la fonction arrête

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;
    const week = day * 7;
    const month = day * 30.44;
    const year = day * 365.25;

    // combien millisecondes sont contenues dans chaque unité de temps.
    // le mois (30.44 jours) et l'année (365.25 jours) sont des moyennes

    const y = Math.floor(diff / year);
    diff -= y * year;
    const mo = Math.floor(diff / month);
    diff -= mo * month;
    const w = Math.floor(diff / week);
    diff -= w * week;
    const d = Math.floor(diff / day);
    diff -= d * day;
    const h = Math.floor(diff / hour);
    diff -= h * hour;
    const m = Math.floor(diff / minute);
    diff -= m * minute;
    const s = Math.floor(diff / second);

    //la différence entre 27.05 et  1er septembre


    document.getElementById('months').innerText = mo;
    document.getElementById('weeks').innerText = w;
    document.getElementById('days').innerText = d;
    document.getElementById('hours').innerText = h;
    document.getElementById('minutes').innerText = m;
    document.getElementById('seconds').innerText = s;


}

if (document.getElementById('days')) {
    updateTimer();
    
setInterval(updateTimer, 1000); // Mise à jour chaque seconde pour voir le mouvement
}




//button accepter/refuse sur la page protocole / decision panel
const btnAccept = document.getElementById("btn-accept");
const btnRefuse = document.getElementById("btn-refuse");

//modal window
const modalAccept = document.getElementById("modal-accept");
const modalRefuse = document.getElementById("modal-refuse");

//button "fermer" 
const closeAccept = document.getElementById("close-accept");
const closeRefuse = document.getElementById("close-refuse");

//showModal() pour afficher modal window au clic
btnAccept.addEventListener("click", () => {
    modalAccept.showModal();
  });

  btnRefuse.addEventListener("click", () => {
    modalRefuse.showModal();
  });

//.close() pour fermer window
closeAccept.addEventListener("click", () => {
    modalAccept.close();
  });

  closeRefuse.addEventListener("click", () => {
    modalRefuse.close();
  });
