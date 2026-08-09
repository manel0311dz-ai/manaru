/* ==========================================================================
   Manaru — Onboarding logic
   ========================================================================== */
const userAnswers = JSON.parse(localStorage.getItem("manaruAnswers"));

console.log(userAnswers);
(function () {
  'use strict';

  const answers = {};
  const RING_CIRCUMFERENCE = 100; // matches stroke-dasharray on the SVG ring

  /* -----------------------------------------------------------
     Dropdown component
  ----------------------------------------------------------- */
  class Dropdown {
    constructor(el) {
      this.el = el;
      this.key = el.dataset.dropdown;
      this.trigger = el.querySelector('.dropdown__trigger');
      this.valueEl = el.querySelector('.dropdown__value');
      this.menu = el.querySelector('.dropdown__menu');
      this.options = Array.from(el.querySelectorAll('.dropdown__option'));
      this.placeholder = this.valueEl.textContent;

      this.bind();
    }

    bind() {
      this.trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggle();
      });

      this.options.forEach((opt) => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          this.select(opt);
        });
      });
    }

    toggle() {
      const willOpen = !this.el.classList.contains('is-open');
      Dropdown.closeAll();
      if (willOpen) this.open();
    }

    open() {
      this.el.classList.add('is-open');
    }

    close() {
      this.el.classList.remove('is-open');
    }

    select(opt) {
      const value = opt.dataset.value;

      this.options.forEach((o) => o.classList.remove('is-selected'));
      opt.classList.add('is-selected');

      this.valueEl.textContent = value;
      this.el.classList.add('is-filled');
      this.close();

      answers[this.key] = value;
      onAnswered(this.key);
    }

    static closeAll() {
      document.querySelectorAll('.dropdown.is-open').forEach((d) => {
        d.classList.remove('is-open');
      });
    }
  }

  /* -----------------------------------------------------------
     Init dropdowns
  ----------------------------------------------------------- */
  const dropdownEls = Array.from(document.querySelectorAll('.dropdown'));
  dropdownEls.forEach((el) => new Dropdown(el));

  // Click outside closes any open dropdown
  document.addEventListener('click', () => Dropdown.closeAll());

  // Escape key closes any open dropdown
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') Dropdown.closeAll();
  });

  /* -----------------------------------------------------------
     Tracker cards + progress
  ----------------------------------------------------------- */
  const trackCards = Array.from(document.querySelectorAll('.track-card'));
  const totalQuestions = trackCards.length;
  const overallFill = document.getElementById('overallFill');
  const overallLabel = document.getElementById('overallLabel');
  const continueBtn = document.getElementById('continueBtn');
  const form = document.getElementById('onboardForm');

  function setRingProgress(card, percent) {
    const ring = card.querySelector('.track-card__ring-fg');
    if (!ring) return;
    const offset = RING_CIRCUMFERENCE - (RING_CIRCUMFERENCE * percent) / 100;
    ring.style.strokeDashoffset = offset;
  }

  function onAnswered(key) {
    const card = trackCards.find((c) => c.dataset.track === key);
    if (card && !card.classList.contains('is-active')) {
      card.classList.add('is-active');
      setRingProgress(card, 100);

      // little celebratory pop on this card
      card.classList.add('is-celebrating');
      card.addEventListener(
        'animationend',
        () => card.classList.remove('is-celebrating'),
        { once: true }
      );
    }
    updateOverallProgress();
  }

  function updateOverallProgress() {
    const completed = Object.keys(answers).length;
    const percent = Math.round((completed / totalQuestions) * 100);

    overallFill.style.width = percent + '%';
    overallLabel.textContent = `${completed} of ${totalQuestions} completed`;

    const allDone = completed === totalQuestions;
    continueBtn.disabled = !allDone;
    continueBtn.classList.toggle('is-ready', allDone);

    if (allDone) celebrateAll();
  }

  function celebrateAll() {
    trackCards.forEach((card, i) => {
      setTimeout(() => {
        card.classList.add('is-celebrating');
        card.addEventListener(
          'animationend',
          () => card.classList.remove('is-celebrating'),
          { once: true }
        );
      }, i * 60);
    });
  }

  /* -----------------------------------------------------------
     Form submit
  ----------------------------------------------------------- */
form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (continueBtn.disabled) return;

    localStorage.setItem("manaruAnswers", JSON.stringify(answers));

    continueBtn.querySelector("span").textContent = "Building your path…";
    continueBtn.disabled = true;

    setTimeout(() => {

        if (answers.level === "I have never learned Python") {
            window.location.href = "plan.html"; // أو lesson1.html
        } else {
            window.location.href = "test.html";
        }

    }, 800);

});
})();
