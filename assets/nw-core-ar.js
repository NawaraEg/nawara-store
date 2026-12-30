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
    ALL[901] = { id: 901, name: `🎁 بوكس هدية 3 برفانات 30 مل (${names.join(" + ")})`, price: 690, oldPrice: 735, grade: "High Quality", gender: "unisex", isSet: true, size: "3 × 30 مل", img: ch[0].img, gift: ch, ing: [["زهر البرتقال والفانيليا","#f6bd60"],["الغاردينيا والسكر البني","#f4a6a6"],["الخوخ والبرتقال الأحمر","#f28482"],["المسك والأخشاب الدافئة","#8d6e63"]], occ: ["gift","morning","university","evening"] };
    try { localStorage.setItem(window.NW_LIVE ? "nawara_gift_v2" : "nawara_sample_gift", JSON.stringify(ch.map((g) => g.id))); } catch (e) {}
    return ALL[901];
  }
  if (GPOOL.length) { let g = null; try { g = JSON.parse(localStorage.getItem(window.NW_LIVE ? "nawara_gift_v2" : "nawara_sample_gift") || "null"); } catch (e) {} setGift(Array.isArray(g) && g.length === 3 ? g : [61, 65, 62]); }
  const LIVE = !!window.NW_LIVE;
  const KEY = LIVE ? "nawara_cart_v2" : "nawara_sample_cart";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
  const listeners = [];
  const GOV = ["الإسكندرية","القاهرة","الجيزة","القليوبية","البحيرة","كفر الشيخ","الغربية","المنوفية","الدقهلية","دمياط","الشرقية","بورسعيد","الإسماعيلية","السويس","مطروح","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","شمال سيناء","جنوب سيناء"];
  const PAY = ["حجز 50% مسبقاً (InstaPay / محفظة) والباقي عند الاستلام","تحويل كامل InstaPay","تحويل كامل Vodafone Cash","محافظ إلكترونية (Orange / Etisalat / WE Pay)","تحويل بنكي"];
  const GENDER = { women: "حريمي", men: "رجالي", unisex: "للجنسين" };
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
    if (d > 0) toast("اتضاف للسلة ✓");
  }
  const items = () => Object.keys(cart).map((id) => ({ p: ALL[id], q: cart[id] })).filter((x) => x.p);
  const count = () => items().reduce((s, x) => s + x.q, 0);
  const subtotal = () => items().reduce((s, x) => s + x.q * x.p.price, 0);
  function shipping(gov) {
    const s = subtotal();
    if (!s) return { free: false, label: "—" };
    if (gov === D.C.freeShippingGov) return { free: true, label: "مجاني (محافظة الإسكندرية)" };
    if (s >= D.C.freeShippingThreshold) return { free: true, label: "مجاني (طلب فوق 1,500 ج.م)" };
    return { free: false, label: D.C.shippingNote };
  }
  function orderText(f) {
    const L = ["مرحباً " + D.C.brandName, "أرغب في تأكيد الطلب التالي:"];
    items().forEach(({ p, q }) => L.push(`• ${p.name} [${grade(p)}] (${p.size}) × ${q} — ${fmt(p.price * q)} ج.م`));
    const sh = shipping(f && f.gov);
    L.push("---", `المجموع: ${fmt(subtotal())} ج.م`, `الشحن: ${sh.label}`);
    if (f) {
      if (f.name) L.push("الاسم: " + f.name);
      if (f.phone) L.push("الموبايل: " + f.phone);
      if (f.gov) L.push("المحافظة: " + f.gov);
      if (f.addr) L.push("العنوان: " + f.addr);
      if (f.notes) L.push("ملاحظات: " + f.notes);
      if (f.pay) L.push("طريقة السداد: " + f.pay);
      if (f.ref) L.push("رقم مرجع التحويل: " + f.ref);
      if (f.sender) L.push("اسم صاحب التحويل: " + f.sender);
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
      <div class="nw-dh"><h3 id="nwCartT">السلة</h3><button type="button" class="nw-x" data-close aria-label="إغلاق">✕</button></div>
      <div id="nwCartList" class="nw-cl"></div>
      <div class="nw-cf"><div class="nw-row"><span>المجموع</span><b id="nwCartSum">0 ج.م</b></div>
        <p class="nw-small">شحن مجاني جوه إسكندرية أو للطلب فوق 1,500 ج.م</p>
        ${LIVE ? `<button type="button" class="nw-btn" id="nwGoCheckout">إتمام الطلب</button><p class="nw-small">بتكتب بياناتك، وبعدها الطلب بيتبعت لنا على واتساب.</p>` : `<button type="button" class="nw-btn" id="nwGoCheckout">إتمام الطلب من الموقع</button>
        <button type="button" class="nw-btn ghost" id="nwGoWa">أو اطلب عبر واتساب</button>`}</div>
    </div></div>
    <div id="nwCo" class="nw-layer center" hidden><div class="nw-sheet" role="dialog" aria-modal="true" aria-labelledby="nwCoT">
      <div class="nw-dh"><h3 id="nwCoT">بيانات الطلب</h3><button type="button" class="nw-x" data-close aria-label="إغلاق">✕</button></div>
      <form id="nwForm" novalidate>
        <label for="coName">الاسم</label><input id="coName" autocomplete="name">
        <label for="coPhone">رقم الموبايل</label><input id="coPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"><div class="nw-err" id="coErr"></div>
        <label for="coGov">المحافظة</label><select id="coGov"><option value="">اختار المحافظة</option>${GOV.map((g) => `<option>${g}</option>`).join("")}</select>
        <label for="coAddr">العنوان بالتفصيل</label><input id="coAddr" autocomplete="street-address">
        <label for="coPay">طريقة السداد</label><select id="coPay">${PAY.map((g) => `<option>${g}</option>`).join("")}</select>
        <label for="coRef">رقم مرجع التحويل</label><input id="coRef" inputmode="text" autocomplete="off" placeholder="الرقم اللي في رسالة أو إيصال التحويل"><div class="nw-err" id="coRefErr"></div>
        <label for="coSender">اسم صاحب التحويل</label><input id="coSender" autocomplete="off" placeholder="الاسم اللي التحويل طالع بيه"><div class="nw-err" id="coSenderErr"></div>
${LIVE ? (window.NW_TRANSFER ? `<div class="nw-tr"><b>التحويل</b><p>حوّل المبلغ (أو 50% منه لو اخترت الحجز) على InstaPay:</p><div class="nw-trn" dir="ltr">${esc(window.NW_TRANSFER)}</div><p class="nw-small">ده رقم التحويل، مش رقم الواتساب. اكتب تحت رقم مرجع التحويل واسم صاحبه.</p></div>` : "") : `        <div class="nw-tr"><b>التحويل</b><p>حوّل المبلغ (أو 50% منه لو اخترت الحجز) على رقم التحويل:</p><div class="nw-trn" dir="ltr">رقم التحويل هيتحط هنا</div><p class="nw-small">ده مش رقم الواتساب.</p>
        <label for="coShot">صورة إيصال التحويل (سكرين شوت)</label><input id="coShot" type="file" accept="image/*"><div class="nw-err" id="coShotErr"></div><img id="coShotPrev" alt="صورة الإيصال اللي اخترتها" hidden></div>`}
        <label for="coNotes">ملاحظات (اختياري)</label><textarea id="coNotes"></textarea>
        <div class="nw-sum" id="coSum"></div>
        ${LIVE ? `<button type="submit" class="nw-btn">ابعت الطلب على واتساب</button><p class="nw-small">هيفتحلك واتساب برسالة فيها الطلب وبياناتك. دوس إرسال عشان يوصلنا.</p>` : `<button type="submit" class="nw-btn">تأكيد الطلب</button>
        <p class="nw-small">في العينة دي الطلب وصورة الإيصال مش بيتبعتوا لأي حد.</p>`}
      </form>
      <div class="nw-ok" id="nwOk" hidden>${LIVE ? `<b>فتحنالك واتساب</b><p>ابعت الرسالة اللي اتكتبت عشان طلبك يوصلنا. لو واتساب مفتحش، دوس هنا:</p><a class="nw-btn" id="nwWaAgain" href="#" target="_blank" rel="noopener noreferrer" style="display:grid;place-items:center">افتح واتساب</a>` : `<b>تم استلام طلبك ✓</b><p>هنكلمك على رقمك قريب لتأكيد الطلب والشحن.</p><p class="nw-small">(في العينة الطلب مش بيتبعت)</p>`}</div>
    </div></div>`;
    document.body.appendChild(w);
    document.querySelectorAll(".nw-layer").forEach((l) => l.addEventListener("click", (e) => { if (e.target === l || e.target.closest("[data-close]")) l.hidden = true; }));
    addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll(".nw-layer").forEach((l) => (l.hidden = true)); });
    document.getElementById("nwGoCheckout").onclick = openCheckout;
    const goWa = document.getElementById("nwGoWa"); if (goWa) goWa.onclick = () => {
      if (!count()) return toast("أضف منتج واحد على الأقل للسلة أولاً");
      window.open(`https://wa.me/${D.C.whatsappNumber}?text=${encodeURIComponent(plain(orderText()))}`, "_blank", "noopener,noreferrer");
    };
    const form = document.getElementById("nwForm");
    const sumUpd = () => (document.getElementById("coSum").textContent = orderText({ gov: document.getElementById("coGov").value }));
    document.getElementById("coGov").addEventListener("change", sumUpd);
    const shotEl = document.getElementById("coShot"); if (shotEl) shotEl.addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0], pv = document.getElementById("coShotPrev"), er = document.getElementById("coShotErr");
      er.textContent = ""; pv.hidden = true;
      if (!f) return;
      if (!/^image\//.test(f.type)) { er.textContent = "لازم تكون صورة"; e.target.value = ""; return; }
      if (f.size > 8 * 1024 * 1024) { er.textContent = "الصورة كبيرة، أقصى حجم 8 ميجا"; e.target.value = ""; return; }
      try { pv.src = URL.createObjectURL(f); pv.hidden = false; } catch (x) {}
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = (id) => document.getElementById(id).value.trim();
      const ph = v("coPhone").replace(/\D/g, ""), er = document.getElementById("coErr");
      er.textContent = "";
      if (!v("coName")) { document.getElementById("coName").focus(); return toast("اكتب الاسم"); }
      if (!/^01[0125]\d{8}$/.test(ph)) { er.textContent = "اكتب رقم موبايل مصري من 11 رقم"; return document.getElementById("coPhone").focus(); }
      if (!v("coGov")) { document.getElementById("coGov").focus(); return toast("اختار المحافظة"); }
      if (!v("coAddr")) { document.getElementById("coAddr").focus(); return toast("اكتب العنوان"); }
      ["coRefErr","coSenderErr"].forEach((i) => (document.getElementById(i).textContent = ""));
      if (!v("coRef")) { document.getElementById("coRefErr").textContent = "اكتب رقم مرجع التحويل"; return document.getElementById("coRef").focus(); }
      if (!v("coSender")) { document.getElementById("coSenderErr").textContent = "اكتب اسم صاحب التحويل"; return document.getElementById("coSender").focus(); }
      const shot = document.getElementById("coShot");
      if (shot && (!shot.files || !shot.files.length)) { document.getElementById("coShotErr").textContent = "ارفع صورة إيصال التحويل"; return shot.focus(); }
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
    list.innerHTML = it.length ? it.map(({ p, q }) => `<div class="nw-ci">${img(p, "sq")}<div class="nw-cn"><b>${esc(dn(p.name))}</b><small>${grade(p)} · ${esc(p.size)}</small><span>${fmt(p.price * q)} ج.م</span></div>
      <div class="nw-q"><button type="button" data-q="${p.id}" data-d="1" aria-label="زود">+</button><span>${q}</span><button type="button" data-q="${p.id}" data-d="-1" aria-label="قلل">−</button></div></div>`).join("")
      : `<p class="nw-empty">السلة فاضية. اختار عطرك وضيفه.</p>`;
    document.getElementById("nwCartSum").textContent = fmt(subtotal()) + " ج.م";
    document.querySelectorAll("[data-cart-count]").forEach((e) => { e.textContent = count(); e.classList.toggle("has", count() > 0); });
    document.querySelectorAll("[data-cart-sum]").forEach((e) => (e.textContent = fmt(subtotal()) + " ج.م"));
  }
  function openCart() { document.getElementById("nwCart").hidden = false; }
  function openCheckout() {
    if (!count()) return toast("أضف منتج واحد على الأقل للسلة أولاً");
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
