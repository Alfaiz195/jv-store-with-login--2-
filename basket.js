// ===== SHARED HELPERS =====
const $ = id => document.getElementById(id);
const money = v => v ? "₹" + v.toLocaleString("en-IN") : "Price on request";
let bag = [];
function savedSize(name) {
  try { return JSON.parse(localStorage.getItem("jvSizes") || "{}")[name] || ""; } catch (e) { return ""; }
}
try {
  bag = JSON.parse(localStorage.getItem("jvBasket") || "[]").map(n => P.findIndex(x => x.n === n)).filter(i => i >= 0);
} catch (e) {}

// ===== BASKET =====
function saveBasket() {
  try { localStorage.setItem("jvBasket", JSON.stringify(bag.map(i => P[i].n))); } catch (e) {}
}

function changeQty(i, step) {
  if (step > 0) bag.push(i);
  else bag.splice(bag.lastIndexOf(i), 1);
  drawBasket();
}

function removeItem(i) {
  bag = bag.filter(x => x !== i);
  drawBasket();
}

function totalText() {
  const total = bag.reduce((s, i) => s + P[i].p, 0);
  const extra = bag.some(i => !P[i].p) ? " + items priced on request" : "";
  return "₹" + total.toLocaleString("en-IN") + extra;
}

function drawBasket() {
  saveBasket();
  $("count").textContent = bag.length;
  if (!$("items")) return; // the shop page only shows the count
  $("order").hidden = !bag.length;
  $("onote").textContent = "";
  $("ocopy").hidden = true;
  if (!bag.length) {
    $("items").innerHTML = '<p>Your basket is empty. <a href="index.html#shop">See the collection</a></p>';
    return;
  }
  $("items").innerHTML = [...new Set(bag)].map(i => {
    const x = P[i], q = bag.filter(b => b === i).length;
    return `<div class="row">
      ${x.img ? `<img src="${x.img}" alt="">` : `<span class="dot" style="background:${x.g}"></span>`}
      <div class="name"><b>${x.n}</b><br>${money(x.p)}</div>
      <div class="qty"><button onclick="changeQty(${i},-1)" aria-label="One less">−</button> ${q} <button onclick="changeQty(${i},1)" aria-label="One more">+</button></div>
      <b>${x.p ? money(x.p * q) : "On request"}</b>
      <button onclick="removeItem(${i})">Remove</button>
    </div>`;
  }).join("") + `<h3 class="total">Subtotal: ${totalText()}</h3><p>Delivery charge is not included.</p>`;
}

function placeOrder(e) {
  e.preventDefault();
  const lines = [...new Set(bag)].map(i => `${bag.filter(b => b === i).length} x ${P[i].n} (${money(P[i].p)})${savedSize(P[i].n) ? ", size " + savedSize(P[i].n) : ""}`);
  const t = ["New order request", ...lines, "Subtotal: " + totalText(), "",
    "Name: " + $("on").value, "Phone: " + $("op").value,
    "Address: " + $("oa").value + ", " + $("oc").value + " " + $("oz").value + ", " + $("oy").value,
    "Notes: " + $("os").value].join("\n");
  if (WHATSAPP) {
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t), "_blank");
    $("onote").textContent = "WhatsApp is opening. Press Send there to finish your request.";
  } else if (EMAIL) {
    location.href = "mailto:" + EMAIL + "?subject=Order request&body=" + encodeURIComponent(t);
    $("onote").textContent = "Your email app is opening. Press Send there to finish your request.";
  } else {
    $("onote").textContent = "Your order has not been sent. Copy the text below and send it to the shop.";
    $("ocopy").value = t;
    $("ocopy").hidden = false;
  }
}

// keep the basket up to date after going back or using another tab
window.addEventListener("pageshow", reloadBasket);
window.addEventListener("storage", reloadBasket);
function reloadBasket() {
  try {
    bag = JSON.parse(localStorage.getItem("jvBasket") || "[]").map(n => P.findIndex(x => x.n === n)).filter(i => i >= 0);
  } catch (e) {}
  drawBasket();
}

drawBasket();
