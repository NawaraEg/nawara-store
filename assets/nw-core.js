/* Nawara sample core: data, cart, checkout. Sample only: the order form sends nothing. */
(function () {
  const D = window.NW_DATA;
  const P = D.P.slice().sort((a, b) => a.rank - b.rank);
  const ALL = {};
  P.forEach((p) => (ALL[p.id] = p));
  D.B.forEach((b) => (ALL[b.id] = Object.assign({ gender: "unisex", isSet: true }, b)));
  const GPOOL = D.GP || [];
  function setGift(ids) {
    const ch = ids.map((i) => GPOOL.find((g) => g.id === Number(i)) || GPOOL[0]);
    const names = ch.map((g) => g.name.split("—")[0].trim());
    ALL[901] = { id: 901, name: `Gift box of 3 × 30 ml perfumes (${names.join(" + ")})`, price: 690, oldPrice: 735, grade: "High Quality", gender: "unisex", isSet: true, size: "3 × 30 ml", img: ch[0].img, gift: ch, ing: [["زهر البرتقال والفانيليا","#f6bd60"],["الغاردينيا والسكر البني","#f4a6a6"],["الخوخ والبرتقال الأحمر","#f28482"],["المسك والأخشاب الدافئة","#8d6e63"]], occ: ["gift","morning","university","evening"], ing_en: [["orange blossom & vanilla","#f6bd60"],["gardenia & brown sugar","#f4a6a6"],["peach & blood orange","#f28482"],["musk & warm woods","#8d6e63"]] };
    try { localStorage.setItem(window.NW_LIVE ? "nawara_gift_v2" : "nawara_sample_gift", JSON.stringify(ch.map((g) => g.id))); } catch (e) {}
    return ALL[901];
  }
  if (GPOOL.length) { let g = null; try { g = JSON.parse(localStorage.getItem(window.NW_LIVE ? "nawara_gift_v2" : "nawara_sample_gift") || "null"); } catch (e) {} setGift(Array.isArray(g) && g.length === 3 ? g : [61, 65, 62]); }
  const LIVE = !!window.NW_LIVE;
  const KEY = LIVE ? "nawara_cart_v2" : "nawara_sample_cart";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
  const listeners = [];
  const GOV_AR = ["الإسكندرية","القاهرة","الجيزة","القليوبية","البحيرة","كفر الشيخ","الغربية","المنوفية","الدقهلية","دمياط","الشرقية","بورسعيد","الإسماعيلية","السويس","مطروح","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","شمال سيناء","جنوب سيناء"];
  const GOV = ["Alexandria","Cairo","Giza","Qalyubia","Beheira","Kafr El Sheikh","Gharbia","Monufia","Dakahlia","Damietta","Sharqia","Port Said","Ismailia","Suez","Matrouh","Faiyum","Beni Suef","Minya","Asyut","Sohag","Qena","Luxor","Aswan","Red Sea","New Valley","North Sinai","South Sinai"];
  const PAY = ["50% deposit now (InstaPay / wallet), rest on delivery","Full InstaPay transfer","Full Vodafone Cash transfer","Mobile wallets (Orange / Etisalat / WE Pay)","Bank transfer"];
  const GENDER = { women: "Women", men: "Men", unisex: "Unisex" };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (n) => Number(n || 0).toLocaleString("en-US");

  function shortName(p) {
    return p.name.replace(/^مستوحى من\s*/, "").replace(/^[^\w\u0600-\u06FF]+/, "").split(" — ")[0];
  }
  function ph(p) {
    const t = esc(shortName(p)).slice(0, 34);
    return `<div class="nw-ph" aria-hidden="true"><svg viewBox="0 0 60 90" class="nw-ph-b"><rect x="24" y="4" width="12" height="10" rx="2"/><rect x="20" y="14" width="20" height="6" rx="1.5"/><rect x="8" y="20" width="44" height="64" rx="10"/></svg><span>${t}</span></div>`;
  }
  function img(p, cls) {
    return `<div class="nw-im ${cls || ""}">${ph(p)}<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" onerror="this.remove()"></div>`;
  }
  const grade = (p) => { const l = (D.G[p.grade] || D.G["Mirror Original"]).label; return window.NW_NOEMOJI ? plain(l) : l; };
  const dn = (s) => (window.NW_NOEMOJI ? plain(String(s)) : String(s));
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} listeners.forEach((f) => f()); };
  function add(id, d = 1) {
    id = Number(id);
    cart[id] = Math.max(0, (cart[id] || 0) + d);
    if (!cart[id]) delete cart[id];
    save();
    if (d > 0) toast("Added to bag");
  }
  const items = () => Object.keys(cart).map((id) => ({ p: ALL[id], q: cart[id] })).filter((x) => x.p);
  const count = () => items().reduce((s, x) => s + x.q, 0);
  const subtotal = () => items().reduce((s, x) => s + x.q * x.p.price, 0);
  function shipping(gov) {
    const s = subtotal();
    if (!s) return { free: false, label: "—" };
    if (gov === "Alexandria") return { free: true, label: "Free (Alexandria)" };
    if (s >= D.C.freeShippingThreshold) return { free: true, label: "Free (order over 1,500 EGP)" };
    return { free: false, label: "To be confirmed" };
  }
  function orderText(f) {
    const L = ["Hello " + D.C.brandName, "I would like to confirm this order:"];
    items().forEach(({ p, q }) => L.push(`• ${p.name_en || p.name} [${grade(p)}] (${p.size_en || p.size}) × ${q} — ${fmt(p.price * q)} EGP`));
    const sh = shipping(f && f.gov);
    L.push("---", `Total: ${fmt(subtotal())} EGP`, `Shipping: ${sh.label}`);
    if (f) {
      if (f.name) L.push("Name: " + f.name);
      if (f.phone) L.push("Mobile: " + f.phone);
      if (f.gov) L.push("Governorate: " + f.gov);
      if (f.addr) L.push("Address: " + f.addr);
      if (f.notes) L.push("Notes: " + f.notes);
      if (f.pay) L.push("Payment: " + f.pay);
      if (f.ref) L.push("Transfer reference: " + f.ref);
      if (f.sender) L.push("Sender name: " + f.sender);
    }
    return L.join("\n");
  }
  const plain = (t) => t.replace(/\p{Extended_Pictographic}\uFE0F?/gu, "").replace(/\u200D/g, "").replace(/[ \t]{2,}/g, " ").replace(/\[ /g, "[").replace(/\( /g, "(").split("\n").map((l) => l.trim()).join("\n");
  function toast(m) {
    let t = document.getElementById("nwToast");
    if (!t) { t = document.createElement("div"); t.id = "nwToast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = m; t.classList.add("on");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 1600);
  }

  function shell() {
    const w = document.createElement("div");
    w.innerHTML = `
    <div id="nwCart" class="nw-layer" hidden><div class="nw-drawer" role="dialog" aria-modal="true" aria-labelledby="nwCartT">
      <div class="nw-dh"><h3 id="nwCartT">Your bag</h3><button type="button" class="nw-x" data-close aria-label="Close">✕</button></div>
      <div id="nwCartList" class="nw-cl"></div>
      <div class="nw-cf"><div class="nw-row"><span>Total</span><b id="nwCartSum">0 EGP</b></div>
        <p class="nw-small">Free shipping in Alexandria or on orders over 1,500 EGP</p>
        ${LIVE ? `<button type="button" class="nw-btn" id="nwGoCheckout">Checkout</button><p class="nw-small">Enter your details, then your order is sent to us on WhatsApp.</p>` : `<button type="button" class="nw-btn" id="nwGoCheckout">Checkout</button>`}</div>
    </div></div>
    <div id="nwCo" class="nw-layer center" hidden><div class="nw-sheet" role="dialog" aria-modal="true" aria-labelledby="nwCoT">
      <div class="nw-dh"><h3 id="nwCoT">Order details</h3><button type="button" class="nw-x" data-close aria-label="Close">✕</button></div>
      <form id="nwForm" novalidate>
        <label for="coName">Name</label><input id="coName" autocomplete="name">
        <label for="coPhone">Mobile number</label><input id="coPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"><div class="nw-err" id="coErr"></div>
        <label for="coGov">Governorate</label><select id="coGov"><option value="">Choose governorate</option>${GOV.map((g) => `<option>${g}</option>`).join("")}</select>
        <label for="coAddr">Full address</label><input id="coAddr" autocomplete="street-address">
        <label for="coPay">Payment method</label><select id="coPay">${PAY.map((g) => `<option>${g}</option>`).join("")}</select>
        <label for="coRef">Transfer reference number</label><input id="coRef" inputmode="text" autocomplete="off" placeholder="The number on your transfer message or receipt"><div class="nw-err" id="coRefErr"></div>
        <label for="coSender">Sender name</label><input id="coSender" autocomplete="off" placeholder="The name the transfer was sent from"><div class="nw-err" id="coSenderErr"></div>
${LIVE ? (window.NW_TRANSFER ? `<div class="nw-tr"><b>Transfer</b><p>Send the amount (or 50% of it if you chose the deposit) by InstaPay to:</p><div class="nw-trn" dir="ltr">${esc(window.NW_TRANSFER)}</div><p class="nw-small">This is the transfer number, not the WhatsApp number. Enter the transfer reference and sender name below.</p></div>` : "") : `        <div class="nw-tr"><b>Transfer</b><p>Send the amount (or 50% of it if you chose the deposit) to the transfer number:</p><div class="nw-trn" dir="ltr">The transfer number goes here</div><p class="nw-small">This is not the WhatsApp number.</p>
        <label for="coShot">Transfer receipt (screenshot)</label><input id="coShot" type="file" accept="image/*"><div class="nw-err" id="coShotErr"></div><img id="coShotPrev" alt="Chosen receipt" hidden></div>`}
        <label for="coNotes">Notes (optional)</label><textarea id="coNotes"></textarea>
        <div class="nw-sum" id="coSum"></div>
        ${LIVE ? `<button type="submit" class="nw-btn">Send order on WhatsApp</button><p class="nw-small">WhatsApp opens with a message holding your order and details. Press send so it reaches us.</p>` : `<button type="submit" class="nw-btn">Confirm order</button>
        <p class="nw-small">In this sample the order and receipt are not sent to anyone.</p>`}
      </form>
      <div class="nw-ok" id="nwOk" hidden>${LIVE ? `<b>WhatsApp is open</b><p>Send the prepared message so your order reaches us. If WhatsApp did not open, tap here:</p><a class="nw-btn" id="nwWaAgain" href="#" target="_blank" rel="noopener noreferrer" style="display:grid;place-items:center">Open WhatsApp</a>` : `<b>Order received</b><p>We will call you soon to confirm.</p>`}</div>
    </div></div>`;
    document.body.appendChild(w);
    document.querySelectorAll(".nw-layer").forEach((l) => l.addEventListener("click", (e) => { if (e.target === l || e.target.closest("[data-close]")) l.hidden = true; }));
    addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll(".nw-layer").forEach((l) => (l.hidden = true)); });
    document.getElementById("nwGoCheckout").onclick = openCheckout;
    const goWa = document.getElementById("nwGoWa"); if (goWa) goWa.onclick = () => {
      if (!count()) return toast("Add at least one item to your bag first");
      window.open(`https://wa.me/${D.C.whatsappNumber}?text=${encodeURIComponent(plain(orderText()))}`, "_blank", "noopener,noreferrer");
    };
    const form = document.getElementById("nwForm");
    const sumUpd = () => (document.getElementById("coSum").textContent = orderText({ gov: document.getElementById("coGov").value }));
    document.getElementById("coGov").addEventListener("change", sumUpd);
    const shotEl = document.getElementById("coShot"); if (shotEl) shotEl.addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0], pv = document.getElementById("coShotPrev"), er = document.getElementById("coShotErr");
      er.textContent = ""; pv.hidden = true;
      if (!f) return;
      if (!/^image\//.test(f.type)) { er.textContent = "It must be an image"; e.target.value = ""; return; }
      if (f.size > 8 * 1024 * 1024) { er.textContent = "Image too large, 8 MB max"; e.target.value = ""; return; }
      try { pv.src = URL.createObjectURL(f); pv.hidden = false; } catch (x) {}
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = (id) => document.getElementById(id).value.trim();
      const ph = v("coPhone").replace(/\D/g, ""), er = document.getElementById("coErr");
      er.textContent = "";
      if (!v("coName")) { document.getElementById("coName").focus(); return toast("Enter your name"); }
      if (!/^01[0125]\d{8}$/.test(ph)) { er.textContent = "Enter an 11-digit Egyptian mobile number"; return document.getElementById("coPhone").focus(); }
      if (!v("coGov")) { document.getElementById("coGov").focus(); return toast("Choose your governorate"); }
      if (!v("coAddr")) { document.getElementById("coAddr").focus(); return toast("Enter your address"); }
      ["coRefErr","coSenderErr"].forEach((i) => (document.getElementById(i).textContent = ""));
      if (!v("coRef")) { document.getElementById("coRefErr").textContent = "Enter the transfer reference number"; return document.getElementById("coRef").focus(); }
      if (!v("coSender")) { document.getElementById("coSenderErr").textContent = "Enter the sender name"; return document.getElementById("coSender").focus(); }
      const shot = document.getElementById("coShot");
      if (shot && (!shot.files || !shot.files.length)) { document.getElementById("coShotErr").textContent = "Upload the transfer receipt"; return shot.focus(); }
      if (LIVE) {
        const url = `https://wa.me/${D.C.whatsappNumber}?text=${encodeURIComponent(plain(orderText({ name: v("coName"), phone: ph, gov: v("coGov"), addr: v("coAddr"), notes: v("coNotes"), pay: v("coPay"), ref: v("coRef"), sender: v("coSender") })))}`;
        document.getElementById("nwWaAgain").href = url;
        window.open(url, "_blank", "noopener,noreferrer");
      }
      form.hidden = true; document.getElementById("nwOk").hidden = false;
    });
    listeners.push(renderCart);
    renderCart();
  }
  function renderCart() {
    const list = document.getElementById("nwCartList");
    if (!list) return;
    const it = items();
    list.innerHTML = it.length ? it.map(({ p, q }) => `<div class="nw-ci">${img(p, "sq")}<div class="nw-cn"><b>${esc(dn(p.name_en || p.name))}</b><small>${grade(p)} · ${esc(p.size_en || p.size)}</small><span>${fmt(p.price * q)} EGP</span></div>
      <div class="nw-q"><button type="button" data-q="${p.id}" data-d="1" aria-label="Add one">+</button><span>${q}</span><button type="button" data-q="${p.id}" data-d="-1" aria-label="Remove one">−</button></div></div>`).join("")
      : `<p class="nw-empty">Your bag is empty. Choose a perfume and add it.</p>`;
    document.getElementById("nwCartSum").textContent = fmt(subtotal()) + " EGP";
    document.querySelectorAll("[data-cart-count]").forEach((e) => { e.textContent = count(); e.classList.toggle("has", count() > 0); });
    document.querySelectorAll("[data-cart-sum]").forEach((e) => (e.textContent = fmt(subtotal()) + " EGP"));
  }
  function openCart() { document.getElementById("nwCart").hidden = false; }
  function openCheckout() {
    if (!count()) return toast("Add at least one item to your bag first");
    document.getElementById("nwCart").hidden = true;
    const f = document.getElementById("nwForm"); f.hidden = false; document.getElementById("nwOk").hidden = true;
    document.getElementById("coSum").textContent = orderText({ gov: document.getElementById("coGov").value });
    document.getElementById("nwCo").hidden = false;
    document.getElementById("coName").focus();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]"); if (a) { e.preventDefault(); add(a.dataset.add, 1); return; }
    const q = e.target.closest("[data-q]"); if (q) { add(q.dataset.q, Number(q.dataset.d)); return; }
    if (e.target.closest("[data-open-cart]")) { e.preventDefault(); openCart(); return; }
    if (e.target.closest("[data-checkout]")) { e.preventDefault(); openCheckout(); }
  });
  const link = (p) => (p.slug ? `https://nawaraeg.github.io/nawara-store/p/${p.slug}.html` : "#");
  const minPrice = (list) => Math.min.apply(null, list.map((p) => p.price));
  window.NW = { dn, plain, orderText, D, P, ALL, setGift, GPOOL, items, GENDER, esc, fmt, img, grade, add, count, subtotal, cart: () => cart, onChange: (f) => listeners.push(f), shortName, link, minPrice, openCart, openCheckout, init: shell,
    filter(t) {
      return P.filter((p) => !t || t === "all" ? true : t === "original" ? p.grade === "Original" : t === "mirror" ? p.grade === "Mirror Original" : t === "hq" ? p.grade === "High Quality" : t === "set" ? p.isSet : t === "new" ? p.isNew : t === "women" || t === "men" ? p.gender === t : true);
    } };
})();
