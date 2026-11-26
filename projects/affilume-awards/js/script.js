document.addEventListener('DOMContentLoaded', function () {
  // Nomination accordions
  const nominations = document.querySelectorAll('.afl-nomination');

  nominations.forEach(function (nomination) {
    const arrow = nomination.querySelector('.afl-arrow');
    const candidates = nomination.querySelector('.afl-candidates');

    arrow.addEventListener('click', function () {
      arrow.classList.toggle('afl-active');

      if (candidates.style.display === 'flex') {
        candidates.style.display = 'none';
      } else {
        candidates.style.display = 'flex';
      }
    });
  });

  // Sponsor reward accordion
  const sponsorBlocks = document.querySelectorAll('.afl-trophy-from-sponsors');

  sponsorBlocks.forEach(function (block) {
    const arrow = block.querySelector('.afl-arrow');
    const trophies = block.querySelector('.afl-trophies');

    arrow.addEventListener('click', function () {
      arrow.classList.toggle('afl-active');

      if (trophies.style.display === 'flex') {
        trophies.style.display = 'none';
      } else {
        trophies.style.display = 'flex';
      }
    });
  });



 const popupTriggers = document.querySelectorAll("[data-popup]");

popupTriggers.forEach((trigger) => {
  const popupId = trigger.dataset.popup;
  const overlay = document.querySelector(`.afl-popup-overlay[data-popup-target="${popupId}"]`);
  const popup = overlay.querySelector(".afl-trophy-1, .afl-regulations-popup, .afl-sponsor-popup-desc"); // Include sponsor details popups
  const closeBtn = overlay.querySelector(".afl-close-popup");

  trigger.addEventListener("click", function (e) {
    e.preventDefault();
    overlay.classList.add("afl-active");
    document.body.classList.add("afl-popup-open");

    // Keep the selected reward visible while its details are open
    if (trigger.classList.contains("afl-trophy")) {
      trigger.style.opacity = "1";
    }
  });

  closeBtn.addEventListener("click", function () {
    overlay.classList.remove("afl-active");
    document.body.classList.remove("afl-popup-open");

    const parentTrophy = document.querySelector(`.afl-trophy[data-popup="${popupId}"]`);
    if (parentTrophy) parentTrophy.style.removeProperty("opacity");
  });

  overlay.addEventListener("click", function (e) {
    if (!popup.contains(e.target)) {
      overlay.classList.remove("afl-active");
      document.body.classList.remove("afl-popup-open");

      const parentTrophy = document.querySelector(`.afl-trophy[data-popup="${popupId}"]`);
      if (parentTrophy) parentTrophy.style.removeProperty("opacity");
    }
  });
});






const btn = document.getElementById('afl-menuToggle');
const menu = document.getElementById('afl-mobileMenu');
const langDropdown = document.getElementById('afl-langDropdown');
const currentLang = document.getElementById('afl-currentLang');

// Toggle the menu button
btn.addEventListener('click', (e) => {
  // Toggle the mobile navigation unless a language option was selected
  if (!e.target.closest('.afl-lang-dropdown')) {
    btn.classList.toggle('afl-open');
    menu.classList.toggle('afl-open');
  }
});

// Select a language label
langDropdown?.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    const selectedLang = e.target.getAttribute('data-lang');
    currentLang.textContent = selectedLang.toUpperCase();
    langDropdown.classList.add('afl-hidden');

    // Add a localized route here if page translations are introduced
    // window.location.href = `/${selectedLang}/`;
  }
});

// Open the language options
currentLang?.addEventListener('click', () => {
  langDropdown.classList.toggle('afl-hidden');
});

// Close language options after an outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.afl-lang-menu')) {
    langDropdown?.classList.add('afl-hidden');
  }
});







});
