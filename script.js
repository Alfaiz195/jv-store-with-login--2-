// To add a photo, put its file name in img, for example img:"ring1.jpg"

const C = ["All", "Rings", "Earrings", "Bracelets"];
const R = [
  ["Any price", 0, 1e9],
  ["Under ₹10,000", 1, 9999],
  ["₹10,000 to ₹14,999", 10000, 14999],
  ["₹15,000 to ₹20,000", 15000, 20000],
  ["Above ₹20,000", 20001, 1e9]
];
let cat = "All",
  range = 0;

function draw() {
  $("cats").innerHTML = C.map(c => `<button class="${c==cat?"on":""}" onclick="cat='${c}';draw()">${c}</button>`).join("");
  $("prices").innerHTML = R.map((r, i) => `<button class="${i==range?"on":""}" onclick="range=${i};draw()">${r[0]}</button>`).join("");
  const list = P.filter(x => (cat == "All" || x.c == cat) && (range == 0 || (x.p >= R[range][1] && x.p <= R[range][2])));
  $("grid").innerHTML = list.map(x => `<article>
   <a class="pic" href="product.html?id=${P.indexOf(x)}" aria-label="${x.n}">${x.img?`<img src="${x.img}" alt="${x.n}">`:`<div class="gem" style="background:${x.g}"></div>`}</a>
   <p class="cat">${x.c}</p><h3><a href="product.html?id=${P.indexOf(x)}">${x.n}</a></h3><p>${D[x.n]||""}<br>925 sterling silver</p><strong>${money(x.p)}</strong>
   <button class="add" onclick="changeQty(${P.indexOf(x)},1)">Add to bag</button>
   ${WHATSAPP?`<a href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent("I am interested in "+x.n)}" target="_blank" rel="noopener">Enquire</a>`:""}
  </article>`).join("") || "<p>No items in this range. Choose another price.</p>";
  drawBasket();
}

function send(e) {
  e.preventDefault();
  const t = `Name: ${$("fn").value}\nEmail: ${$("fe").value}\nPhone: ${$("fp").value}\nInterested in: ${$("fs").value}\n${$("fm").value}`;
  if (WHATSAPP) window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t), "_blank");
  else if (EMAIL) location.href = "mailto:" + EMAIL + "?subject=Website enquiry&body=" + encodeURIComponent(t);
  else $("note").textContent = "The message was not sent. Contact details have not been added yet.";
}
draw();
$("info").textContent = [EMAIL && "Email: " + EMAIL, WHATSAPP && "WhatsApp: +" + WHATSAPP].filter(Boolean).join(" | ");


if (ADDRESS) {
  $("faddr").textContent = ADDRESS;
  $("map").src = "https://maps.google.com/maps?q=" + encodeURIComponent(ADDRESS) + "&output=embed";
}
if (EMAIL) $("fmail").textContent = EMAIL;
if (WHATSAPP) $("fphone").textContent = "+" + WHATSAPP;
$("social").innerHTML = [
  ["Instagram", INSTAGRAM],
  ["Facebook", FACEBOOK]
].filter(a => a[1]).map(a => `<a href="${a[1]}" target="_blank" rel="noopener">${a[0]}</a>`).join(" ");
$("yr").textContent = new Date().getFullYear();

// ===== MENU: cream bar after scrolling, underline on the current section =====
function updateMenu() {
  $("bar").classList.toggle("solid", window.scrollY > 40);
  let current = "home";
  ["story", "shop", "stories", "services", "contact"].forEach(id => {
    if ($(id).getBoundingClientRect().top < 160) current = id;
  });
  document.querySelectorAll("#bar .menu a").forEach(a =>
    a.classList.toggle("active", a.hash === "#" + current));
}
window.addEventListener("scroll", updateMenu);
updateMenu();
