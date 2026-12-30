const home = document.querySelector('.home');
const topics = [...document.querySelectorAll('.topic')];
const siteTitle = document.title;

// Kotak penjelasan yang muncul saat nomor di gambar ditekan
const hideCaps = () => document.querySelectorAll('.cap').forEach((c) => { c.hidden = true; });
document.addEventListener('click', (e) => { if (!e.target.closest('.pin, .cap')) hideCaps(); });

// Satu panduan = satu halaman, dibuka lewat alamat seperti #keranjang
function show(first) {
  const id = decodeURIComponent(location.hash.slice(1));
  const topic = topics.find((t) => t.id === id);
  topics.forEach((t) => t.classList.toggle('open', t === topic));
  hideCaps();
  home.hidden = Boolean(topic);
  if (topic) {
    const heading = topic.querySelector('h2');
    document.title = `${heading.textContent} | ${siteTitle}`;
    scrollTo({ top: 0, behavior: 'instant' });
    if (!first) heading.focus({ preventScroll: true });
  } else {
    document.title = siteTitle;
    const target = id && id !== 'beranda' && document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else if (!first) scrollTo({ top: 0, behavior: 'instant' });
  }
}
addEventListener('hashchange', () => show(false));
show(true);

// Nomor di gambar dan penjelasannya saling menyala
topics.forEach((topic) => {
  const items = topic.querySelectorAll('[data-n]');
  const cap = topic.querySelector('.cap');
  const light = (n) => items.forEach((el) => el.classList.toggle('on', el.dataset.n === n));
  new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) cap.hidden = true; }).observe(topic.querySelector('.shot'));
  items.forEach((el) => {
    el.addEventListener('mouseenter', () => light(el.dataset.n));
    el.addEventListener('mouseleave', () => cap.hidden && light(null));
    if (!el.matches('.pin')) return;
    el.addEventListener('click', () => {
      light(el.dataset.n);
      cap.innerHTML = topic.querySelector(`li[data-n="${el.dataset.n}"]`).innerHTML;
      cap.hidden = false;
    });
  });
});

// Pencarian
const input = document.getElementById('cari');
const results = document.getElementById('hasil');
const index = [
  ...topics.map((t) => ({ href: `#${t.id}`, title: t.querySelector('h2').textContent, text: t.textContent.toLowerCase() })),
  ...[...document.querySelectorAll('details')].map((d) => ({ faq: d, href: '#tanya-jawab', title: d.querySelector('summary').textContent, text: d.textContent.toLowerCase() })),
];
input.addEventListener('input', () => {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  results.replaceChildren();
  results.hidden = !words.length;
  if (!words.length) return;
  const inTitle = (item) => words.every((w) => item.title.toLowerCase().includes(w));
  const found = index.filter((item) => words.every((w) => item.text.includes(w))).sort((a, b) => inTitle(b) - inTitle(a));
  found.forEach((item) => {
    const a = document.createElement('a');
    a.href = item.href;
    a.textContent = item.title;
    a.addEventListener('click', () => {
      if (item.faq) item.faq.open = true;
      input.value = '';
      results.hidden = true;
      if (location.hash === item.href) show(false);
    });
    results.append(a);
  });
  if (!found.length) {
    const p = document.createElement('p');
    p.textContent = 'Tidak ditemukan. Coba kata lain, misalnya "pesanan".';
    results.append(p);
  }
});
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') results.querySelector('a')?.click();
  if (e.key === 'Escape') results.hidden = true;
});
