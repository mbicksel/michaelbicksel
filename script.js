/* Shared script. The NAV and FOOTER live here, so edit them once and every page updates. */

const NAV = [
  ["index.html",    "Home"],
  ["academic.html", "Other Projects"],
  ["media.html",    "Media"],
  ["contact.html",  "Contact"]
];

const page = location.pathname.split("/").pop() || "index.html";

document.getElementById("site-header").outerHTML =
  '<header class="nav"><div class="wrap">' +
  '<a class="logo" href="index.html"><span class="mark"></span>Michael Bicksel</a><nav>' +
  NAV.map(([href, label]) =>
    '<a href="' + href + '"' + (href === page ? ' class="active"' : '') + '>' + label + '</a>').join("") +
  '</nav></div><div class="progress" id="progress"></div></header>';

document.getElementById("site-footer").outerHTML =
  '<footer><div class="wrap"><div><div class="fname">Michael Bicksel</div>' +
  '<div>&copy; ' + new Date().getFullYear() + ' &middot; Views are my own.</div></div><div>' +
  NAV.map(([href, label]) => '<a href="' + href + '">' + label + '</a>').join("") +
  '</div></div></footer>';

// scroll progress bar
const bar = document.getElementById("progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100) + "%";
}, { passive: true });

// typed tagline (only on pages that have #typed)
const el = document.getElementById("typed");
if (el) {
  // EDIT THESE LINES to change the rotating tagline
  const lines = [
    "Contributor, Young Voices",
    "Managing Editor, The Chicago Thinker",
    "National Moot Court Champion",
    "Former Econ and Regulatory Policy @ Heritage"
  ];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = lines[0]; }
  else {
    let l = 0, c = 0, del = false;
    (function tick() {
      const s = lines[l];
      el.textContent = s.slice(0, c);
      if (!del && c < s.length) { c++; setTimeout(tick, 50); }
      else if (!del) { del = true; setTimeout(tick, 1800); }
      else if (c > 0) { c--; setTimeout(tick, 22); }
      else { del = false; l = (l + 1) % lines.length; setTimeout(tick, 300); }
    })();
  }
}

// scroll reveal, staggered within each grid
document.querySelectorAll(".grid, .timeline, .logos").forEach(g =>
  [...g.children].forEach((c, i) => { c.style.transitionDelay = Math.min(i, 6) * 90 + "ms"; }));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .06 });
document.querySelectorAll(".reveal").forEach(n => io.observe(n));

// count-up numbers: <span class="count" data-to="1000" data-dec="0" data-prefix="~" data-suffix="K">
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  cio.unobserve(e.target);
  const n = e.target, to = parseFloat(n.dataset.to), dec = +(n.dataset.dec || 0);
  const pre = n.dataset.prefix || "", suf = n.dataset.suffix || "";
  const t0 = performance.now(), dur = 1500;
  (function step(t) {
    const p = Math.min((t - t0) / dur, 1), v = to * (1 - Math.pow(1 - p, 3));
    n.textContent = pre + v.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: .5 });
document.querySelectorAll(".count").forEach(n => cio.observe(n));

// YouTube: click-to-play embeds. Usage: <button class="yt" data-id="VIDEO_ID" data-title="Title"></button>
document.querySelectorAll(".yt").forEach(b => {
  const id = b.dataset.id;
  b.style.backgroundImage = "url(https://i.ytimg.com/vi/" + id + "/hqdefault.jpg)";
  b.setAttribute("aria-label", "Play video: " + (b.dataset.title || ""));
  b.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin"; // YouTube requires this (avoids error 153)
    f.title = b.dataset.title || "Video";
    b.replaceWith(f);
  });
});

// Cloudflare Web Analytics (visit counts: Cloudflare dashboard > Analytics & Logs > Web Analytics)
(function () {
  const s = document.createElement("script");
  s.type = "module";
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.dataset.cfBeacon = '{"token": "20ebd7c89bd04a83965bb5eb7e5fbab0"}';
  document.head.appendChild(s);
})();
