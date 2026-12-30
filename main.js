// Gambar di HP berganti mengikuti langkah yang sedang dibaca
document.querySelectorAll('.chapter').forEach((chapter) => {
  const steps = [...chapter.querySelectorAll('.step')];
  const screens = [...chapter.querySelectorAll('.screen')];
  const watch = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const now = steps.indexOf(entry.target);
    steps.forEach((step, i) => step.classList.toggle('on', i === now));
    screens.forEach((screen, i) => screen.classList.toggle('on', i === now));
  }), { rootMargin: '-50% 0px -50% 0px' });
  steps.forEach((step) => watch.observe(step));
});

// Tandai langkah yang sedang dibuka di bagian atas
const links = [...document.querySelectorAll('.top nav a')];
const sections = new IntersectionObserver((entries) => entries.forEach((entry) => {
  const link = links.find((a) => a.hash === `#${entry.target.id}`);
  if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
}), { rootMargin: '-40% 0px -60% 0px' });
links.forEach((a) => sections.observe(document.querySelector(a.hash)));
