/* ==========================================================
   EYE STAR OPTICALS – Collection catalogue
   ----------------------------------------------------------
   HOW TO EDIT:
   - Each collection has a list of brands, and each brand a list of items.
   - item: { name, gender, img, note }
       gender: "men", "women" or "unisex" (kids: "boys", "girls" or "unisex")
       img:    an image URL, or a local file such as "images/rayban-1.jpg"
   - To add your own shop photos, put them in an "images" folder and use that path.
   ========================================================== */

const U = (id, w = 800, h = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;

const CATALOG = {
  eyeglasses: {
    title: "Eyeglasses",
    lead: "Fashion frames for men and women from Ray-Ban, Vogue Eyewear, Carrera, Police and BOSS — in every shape and colour.",
    hero: "1525786210598-d527194d3e9a",
    card: "1581915649317-41fc6eb9597d",
    filters: ["all", "men", "women"],
    brands: [
      { name: "Ray-Ban", about: "Iconic shapes, built to last.", items: [
        { name: "Clubmaster Optics", gender: "unisex", img: "1574258495973-f010dfbb5371", note: "Browline · Acetate & metal" },
        { name: "Classic Tortoise", gender: "unisex", img: "1603578119639-798b8413d8d7", note: "Full-rim · Acetate" },
        { name: "Square Optics", gender: "men", img: "1568602471122-7832951cc4c5", note: "Full-rim · Acetate" },
        { name: "Soft Square", gender: "women", img: "1581915649317-41fc6eb9597d", note: "Full-rim · Acetate" },
      ]},
      { name: "Vogue Eyewear", about: "Fashion-forward frames.", items: [
        { name: "Gold Slim", gender: "women", img: "1582142407894-ec85a1260a46", note: "Thin rim · Metal" },
        { name: "Modern Trio", gender: "unisex", img: "1758552322632-ba288778c770", note: "Full-rim · Mixed" },
        { name: "Round Classic", gender: "women", img: "1485875437342-9b39470b3d95", note: "Full-rim · Acetate" },
        { name: "Bold Rectangle", gender: "women", img: "1587590834224-3247f65be147", note: "Full-rim · Acetate" },
      ]},
      { name: "Carrera", about: "Bold Italian design.", items: [
        { name: "Round Metal", gender: "unisex", img: "1614715838608-dd527c46231d", note: "Full-rim · Metal" },
        { name: "Bold Rectangle", gender: "men", img: "1556306510-31ca015374b0", note: "Full-rim · Acetate" },
        { name: "Executive Black", gender: "men", img: "1629172015687-c446c28cb858", note: "Full-rim · Acetate" },
        { name: "Classic Black", gender: "women", img: "1525786210598-d527194d3e9a", note: "Full-rim · Acetate" },
      ]},
      { name: "Police", about: "Sharp, modern and confident.", items: [
        { name: "Matte Black", gender: "unisex", img: "1483412468200-72182dbbc544", note: "Full-rim" },
        { name: "Urban Square", gender: "men", img: "1616442690473-2ec0c452715c", note: "Full-rim · Acetate" },
        { name: "Smart Casual", gender: "men", img: "1554129353-33bf3b19fc44", note: "Full-rim · Acetate" },
        { name: "Slim Round", gender: "unisex", img: "1646084081219-1090f72a531c", note: "Thin rim · Metal" },
      ]},
      { name: "BOSS", about: "Refined style for work and beyond.", items: [
        { name: "Executive Rectangle", gender: "men", img: "1608906709312-fe17f7c1a5a6", note: "Full-rim" },
        { name: "Heritage Black", gender: "unisex", img: "1591076482161-42ce6da69f67", note: "Full-rim · Acetate" },
        { name: "Professional", gender: "men", img: "1576110598658-096ae24cdb97", note: "Full-rim" },
        { name: "Elegant Round", gender: "women", img: "1662848586769-314289d4c8b7", note: "Full-rim" },
      ]},
    ],
  },

  "power-glasses": {
    title: "Power Glasses",
    lead: "Prescription spectacles made to your exact power after a free computerised eye test, with lenses from Essilor, HOYA, Kodak and Nova.",
    hero: "1501290836517-b22a21c522a4",
    card: "1568602471122-7832951cc4c5",
    filters: ["all", "men", "women"],
    intro: [
      ["Single Vision", "For distance or reading"],
      ["Bifocal", "Two powers in one lens"],
      ["Progressive", "Smooth near-to-far vision"],
      ["Blue-Cut", "Screen & mobile protection"],
      ["Photochromic", "Darkens in sunlight"],
    ],
    brands: [
      { name: "Essilor · Crizal", about: "Clear, anti-reflective lenses with UV protection.", items: [
        { name: "Crizal Anti-Glare", gender: "unisex", img: "1608906709312-fe17f7c1a5a6", note: "Single vision / Progressive" },
        { name: "Crizal Blue-Cut", gender: "unisex", img: "1589176449149-71f7ea77ec25", note: "Screen protection" },
        { name: "Varilux Progressive", gender: "men", img: "1576110598658-096ae24cdb97", note: "Near-to-far vision" },
        { name: "Crizal Sapphire UV", gender: "women", img: "1551393423-78633b86b375", note: "Ultra-clear" },
      ]},
      { name: "HOYA", about: "Precision Japanese lens technology.", items: [
        { name: "Single Vision", gender: "unisex", img: "1602703522866-fb486308da5d", note: "Thin & light" },
        { name: "Progressive", gender: "unisex", img: "1591076482161-42ce6da69f67", note: "Smooth transition" },
        { name: "Blue Control", gender: "men", img: "1610555423081-85ec0b8eabac", note: "Blue-light filter" },
        { name: "Sensity", gender: "women", img: "1662848586769-314289d4c8b7", note: "Photochromic" },
      ]},
      { name: "Kodak Lens", about: "Sharp vision, trusted quality.", items: [
        { name: "Clean'N'CleAR", gender: "unisex", img: "1494005826588-25b58776edbc", note: "Anti-reflective" },
        { name: "Progressive", gender: "unisex", img: "1646083774155-2a40b675641d", note: "Bifocal / Progressive" },
        { name: "BlueProtect", gender: "men", img: "1503443207922-dff7d543fd0e", note: "Blue-cut lenses" },
        { name: "Transitions", gender: "women", img: "1723181906942-bb77d9d51d10", note: "Photochromic" },
      ]},
      { name: "Nova", about: "Quality lenses for every budget.", items: [
        { name: "Anti-Glare", gender: "unisex", img: "1614715838608-dd527c46231d", note: "Single vision" },
        { name: "Blue-Cut", gender: "unisex", img: "1556306510-31ca015374b0", note: "Screen protection" },
        { name: "Bifocal", gender: "men", img: "1629172015687-c446c28cb858", note: "Two powers in one" },
        { name: "Photochromic", gender: "women", img: "1525786210598-d527194d3e9a", note: "Darkens in sun" },
      ]},
    ],
  },

  kids: {
    title: "Kids Glasses",
    lead: "Durable, flexible and fun frames for boys and girls — comfortable enough for school and play.",
    hero: "1716862182572-10603d9089a6",
    card: "1593194777536-e155e6d100b2",
    filters: ["all", "boys", "girls"],
    brands: [
      { name: "Flexible Frames", about: "Bendable TR90 frames that survive playtime.", items: [
        { name: "Pink Round", gender: "girls", img: "1593194777536-e155e6d100b2", note: "Bendable TR90" },
        { name: "Smart Square", gender: "boys", img: "1685950925275-281298061f98", note: "Bendable TR90" },
        { name: "Colour Pack", gender: "unisex", img: "1716862182572-10603d9089a6", note: "Many colours" },
        { name: "Pink Cat-Eye", gender: "girls", img: "1742321694002-77d33db25f68", note: "Soft nose pads" },
      ]},
      { name: "Classic Kids Frames", about: "Timeless shapes sized for little faces.", items: [
        { name: "Red Frame", gender: "girls", img: "1594918794521-a0c01cdff8c0", note: "Lightweight" },
        { name: "Little Classic", gender: "boys", img: "1633028563717-66c812681b8e", note: "Lightweight" },
        { name: "Black Flex", gender: "girls", img: "1601782744132-f08f10b3343e", note: "Flexible hinges" },
        { name: "Toddler Soft", gender: "boys", img: "1576451674177-6ab18eba087c", note: "Soft silicone" },
      ]},
      { name: "Sport & Everyday", about: "Sporty kids sunglasses and everyday frames.", items: [
        { name: "Red Sport", gender: "boys", img: "1611129091424-3db06262e7cb", note: "UV400" },
        { name: "Smart Round", gender: "girls", img: "1583469009555-3b351b9ccd57", note: "Lightweight frame" },
      ]},
    ],
  },

  sunglasses: {
    title: "Sunglasses",
    lead: "UV-protected sunglasses from Ray-Ban, Oakley, Vogue Eyewear, Carrera, Police and BOSS — aviators, wayfarers, sports wraps and more.",
    hero: "1605813808456-26c16c0dfb77",
    card: "1611824204322-24963b44d68b",
    filters: ["all", "men", "women"],
    brands: [
      { name: "Ray-Ban", about: "The original aviator and wayfarer.", items: [
        { name: "Wayfarer Classic", gender: "unisex", img: "1572635196237-14b3f281503f", note: "Polarised option" },
        { name: "Aviator Classic", gender: "men", img: "1599705709640-9f9eb5964485", note: "Metal · G-15 lens" },
        { name: "Clubmaster", gender: "men", img: "1584036553516-bf83210aa16c", note: "Browline" },
        { name: "Aviator Gold", gender: "women", img: "1611824204322-24963b44d68b", note: "Gradient lens" },
      ]},
      { name: "Oakley", about: "Performance eyewear for sport.", items: [
        { name: "Sport Wrap", gender: "men", img: "1708799366365-a24608103bed", note: "Lightweight" },
        { name: "Performance Shield", gender: "men", img: "1659506425360-f04a041e90df", note: "Wide view" },
        { name: "Active Wrap", gender: "unisex", img: "1610136649349-0f646f318053", note: "Impact resistant" },
        { name: "Street Black", gender: "men", img: "1614252369475-531eba835eb1", note: "Polarised" },
      ]},
      { name: "Vogue Eyewear", about: "Statement shades for women.", items: [
        { name: "Cat-Eye White", gender: "women", img: "1508296695146-257a814070b4", note: "Gradient lens" },
        { name: "Butterfly", gender: "women", img: "1577803645773-f96470509666", note: "Brown lens" },
        { name: "Colour Pop", gender: "women", img: "1556015048-4d3aa10df74c", note: "Tinted lens" },
        { name: "Classic Black", gender: "women", img: "1605813808456-26c16c0dfb77", note: "UV400" },
      ]},
      { name: "Carrera", about: "Bold, sporty and stylish.", items: [
        { name: "Navigator", gender: "men", img: "1562548726-43b650c82f8e", note: "Metal" },
        { name: "Gradient Aviator", gender: "unisex", img: "1759227922040-0ca4d3cbe42e", note: "Brown gradient" },
        { name: "Silver Aviator", gender: "unisex", img: "1590564310418-66304f55a2c2", note: "Mirror lens" },
        { name: "Bold Square", gender: "men", img: "1616424831766-d616a58f1459", note: "UV400" },
      ]},
      { name: "Police", about: "Edgy shades with attitude.", items: [
        { name: "Square Black", gender: "unisex", img: "1619373158844-ed6f4b006a64", note: "UV400" },
        { name: "Rectangle", gender: "men", img: "1612902457652-33aff0a641fa", note: "Polarised" },
        { name: "Urban Black", gender: "men", img: "1624372462825-73d8bda469e1", note: "UV400" },
        { name: "Oversized", gender: "women", img: "1659885341413-87fc7f453a1b", note: "Gradient lens" },
      ]},
      { name: "BOSS", about: "Elegant, premium sunglasses.", items: [
        { name: "Tortoise Wayfarer", gender: "unisex", img: "1559070081-648fb00b2ed1", note: "Acetate" },
        { name: "Gold Aviator", gender: "unisex", img: "1589642380614-4a8c2147b857", note: "Metal" },
        { name: "Classic Pilot", gender: "men", img: "1568123754291-f3c3f8a8ad83", note: "Polarised" },
        { name: "Round Retro", gender: "women", img: "1618677366787-9727aacca7ea", note: "Tinted lens" },
      ]},
    ],
  },
};

const LABELS = { all: "All", men: "Men", women: "Women", boys: "Boys", girls: "Girls", unisex: "Unisex" };

(function renderCollection() {
  const sections = document.getElementById("brandSections");
  if (!sections) return; // not the collection page

  const key = new URLSearchParams(location.search).get("c");
  const c = CATALOG[key] ? key : "eyeglasses";
  const data = CATALOG[c];

  document.title = `${data.title} | Eye Star Opticals – Thengana`;
  document.getElementById("cTitle").textContent = data.title;
  document.getElementById("cCrumb").textContent = data.title;
  document.getElementById("cLead").textContent = data.lead;
  const hero = document.getElementById("cHeroImg");
  hero.src = data.hero.includes("/") ? data.hero : U(data.hero, 2400, 1000);
  hero.alt = data.title;
  document.querySelectorAll(`.nav a[data-cat="${c}"]`).forEach(a => a.classList.add("is-active"));

  // Highlights (lens types)
  if (data.intro) {
    document.getElementById("cIntro").hidden = false;
    document.getElementById("cIntroGrid").innerHTML = data.intro
      .map(([h, p]) => `<div class="c-intro__item"><h3>${h}</h3><p>${p}</p></div>`).join("");
  }

  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  // Brand jump links
  document.getElementById("brandJump").innerHTML = data.brands
    .map(b => `<a href="#${slug(b.name)}">${b.name}</a>`).join("");

  // Brand sections
  sections.innerHTML = data.brands.map(b => `
    <section class="brand-block" id="${slug(b.name)}">
      <div class="brand-block__head">
        <h2>${b.name}</h2>
        <p>${b.about}</p>
      </div>
      <div class="p-grid">
        ${b.items.map(it => `
          <article class="p-card" data-gender="${it.gender}">
            <div class="p-card__img">
              <img src="${it.img.includes("/") ? it.img : U(it.img)}" alt="${b.name} ${it.name}" loading="lazy" />
              <span class="p-card__tag">${LABELS[it.gender]}</span>
            </div>
            <span class="p-card__brand">${b.name}</span>
            <h3>${it.name}</h3>
            <p>${it.note}</p>
          </article>`).join("")}
      </div>
    </section>`).join("");

  // Gender filters
  const filters = document.getElementById("filters");
  filters.innerHTML = data.filters
    .map((f, i) => `<button class="filter${i === 0 ? " is-active" : ""}" data-f="${f}">${LABELS[f]}</button>`).join("");
  filters.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    filters.querySelectorAll(".filter").forEach(b => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.f;
    sections.querySelectorAll(".brand-block").forEach(block => {
      let shown = 0;
      block.querySelectorAll(".p-card").forEach(card => {
        const g = card.dataset.gender;
        const show = f === "all" || g === f || g === "unisex";
        card.classList.toggle("is-hidden", !show);
        if (show) shown++;
      });
      block.classList.toggle("is-empty", shown === 0);
    });
  });

  // Other collections
  document.getElementById("others").innerHTML = Object.entries(CATALOG)
    .filter(([k]) => k !== c)
    .map(([k, v]) => `
      <a href="collection.html?c=${k}" class="category">
        <img src="${v.card.includes("/") ? v.card : U(v.card, 900, 700)}" alt="${v.title}" loading="lazy" />
        <div class="category__label"><span>${v.title}</span><em>View collection →</em></div>
      </a>`).join("");
})();
