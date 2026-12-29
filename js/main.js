const $ = (s) => document.querySelector(s),
  $$ = (s) => document.querySelectorAll(s);
const links = (g, d) =>
  [
    [g, "GitHub"],
    [d, "Démo"],
  ]
    .map(([u, t]) =>
      u
        ? `<a class="btn" href="${u}" target="_blank" rel="noopener">${t}</a>`
        : `<span>${t} : bientôt</span>`,
    )
    .join("");
const tags = (a) =>
  `<span class="tags">${a.map((t) => `<span>${t}</span>`).join("")}</span>`;

$("#skills").innerHTML = SKILLS.map(
  ([n, i, l]) =>
    `<article class="glass card tilt"><i class="${i}"></i><h3>${n}</h3>${tags(l)}</article>`,
).join("");

const modal = document.body.appendChild(document.createElement("dialog"));
function show(filter) {
  $("#cards").innerHTML = "";
  PROJECTS.filter((p) => filter === "Tous" || p.type === filter).forEach(
    (p) => {
      const card = document.createElement("button");
      card.className = "glass card project tilt";
      const visual = p.image
        ? `<img class="img" src="${p.image}" alt="" style="width:100%;object-fit:cover">`
        : `<div class="img">${p.icon}</div>`;
      card.innerHTML = `${visual}<div><h3>${p.name}</h3><p>${p.desc}</p>${tags(p.tech)}</div>`;
      card.onclick = () => {
        modal.innerHTML = `<h3>${p.name}</h3><p>${p.desc}</p>${tags(p.tech)}<div class="row">${links(p.github, p.demo)}<button class="btn ghost">Fermer</button></div>`;
        modal.querySelector("button").onclick = () => modal.close();
        modal.showModal();
      };
      $("#cards").append(card);
    },
  );
}
["Tous", "Web", "Bureau"].forEach((f, i) => {
  const b = document.createElement("button");
  b.className = "btn ghost" + (i ? "" : " active");
  b.textContent = f;
  b.onclick = () => {
    $$("#filters button").forEach((x) => x.classList.toggle("active", x === b));
    show(f);
    window.ScrollTrigger?.refresh();
  };
  $("#filters").append(b);
});
show("Tous");

$$(".social").forEach(
  (el) =>
    (el.innerHTML = Object.entries(SOCIAL)
      .map(
        ([k, u]) =>
          `<a ${u ? `href="${u}" target="_blank" rel="noopener"` : ""} aria-label="${k}"><i class="fa-brands fa-${k}"></i></a>`,
      )
      .join("")),
);
$("#year").textContent = new Date().getFullYear();
const menu = $("#menu"),
  burger = $("#burger");
const toggle = (open) => {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
};
burger.onclick = () => toggle(!menu.classList.contains("open"));
menu.onclick = (e) => e.target.tagName === "A" && toggle(false);
addEventListener(
  "scroll",
  () => $("#nav").classList.toggle("scrolled", scrollY > 40),
  { passive: true },
);
