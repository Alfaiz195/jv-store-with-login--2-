// ===== PRODUCT PAGE =====
const id = Number(new URLSearchParams(location.search).get("id"));
const item = P[id] || P[0];
const photos = [item.img, ...(item.more || [])].filter(Boolean);
let shown = 0;

function show(n) {
  shown = (n + photos.length) % (photos.length || 1);
  $("big").innerHTML = photos.length
    ? `<img src="${photos[shown]}" alt="${item.n}">`
    : `<div class="gem" style="background:${item.g}"></div>`;
  document.querySelectorAll("#thumbs button").forEach((b, i) => b.classList.toggle("on", i === shown));
}

document.title = item.n + " | JV Jewellers";
$("name").textContent = item.n;
$("price").textContent = money(item.p);
$("desc").textContent = D[item.n] || "";
$("list").innerHTML = (item.details || ["925 sterling silver"]).map(t => `<li>${t}</li>`).join("");
$("sizebox").hidden = item.c !== "Rings";
$("size").value = savedSize(item.n);
$("thumbs").innerHTML = photos.map((p, i) => `<button onclick="show(${i})" aria-label="Photo ${i + 1}"><img src="${p}" alt=""></button>`).join("");
$("prev").hidden = $("next").hidden = photos.length < 2;
$("prev").onclick = () => show(shown - 1);
$("next").onclick = () => show(shown + 1);

$("buy").onclick = () => {
  if (item.c === "Rings") {
    if (!$("size").value.trim()) {
      $("added").textContent = "Please type your ring size first.";
      $("size").focus();
      return;
    }
    try {
      const sizes = JSON.parse(localStorage.getItem("jvSizes") || "{}");
      sizes[item.n] = $("size").value.trim();
      localStorage.setItem("jvSizes", JSON.stringify(sizes));
    } catch (e) {}
  }
  changeQty(P.indexOf(item), 1);
  $("added").innerHTML = 'Added. <a href="basket.html">View basket</a>';
};

show(0);
