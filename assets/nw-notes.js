/* Nawara note illustrations: drawn for this store. Each is a 64x64 SVG. */
(function () {
  const S = (bg, inner) => `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${bg}"/>${inner}</svg>`;
  const NOTES = [
    { k: "vanilla", en: "Vanilla", ar: "فانيليا", c: "#d8b36a", re: /فانيل|vanilla|فانيلا/i,
      svg: S("#f6ecd8", `<path d="M17 47 C27 33 37 23 48 15" stroke="#4a2c17" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M15 41 C27 33 39 26 50 22" stroke="#6b4123" stroke-width="4.5" stroke-linecap="round" fill="none"/><g transform="translate(40 40)"><g fill="#fffaf0" stroke="#e4cf9a" stroke-width="1">${[0,72,144,216,288].map(a=>`<ellipse rx="4.2" ry="8" transform="rotate(${a}) translate(0 -7)"/>`).join("")}</g><circle r="3.4" fill="#e9b949"/></g>`) },
    { k: "oud", en: "Oud", ar: "عود", c: "#6b4226", re: /(?:^|[^\u0600-\u06FF])(?:ال|بال|و|وال)?عود(?![\u0600-\u06FF])|\boud\b/i,
      svg: S("#efe2d2", `<path d="M13 38 L27 20 L44 24 L38 44 L20 48 Z" fill="#5a3a22"/><path d="M33 30 L50 26 L53 40 L41 47 Z" fill="#7a4e2c"/><path d="M18 40 L28 25 M24 44 L34 26 M30 44 L38 28" stroke="#3b2414" stroke-width="1.6" opacity=".7"/><path d="M42 33 L50 31 M43 39 L51 37" stroke="#4e3019" stroke-width="1.4" opacity=".8"/>`) },
    { k: "rose", en: "Rose", ar: "ورد", c: "#c8455a", re: /(?:^|[^\u0600-\u06FF])(?:ال|بال|و|وال)?ورد(?!ي)|\brose\b|طائفي/i,
      svg: S("#fbe3e6", `<path d="M30 50 C28 44 31 40 32 36" stroke="#4f7a45" stroke-width="3" fill="none"/><path d="M30 46 C24 44 21 47 20 50 C25 51 28 49 30 46Z" fill="#6c9a5e"/><circle cx="33" cy="27" r="14" fill="#d9536a"/><path d="M33 15 C41 17 45 24 42 31 C38 25 33 24 28 26 C27 20 29 16 33 15Z" fill="#b83a52"/><path d="M24 24 C26 32 33 35 40 32 C38 39 28 41 22 34 C20 30 21 26 24 24Z" fill="#e66f83"/><path d="M33 22 C37 23 38 27 35 29 C32 29 30 26 33 22Z" fill="#8f2439"/>`) },
    { k: "citrus", en: "Citrus", ar: "حمضيات", c: "#f2a33a", re: /برتقال|ليمون|برغموت|ماندرين|جريب|حمضي|يوسفي|يوزو|citrus|bergamot|lemon|orange/i,
      svg: S("#fff0d6", `<circle cx="32" cy="32" r="19" fill="#f5a623"/><circle cx="32" cy="32" r="16" fill="#ffd27a"/>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="32" y1="32" x2="${(32+15*Math.cos(a*Math.PI/180)).toFixed(1)}" y2="${(32+15*Math.sin(a*Math.PI/180)).toFixed(1)}" stroke="#f5a623" stroke-width="1.8"/>`).join("")}<circle cx="32" cy="32" r="2.4" fill="#fff4d6"/>`) },
    { k: "musk", en: "Musk", ar: "مسك", c: "#a99bc9", re: /(?:^|[^\u0600-\u06FF])(?:ال|بال|و|وال)?مسك|musk|كشمير|cashmere/i,
      svg: S("#eeeaf6", `<g fill="#fff"><circle cx="24" cy="36" r="9"/><circle cx="33" cy="29" r="11"/><circle cx="42" cy="36" r="9"/><rect x="18" y="36" width="30" height="9" rx="4.5"/></g><g fill="none" stroke="#c9bfe3" stroke-width="1.4"><path d="M17 40 C17 32 24 30 26 31"/><path d="M27 23 C31 18 38 19 40 23"/></g><circle cx="47" cy="20" r="2" fill="#c9bfe3"/><circle cx="16" cy="24" r="1.6" fill="#c9bfe3"/>`) },
    { k: "amber", en: "Amber", ar: "عنبر", c: "#d98b1f", re: /عنبر|أمبر|امبر|amber|امبروكسان|أمبروكسان|راتنج/i,
      svg: S("#fbeed3", `<path d="M32 12 C40 24 46 31 46 39 A14 14 0 0 1 18 39 C18 31 24 24 32 12Z" fill="#e08a12"/><path d="M32 18 C37 26 41 32 41 38 A9 9 0 0 1 26 42" fill="none" stroke="#ffc35a" stroke-width="3" stroke-linecap="round"/><ellipse cx="26" cy="36" rx="2.6" ry="4" fill="#ffe0a3" opacity=".8"/>`) },
    { k: "woods", en: "Woods", ar: "أخشاب", c: "#8a6a48", re: /خشب|أخشاب|صندل|أرز|باتشول|نجيل|فيتيفر|غاياك|عرعر|wood|cedar|sandal|patchouli|vetiver/i,
      svg: S("#ece3d6", `<ellipse cx="32" cy="34" rx="18" ry="16" fill="#b98a5a"/><ellipse cx="32" cy="34" rx="14" ry="12" fill="none" stroke="#8a6040" stroke-width="1.6"/><ellipse cx="32" cy="34" rx="9" ry="7.5" fill="none" stroke="#8a6040" stroke-width="1.6"/><ellipse cx="32" cy="34" rx="4" ry="3.2" fill="#8a6040"/><path d="M46 26 L52 22" stroke="#6b4a2e" stroke-width="3" stroke-linecap="round"/>`) },
    { k: "floral", en: "Florals", ar: "زهور", c: "#e3b7c9", re: /ياسمين|زهر(?!ي)|زهور|زنبق|فريزيا|بنفسج|أوركيد|اوركيد|غاردينيا|نيرولي|لافندر|خزامى|سوسن|توبيروز|مسك الروم|jasmine|floral|lily|iris|violet|lavender/i,
      svg: S("#eef3e8", `<g transform="translate(32 31)"><g fill="#fff" stroke="#e7d9ea" stroke-width="1.2">${[0,72,144,216,288].map(a=>`<ellipse rx="6.5" ry="11" transform="rotate(${a}) translate(0 -10)"/>`).join("")}</g><circle r="5" fill="#f2c94c"/></g><path d="M44 48 C47 44 50 43 53 44" stroke="#6c9a5e" stroke-width="2.4" fill="none" stroke-linecap="round"/>`) },
    { k: "sweet", en: "Sweet", ar: "حلو", c: "#c9773a", re: /سكر|كراميل|برالين|حلوى|حلا|كاكاو|شوكولا|إكلير|عسل|مارشميلو|كريمي|كب ?كيك|sugar|caramel|praline|honey|chocolate/i,
      svg: S("#fbe7d6", `<path d="M14 26 L22 32 L14 38 Z M50 26 L42 32 L50 38 Z" fill="#e8a06a"/><rect x="20" y="22" width="24" height="20" rx="10" fill="#c46a2c"/><path d="M24 27 C28 31 36 31 40 27" stroke="#f2b27e" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="27" cy="36" r="1.6" fill="#f6c99d"/><circle cx="36" cy="36" r="1.6" fill="#f6c99d"/>`) },
    { k: "fruity", en: "Fruits", ar: "فواكه", c: "#d9534f", re: /تفاح|كمثرى|أناناس|اناناس|فراولة|خوخ|رمان|كشمش|توت|فواك|ليتشي|مانجو|كرز|برقوق|apple|pear|pineapple|peach|berry|cherry/i,
      svg: S("#fde6e6", `<path d="M24 20 C26 28 22 34 22 38 M24 20 C32 24 38 30 40 36" stroke="#5e7d3f" stroke-width="2.2" fill="none"/><path d="M24 20 C29 15 36 15 39 18 C34 21 29 22 24 20Z" fill="#7aa35a"/><circle cx="22" cy="42" r="8.5" fill="#c8323b"/><circle cx="40" cy="40" r="8.5" fill="#d9434b"/><circle cx="19" cy="39" r="2" fill="#f19aa0"/><circle cx="37" cy="37" r="2" fill="#f19aa0"/>`) },
    { k: "spicy", en: "Spices", ar: "توابل", c: "#a6532a", re: /فلفل|قرفة|(?:^|[^\u0600-\u06FF])(?:ال|بال|و|وال)?هيل|زنجبيل|زعفران|توابل|بهار|قرنفل|جوزة|pepper|cinnamon|cardamom|ginger|saffron|spice/i,
      svg: S("#f6e3d3", `<g transform="rotate(-30 32 32)"><rect x="14" y="24" width="34" height="7" rx="3.5" fill="#9a4a24"/><rect x="16" y="33" width="34" height="7" rx="3.5" fill="#b85d2e"/><path d="M18 26 C19 28 19 29 18 30 M22 35 C23 37 23 38 22 39" stroke="#6e3216" stroke-width="1.2" fill="none"/></g><g transform="translate(44 44)" fill="#7a3a1a">${[0,45,90,135,180,225,270,315].map(a=>`<ellipse rx="2" ry="5" transform="rotate(${a}) translate(0 -4)"/>`).join("")}<circle r="2" fill="#c98a5a"/></g>`) },
    { k: "fresh", en: "Fresh", ar: "منعش", c: "#3f9b84", re: /نعناع|بحري|مائي|منعش|أكوا|اكوا|ثلج|ice|مريمية|خيار|شاي أخضر|mint|aqua|marine|fresh/i,
      svg: S("#e2f3ee", `<path d="M20 46 C18 32 26 20 40 16 C42 30 34 42 20 46Z" fill="#46a37f"/><path d="M21 45 C26 36 31 28 39 18" stroke="#2c7a5c" stroke-width="1.8" fill="none"/><path d="M45 28 C49 34 51 37 51 40 A6 6 0 0 1 39 40 C39 37 41 34 45 28Z" fill="#7cc6e6"/><ellipse cx="43" cy="39" rx="1.4" ry="2.4" fill="#e6f7ff"/>`) },
    { k: "coffee", en: "Coffee", ar: "قهوة", c: "#5b3a29", re: /قهوة|قهوه|coffee|بن محمص/i,
      svg: S("#eadfd6", `<g transform="rotate(-25 24 32)"><ellipse cx="24" cy="32" rx="9" ry="12" fill="#5b3a29"/><path d="M24 21 C20 28 28 36 24 43" stroke="#2f1d13" stroke-width="2" fill="none"/></g><g transform="rotate(20 42 34)"><ellipse cx="42" cy="34" rx="9" ry="12" fill="#6e4733"/><path d="M42 23 C38 30 46 38 42 45" stroke="#3a2417" stroke-width="2" fill="none"/></g>`) },
    { k: "incense", en: "Incense", ar: "بخور", c: "#7d7468", re: /بخور|لبان|دخون|دخان|سموك|تبغ|جلد|smoke|incense|tobacco|leather|frankincense/i,
      svg: S("#e9e6e1", `<path d="M26 50 L32 34 L38 50 Z" fill="#8a6a48"/><rect x="22" y="49" width="20" height="4" rx="2" fill="#5a4632"/><circle cx="32" cy="34" r="2" fill="#e0823a"/><path d="M32 32 C27 27 37 23 32 18 C28 14 34 11 33 8" stroke="#9c958b" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M35 30 C40 27 36 22 40 19" stroke="#bdb7ae" stroke-width="1.8" fill="none" stroke-linecap="round"/>`) }
  ];
  const SEN = {"lemon": "Lemon", "bergamot": "Bergamot", "tangerine": "Mandarin", "orange": "Orange", "grapefruit": "Grapefruit", "rose": "Rose", "jasmine": "Jasmine", "orange-blossom": "Orange blossom", "lavender": "Lavender", "orchid": "Orchid", "pineapple": "Pineapple", "green-apple": "Apple", "peach": "Peach", "pear": "Pear", "berries": "Berries", "vanilla": "Vanilla", "caramel": "Caramel", "almond": "Almond", "coffee": "Coffee", "cocoa": "Cocoa", "cinnamon": "Cinnamon", "cardamom": "Cardamom", "saffron": "Saffron", "pink-pepper": "Pepper", "mint": "Mint", "sandalwood": "Sandalwood", "cedarwood": "Cedarwood", "amber": "Amber", "oud": "Oud", "musk": "Musk"};
  const SPEC = [
    ["lemon","citrus","ليمون",/ليمون|lemon/i],["bergamot","citrus","برغموت",/برغموت|bergamot/i],["tangerine","citrus","يوسفي",/يوسفي|ماندرين|تانجرين|mandarin|tangerine/i],
    ["orange","citrus","برتقال",/(?<!زهر\s?)(?<!زهر\s?ال)(?:ال)?برتقال|orange(?! blossom)/i],["grapefruit","citrus","جريب فروت",/جريب|grapefruit/i],
    ["rose","rose","ورد",/(?:^|[^\u0600-\u06FF])(?:ال|بال|و|وال)?ورد(?!ي)|\brose\b|طائفي/i],["jasmine","floral","ياسمين",/ياسمين|jasmine/i],
    ["orange-blossom","floral","زهر البرتقال",/زهر\s?(?:ال)?برتقال|نيرولي|orange blossom|neroli/i],["lavender","floral","لافندر",/لافندر|خزامى|lavender/i],["orchid","floral","أوركيد",/أوركيد|اوركيد|orchid/i],
    ["pineapple","fruity","أناناس",/أناناس|اناناس|pineapple/i],["green-apple","fruity","تفاح",/تفاح|apple/i],["peach","fruity","خوخ",/خوخ|peach/i],["pear","fruity","كمثرى",/كمثرى|pear/i],["berries","fruity","توت",/توت|فراولة|كشمش|berr/i],
    ["vanilla","vanilla","فانيليا",/فانيل|vanilla/i],["caramel","sweet","كراميل",/كراميل|سكر|برالين|caramel|praline|sugar/i],["almond","sweet","لوز",/(?:^|[^\u0600-\u06FF])(?:ال|و|وال)?لوز|almond/i],
    ["coffee","coffee","قهوة",/قهوة|قهوه|coffee/i],["cocoa","sweet","كاكاو",/كاكاو|شوكولا|cocoa|chocolate/i],
    ["cinnamon","spicy","قرفة",/قرفة|cinnamon/i],["cardamom","spicy","هيل",/(?:^|[^\u0600-\u06FF])(?:ال|و|وال)?هيل|cardamom/i],["saffron","spicy","زعفران",/زعفران|saffron/i],["pink-pepper","spicy","فلفل",/فلفل|pepper/i],
    ["mint","fresh","نعناع",/نعناع|mint/i],
    ["sandalwood","woods","صندل",/صندل|sandal/i],["cedarwood","woods","أرز",/(?:^|[^\u0600-\u06FF])(?:ال|و|وال)?أرز|cedar/i],["amber","amber","عنبر",/عنبر|أمبر|امبر|amber/i],
    ["oud","oud","عود",/(?:^|[^\u0600-\u06FF])(?:ال|بال|و|وال)?عود(?![\u0600-\u06FF])|\boud\b/i],["musk","musk","مسك",/(?:^|[^\u0600-\u06FF])(?:ال|بال|و|وال)?مسك|musk/i]
  ].map(([k, g, ar, re]) => ({ k, g, ar, en: SEN[k], re, photo: `img/notes/${k}.webp` }));
  const REP = { vanilla: "vanilla", oud: "oud", rose: "rose", citrus: "orange", musk: "musk", amber: "amber", woods: "sandalwood", floral: "jasmine", sweet: "caramel", fruity: "berries", spicy: "cinnamon", fresh: "mint", coffee: "coffee" };
  NOTES.forEach((n) => { if (REP[n.k]) n.photo = `img/notes/${REP[n.k]}.webp`; });
  const BY = {}; NOTES.forEach((n) => (BY[n.k] = n));
  function picsOf(p) {
    const s0 = p._ar || p; const parts = [(s0.ing || []).map((x) => x[0]).join(" | "), s0.notes || "", s0.desc || ""];
    const out = [], seen = new Set(), gs = new Set();
    parts.forEach((t) => SPEC.forEach((s) => { if (!seen.has(s.k) && s.re.test(t)) { seen.add(s.k); gs.add(s.g); out.push({ k: s.k, ar: s.ar, en: s.en, photo: s.photo }); } }));
    notesOf(p).forEach((g) => { if (!gs.has(g)) { const n = BY[g]; out.push({ k: g, ar: n.ar, en: n.en, photo: n.photo, svg: n.svg }); } });
    return out;
  }
  function notesOf(p) {
    const s0 = p._ar || p; const parts = [(s0.ing || []).map((x) => x[0]).join(" | "), s0.notes || "", s0.desc || "", p.name || ""];
    const found = [];
    parts.forEach((t) => NOTES.forEach((n) => { if (!found.includes(n.k) && n.re.test(t)) found.push(n.k); }));
    return found;
  }
  NOTES.forEach((n) => { if (window.NW_LANG === "en") n.ar = n.en; });
  SPEC.forEach((n) => { if (window.NW_LANG === "en") n.ar = n.en; });
  window.NOTES = { list: NOTES, by: BY, of: notesOf, pics: picsOf, spec: SPEC };
})();
