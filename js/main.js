document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.fade-in, .fade-rightin, .fade-leftin, .fade-downin, .wipe-leftin, .wipe-in, .wipe-leftin-low, .blur, .pop-in, .kururi');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0,
    rootMargin: '0px 0px -10% 0px'
  });

  targets.forEach(el => observer.observe(el));

const slides_cnt1 = document.querySelector('.slides_cnt1');
const total = slides_cnt1.children.length;
let index = 0;
let timer;

function goTo(i) {
  index = (i + total) % total;
  slides_cnt1.style.transform = `translateX(-${index * 100}%)`;
}

function startAuto() {
  stopAuto();
  timer = setInterval(() => goTo(index + 1), 3500);
}

function stopAuto() {
  clearInterval(timer);
}

document.querySelector('.next_cnt1').addEventListener('click', () => {
  goTo(index + 1);
  startAuto();
});

document.querySelector('.prev_cnt1').addEventListener('click', () => {
  goTo(index - 1);
  startAuto();
});

startAuto();
});
