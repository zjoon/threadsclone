import './input.css'

// Your frontend code (React, vanilla JS, etc.) goes here
const nav1 = document.getElementById('bottom-nav');
const scroller1 = document.querySelector('.pill-scrollbar');

let lastY1 = scroller1.scrollTop;

scroller1.addEventListener('scroll', () => {
  const y = scroller1.scrollTop;

  if (y > lastY1 && y > 20) {
    nav1.classList.add('opacity-25');      // neeche scroll: transparent
  } else if (y < lastY1) {
    nav1.classList.remove('opacity-25');   // upar scroll: normal
  }

  lastY1 = y;
}, { passive: true });


const nav = document.getElementById('bottom-nav');
const header = document.querySelector('.faf');
const scroller = document.querySelector('.pill-scrollbar');

let lastY = scroller.scrollTop;

scroller.addEventListener('scroll', () => {
  const y = scroller.scrollTop;
  const isMobile = window.innerWidth < 1024; // desktop par header fixed rahe

  if (y > lastY && y > 20) {
    // neeche scroll
    nav.classList.add('opacity-25');
    if (isMobile) header.classList.add('-translate-y-full', 'opacity-60');
  } else if (y < lastY) {
    // upar scroll
    nav.classList.remove('opacity-25');
    header.classList.remove('-translate-y-full', 'opacity-60');
  }

  lastY = y;
}, { passive: true });