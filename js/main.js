// EYE STAR OPTICALS – small interactions (no frameworks)
document.documentElement.classList.add('js');

// Mobile menu
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Header shadow on scroll
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Collection filter tabs
const tabs = document.querySelectorAll('.tab');
const items = document.querySelectorAll('.item');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('is-active'));
  tab.classList.add('is-active');
  const f = tab.dataset.filter;
  items.forEach(it => {
    const show = f === 'all' || it.dataset.cat.split(' ').includes(f);
    it.classList.toggle('is-hidden', !show);
    if (show) it.classList.add('is-visible');
  });
}));

// Active nav link while scrolling
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();


// Face shape: style box (white-background glasses photos)
(function shapeStyleBox() {
  const IMG = {
    rect:   ["Rectangle", "1608906709312-fe17f7c1a5a6"],
    round:  ["Round wire", "1602703522866-fb486308da5d"],
    oval:   ["Oval tortoise", "1603578119639-798b8413d8d7"],
    gold:   ["Gold round", "1646084081219-1090f72a531c"],
    geo:    ["Geometric gold", "1646083774155-2a40b675641d"],
    brow:   ["Browline", "1483412468200-72182dbbc544"],
    wayf:   ["Wayfarer", "1659506425360-f04a041e90df"],
    wrap:   ["Wraparound sport", "1708799366365-a24608103bed"],
    dark:   ["Dark round", "1584036553516-bf83210aa16c"],
  };
  const SHAPES = {
    oval:    { name: "Oval face",    eye: ["rect","round","oval","geo"],  sun: ["wayf","dark","wrap"] },
    round:   { name: "Round face",   eye: ["rect","brow","round","gold"], sun: ["wayf","wrap","dark"] },
    square:  { name: "Square face",  eye: ["round","oval","gold"],        sun: ["wrap","dark"] },
    heart:   { name: "Heart face",   eye: ["gold","oval","round"],        sun: ["dark","wayf"] },
    diamond: { name: "Diamond face", eye: ["oval","geo","round","brow"],  sun: ["wayf","wrap","dark"] },
  };
  const box = document.getElementById("sbox");
  if (!box) return;
  let current = "oval", type = "eye";
  const render = () => {
    const d = SHAPES[current];
    const keys = d[type];
    document.getElementById("sboxKicker").textContent = "Suits your face shape";
    document.getElementById("sboxTitle").textContent =
      `Best ${type === "eye" ? "eyeglasses" : "sunglasses"} for ${d.name.toLowerCase()}`;
    document.querySelectorAll(".sbox__tab").forEach(t => {
      const on = t.dataset.type === type;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on);
    });
    document.getElementById("sboxGrid").innerHTML = keys.map(k => {
      const [label, id] = IMG[k];
      return `<figure class="sbox__item">
        <div class="sbox__img"><img src="https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&h=520&q=85" alt="${label} ${type === "eye" ? "eyeglasses" : "sunglasses"}" loading="lazy" /></div>
        <figcaption>${label}</figcaption>
      </figure>`;
    }).join("");
  };
  const open = key => {
    current = key; type = "eye"; render();
    box.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("sboxClose").focus();
  };
  const close = () => { box.hidden = true; document.body.style.overflow = ""; };
  document.querySelectorAll(".shape-card").forEach(c => c.addEventListener("click", () => open(c.dataset.shape)));
  document.querySelectorAll(".sbox__tab").forEach(t => t.addEventListener("click", () => { type = t.dataset.type; render(); }));
  document.getElementById("sboxClose").addEventListener("click", close);
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !box.hidden) close(); });
})();
