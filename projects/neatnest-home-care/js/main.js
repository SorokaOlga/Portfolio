document.addEventListener("DOMContentLoaded", function () {
 const toggle = document.querySelector(".nn-menu-toggle");
const menu = document.querySelector(".nn-top-menu");
const body = document.body; 

toggle.addEventListener("click", function () {
  menu.classList.toggle("nn-active");
  toggle.classList.toggle("nn-active"); 

  if (menu.classList.contains("nn-active")) {
    body.classList.add("nn-menu-open");
  } else {
    body.classList.remove("nn-menu-open");
  }
});

  

const buttons = document.querySelectorAll("[data-popup]");
const overlay = document.querySelector(".nn-popup-overlay");

buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    const popupSelector = button.getAttribute("data-popup");
    const popup = document.querySelector(popupSelector);

    if (popup) {
      closeAllPopups(); 
      popup.classList.add("nn-active");
      overlay.classList.add("nn-active");
    }
  });
});

function closeAllPopups() {
  document.querySelectorAll(".nn-popup-login, .nn-popup-send-form").forEach(popup => {
    popup.classList.remove("nn-active");
  });
  overlay.classList.remove("nn-active");
}

overlay.addEventListener("click", closeAllPopups);

document.querySelectorAll(".nn-popup-close, .nn-but-send").forEach(btn => {
  btn.addEventListener("click", closeAllPopups);
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeAllPopups();
});




document.querySelectorAll('.nn-menu-item.nn-has-submenu > a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const parent = this.parentElement;

    
    document.querySelectorAll('.nn-menu-item.nn-has-submenu').forEach(item => {
      if (item !== parent) item.classList.remove('nn-open');
    });

    parent.classList.toggle('nn-open');
  });
});


   document.getElementById('nn-top').addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });




});
