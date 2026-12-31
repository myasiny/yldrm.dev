// The arrows move the slider by one picture. Without this file it still scrolls and swipes.
const slides = document.querySelector('.slides'), arrows = document.querySelector('.arrows');
if (slides && arrows) {
  arrows.hidden = false;
  arrows.addEventListener('click', (event) => {
    const step = Number(event.target.dataset.step);
    if (!step) return;
    slides.querySelectorAll('video').forEach(video => video.pause());
    slides.scrollBy({ left: step * slides.querySelector('li').offsetWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}
