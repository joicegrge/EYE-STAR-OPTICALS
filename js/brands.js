/* ==========================================================
   EYE STAR OPTICALS – Brand pages
   ----------------------------------------------------------
   Each brand shows 8 photos:
     - 4 "models": people wearing glasses or sunglasses
     - 4 "frames": the glasses on their own, no models
   Every brand uses its own set of models, so faces do not repeat across brands.
   HOW TO EDIT: replace an Unsplash photo id with a path such as "images/brands/ray-ban-1.jpg"
   to use your own photos. The photos here are stock images, not the brand's own campaign.
   ========================================================== */

const BU = (id, w = 900, h = 1200) =>
  id.includes("/") ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;

const BRANDS = {
  "ray-ban": {
    name: "Ray-Ban", type: "frame",
    tagline: "The original aviator and wayfarer.",
    about: "Ray-Ban has been setting the standard for eyewear since 1937. From the classic Aviator and Wayfarer to modern shapes, every pair combines iconic style with durable build.",
    hero: "1611824204322-24963b44d68b",
    models: [
      { id: "1568602471122-7832951cc4c5", caption: "Square optical frame · men" },
      { id: "1587590834224-3247f65be147", caption: "Black framed glasses · women" },
      { id: "1714356333088-45a9ba618365", caption: "Sunglasses outdoors · men" },
      { id: "1792366899857-6da608dd2824", caption: "Pink optical frame · women" },
    ],
    products: [
      { id: "1603578119639-798b8413d8d7", caption: "Tortoise full-rim frame" },
      { id: "1599705709640-9f9eb5964485", caption: "Black aviator sunglasses" },
      { id: "1572635196237-14b3f281503f", caption: "Wayfarer style sunglasses" },
      { id: "1566421966482-ad8076104d8e", caption: "Black wayfarer sunglasses" },
    ],
  },
  "vogue-eyewear": {
    name: "Vogue Eyewear", type: "frame",
    tagline: "Fashion-forward frames and statement shades.",
    about: "Vogue Eyewear brings bold, fashion-led designs for women and men: cat-eyes, oversized shades and modern acetate frames with a confident finish.",
    hero: "1605813808456-26c16c0dfb77",
    models: [
      { id: "1556015048-4d3aa10df74c", caption: "Green framed sunglasses · women" },
      { id: "1635631414456-6a9dc5051a3d", caption: "Statement shades · women" },
      { id: "1578432156830-0ca0d7913b7f", caption: "Green suit with sunglasses · women" },
      { id: "1485875437342-9b39470b3d95", caption: "Round optical frame · women" },
    ],
    products: [
      { id: "1582142407894-ec85a1260a46", caption: "Gold slim frame" },
      { id: "1608906709312-fe17f7c1a5a6", caption: "Black full-rim frame" },
      { id: "1612902457652-33aff0a641fa", caption: "Black rectangle sunglasses" },
      { id: "1618677366787-9727aacca7ea", caption: "Pink round sunglasses" },
    ],
  },
  "carrera": {
    name: "Carrera", type: "frame",
    tagline: "Racing since 1956.",
    about: "Carrera's heritage comes from motorsport. Its frames and sunglasses are sporty, sharp and built for an active day, with clean lines and reliable comfort.",
    hero: "1714356333088-45a9ba618365",
    models: [
      { id: "1770944661192-525922cba093", caption: "Sporty shades · men" },
      { id: "1775219821882-ed6ec3f10fed", caption: "Optical frame · men" },
      { id: "1750390200217-628bdc2d7651", caption: "Smart frame with blazer · women" },
      { id: "1739237965008-3a25c074e762", caption: "Optical frame · men" },
    ],
    products: [
      { id: "1562548726-43b650c82f8e", caption: "Grey sporty sunglasses" },
      { id: "1614715838608-dd527c46231d", caption: "Silver metal frame" },
      { id: "1494005826588-25b58776edbc", caption: "Round optical frame" },
      { id: "1556306510-31ca015374b0", caption: "Black-framed glasses" },
    ],
  },
  "police": {
    name: "Police", type: "frame",
    tagline: "Edgy, confident eyewear.",
    about: "Police eyewear is sharp and attitude-driven: bold shapes, strong colours and a modern urban look for people who like to stand out.",
    hero: "1624372462825-73d8bda469e1",
    models: [
      { id: "1568123754291-f3c3f8a8ad83", caption: "Polarised sunglasses · men" },
      { id: "1614252369475-531eba835eb1", caption: "Street-style shades · men" },
      { id: "1616424831766-d616a58f1459", caption: "Black sunglasses · men" },
      { id: "1740620781160-45129cc82da3", caption: "Optical frame · men" },
    ],
    products: [
      { id: "1589176449149-71f7ea77ec25", caption: "Black framed glasses" },
      { id: "1584036553516-bf83210aa16c", caption: "Black framed sunglasses" },
      { id: "1659506425360-f04a041e90df", caption: "Sport sunglasses" },
      { id: "1589642380614-4a8c2147b857", caption: "Silver aviator sunglasses" },
    ],
  },
  "boss": {
    name: "BOSS", type: "frame",
    tagline: "Refined style for work and beyond.",
    about: "BOSS eyewear is smart and premium, made for the professional who wants a polished look from the office to the evening.",
    hero: "1605813808178-d98ed02529bf",
    models: [
      { id: "1714356590155-f896e15d21c9", caption: "Suit with sunglasses · men" },
      { id: "1783697459692-2e0c1a28d5d8", caption: "Sunglasses with blue sky · women" },
      { id: "1619785690726-89c6b3bd3849", caption: "Black sunglasses · women" },
      { id: "1637152851930-e95d1a31acef", caption: "Sunglasses with scarf · men" },
    ],
    products: [
      { id: "1591076482161-42ce6da69f67", caption: "Black framed glasses" },
      { id: "1534078477103-9f6a18b3a5e2", caption: "Frames collection" },
      { id: "1602703522866-fb486308da5d", caption: "Brown framed glasses" },
      { id: "1759227922040-0ca4d3cbe42e", caption: "Gradient aviator sunglasses" },
    ],
  },
  "oakley": {
    name: "Oakley", type: "frame",
    tagline: "Performance eyewear for an active life.",
    about: "Oakley designs eyewear for sport and movement: lightweight frames, wide fields of view and impact-resistant lenses for an active day outdoors.",
    hero: "1770944661192-525922cba093",
    models: [
      { id: "1653055645302-d88b0abd4e99", caption: "Sport sunglasses outdoors · men" },
      { id: "1653055645127-df05115dcccb", caption: "Wraparound sunglasses · men" },
      { id: "1784708232585-5772a07a508f", caption: "Sunglasses in red light · women" },
      { id: "1758874572760-d7f660261d7f", caption: "Optical frame · men" },
    ],
    products: [
      { id: "1708799366365-a24608103bed", caption: "Sport wrap sunglasses" },
      { id: "1610136649349-0f646f318053", caption: "Black sport sunglasses" },
      { id: "1611222777277-61319d63ca94", caption: "Black framed sunglasses" },
      { id: "1608539733292-190446b22b83", caption: "Black framed sunglasses" },
    ],
  },

  /* Lens partners */
  "essilor-crizal": {
    name: "Essilor · Crizal", type: "lens",
    tagline: "Clear, anti-reflective lenses.",
    about: "Essilor and Crizal lenses reduce glare and reflections, keep lenses clear and protect against UV. Ideal for screen use, night driving and everyday comfort.",
    hero: "1525786210598-d527194d3e9a",
    models: [
      { id: "1662848586769-314289d4c8b7", caption: "Clear lenses everyday · women" },
      { id: "1554129353-33bf3b19fc44", caption: "Clear lenses everyday · men" },
      { id: "1554250660-d8ba2d397fed", caption: "Clear vision outdoors · women" },
      { id: "1791327206395-b7ef877a0a73", caption: "Clear lenses · men" },
    ],
    products: [
      { id: "1646084081219-1090f72a531c", caption: "Clear lens frame" },
      { id: "1483412468200-72182dbbc544", caption: "Black optical frame" },
      { id: "1608539733377-5557e02926b5", caption: "Brown optical frame" },
      { id: "1574258495973-f010dfbb5371", caption: "Clear lens frame" },
    ],
  },
  "hoya": {
    name: "HOYA", type: "lens",
    tagline: "Precision lens technology from Japan.",
    about: "HOYA lenses offer sharp, precise vision, including thin and light single-vision, smooth progressive and blue-light lenses for screens.",
    hero: "1587590834224-3247f65be147",
    models: [
      { id: "1503443207922-dff7d543fd0e", caption: "Thin and light lenses · men" },
      { id: "1629172015687-c446c28cb858", caption: "Screen-friendly lenses · men" },
      { id: "1752486268240-0507bb1ebc7e", caption: "Everyday progressive lenses · women" },
      { id: "1564645063853-dc4f956a076a", caption: "Everyday lenses · women" },
    ],
    products: [
      { id: "1758552322632-ba288778c770", caption: "Modern frames" },
      { id: "1721020693392-e447ac5f52ee", caption: "Three frames" },
      { id: "1761896883591-0f3e5c9bfba7", caption: "Two frames" },
      { id: "1760840415412-d47655f19385", caption: "Glasses on book" },
    ],
  },
  "kodak-lens": {
    name: "Kodak Lens", type: "lens",
    tagline: "Sharp vision, trusted quality.",
    about: "Kodak lenses are known for clear, consistent vision and dependable coatings that resist scratches and reflections, at a value price.",
    hero: "1485875437342-9b39470b3d95",
    models: [
      { id: "1616442690473-2ec0c452715c", caption: "Clear lenses · men" },
      { id: "1540162875225-3f6b56d69fe8", caption: "Clear lenses · men" },
      { id: "1610555423081-85ec0b8eabac", caption: "Anti-glare lenses · men" },
      { id: "1576110598658-096ae24cdb97", caption: "Everyday lenses · men" },
    ],
    products: [
      { id: "1646083774155-2a40b675641d", caption: "Pair of glasses on white" },
      { id: "1615468822882-4828d2602857", caption: "Silver frame on glass" },
      { id: "1577803645773-f96470509666", caption: "White framed sunglasses" },
      { id: "1631427984596-5b3412779d0c", caption: "Black sunglasses" },
    ],
  },
  "nova": {
    name: "Nova", type: "lens",
    tagline: "Quality lenses for every budget.",
    about: "Nova lenses give reliable, comfortable vision with options for anti-glare, blue-cut and photochromic coatings, at a price that suits everyday budgets.",
    hero: "1576110598658-096ae24cdb97",
    models: [
      { id: "1551393423-78633b86b375", caption: "Anti-glare lenses · women" },
      { id: "1646561992933-296946012446", caption: "Blue-cut lenses · men" },
      { id: "1624372462825-73d8bda469e1", caption: "Everyday lenses · men" },
      { id: "1784708232579-c1599435a041", caption: "Photochromic lenses · women" },
    ],
    products: [
      { id: "1559070081-648fb00b2ed1", caption: "Tortoise sunglasses" },
      { id: "1590564310418-66304f55a2c2", caption: "Silver aviator sunglasses" },
      { id: "1508296695146-257a814070b4", caption: "Grey sunglasses" },
      { id: "1631406630775-f320509291ef", caption: "Pink sunglasses" },
    ],
  },
};

(function renderBrand() {
  const root = document.getElementById("brandPage");
  if (!root) return; // not the brand page

  const key = new URLSearchParams(location.search).get("b");
  const b = BRANDS[key] || BRANDS["ray-ban"];
  const isLens = b.type === "lens";

  document.title = `${b.name} | Eye Star Opticals – Thengana`;
  document.getElementById("bCrumb").textContent = b.name;
  document.getElementById("bKicker").textContent = isLens ? "Lens partner" : "Frame brand";
  document.getElementById("bTitle").textContent = b.name;
  document.getElementById("bTagline").textContent = b.tagline;
  document.getElementById("bTagline2").textContent = b.tagline;
  document.getElementById("bAbout").textContent = b.about;
  document.getElementById("bModelsTitle").textContent = isLens ? "Seen in clear vision" : `${b.name} in style`;
  const hero = document.getElementById("bHeroImg");
  hero.src = BU(b.hero, 2400, 1000);
  hero.alt = `${b.name} eyewear`;

  const card = (img, tag, caption) => `
    <figure class="model reveal">
      <div class="model__img"><img src="${BU(img)}" alt="${b.name} – ${caption}" loading="lazy" /></div>
      <figcaption><span>${tag}</span>${caption}</figcaption>
    </figure>`;

  document.getElementById("bModels").innerHTML =
    b.models.map((m, i) => card(m.id, `0${i + 1}`, m.caption)).join("") +
    b.products.map((p, i) => card(p.id, `0${i + 5}`, p.caption)).join("");

  document.getElementById("bOther").innerHTML = Object.entries(BRANDS)
    .filter(([k, v]) => k !== key && v.type === b.type)
    .slice(0, 4)
    .map(([k, v]) => `<a href="brand.html?b=${k}" class="other-brand"><span>${v.name}</span><em>View →</em></a>`)
    .join("");
})();
