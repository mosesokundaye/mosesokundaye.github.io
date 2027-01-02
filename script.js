// ADD YOUR DETAILS BETWEEN THE QUOTES
const EMAIL = "";
const LINKEDIN = "";   // full address, starting with https://
const ORCID = "";      // full address, starting with https://

const box = document.getElementById("contacts");
if (box) {
  const add = (label, text, href) => {
    const a = document.createElement("a");
    a.className = "card";
    a.href = href;
    const h = document.createElement("h3"); h.textContent = label;
    const p = document.createElement("p"); p.textContent = text;
    a.append(h, p);
    box.append(a);
    document.getElementById("nocontact").hidden = true;
  };
  if (EMAIL) {
    add("Email", EMAIL, "mailto:" + EMAIL);
    const b = document.createElement("button");
    b.className = "btn"; b.textContent = "Copy email address";
    b.onclick = () => navigator.clipboard.writeText(EMAIL).then(() => b.textContent = "Copied");
    box.after(b);
  }
  if (LINKEDIN) add("LinkedIn", "View my profile", LINKEDIN);
  if (ORCID) add("ORCID", "View my research record", ORCID);
}

const menu = document.querySelector(".menu"), nav = document.getElementById("nav");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));

const bar = document.querySelector(".progress");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
}, { passive: true });

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("anim");
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(el => seen.observe(el));
}

document.querySelectorAll(".filters button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
  document.querySelectorAll(".pub").forEach(r => r.hidden = b.dataset.f !== "all" && r.dataset.type !== b.dataset.f);
});
