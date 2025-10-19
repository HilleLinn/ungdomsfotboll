// ============ Konfigurerbara data (byt till dina egna) ============
const STATS = { spelare: 1200, passPerManad: 85, cuperPerAr: 14 };

const UPCOMING_EVENTS = [
  { title: "Sommarcupen", ages: "7–11 år", date: "2026-06-14", place: "Strandvallen", format: "5v5 & 7v7", cta: "Anmäl lag" },
  { title: "Höst Trophy", ages: "10–13 år", date: "2025-10-31", place: "Östermalms IP", format: "7v7", cta: "Läs mer" },
  { title: "Vintercupen", ages: "12–16 år", date: "2026-01-17", place: "Baltiska Hallen", format: "5v5", cta: "Intresseanmälan" }
];

const NEWS = [
  { title: "Nya träningstider publicerade", text: "Från och med november kör vi måndagar och onsdagar 18:00.", date: "2025-10-20" },
  { title: "Målvaktsskola vecka 44", text: "Specialpass för 10–14 år. Begränsat antal platser.", date: "2025-10-25" },
  { title: "Fair Play-diplom till F13", text: "Stort grattis till laget som prisades i helgen!", date: "2025-10-12" }
];

// ============ Hjälpfunktioner ============
const qs = (sel, el = document) => el.querySelector(sel);

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("sv-SE", { year: "numeric", month: "short", day: "numeric" });
}

// ============ Render ============
function renderStats() {
  qs('#stat-spelare').textContent = STATS.spelare.toLocaleString('sv-SE');
  qs('#stat-pass').textContent = STATS.passPerManad.toLocaleString('sv-SE');
  qs('#stat-cuper').textContent = STATS.cuperPerAr.toString();
}

function renderEvents() {
  const wrap = qs('#event-list');
  wrap.innerHTML = '';
  UPCOMING_EVENTS.sort((a,b) => new Date(a.date) - new Date(b.date)).forEach(ev => {
    const card = document.createElement('article');
    card.className = 'card event';
    card.innerHTML = `
      <div class="chip">${ev.ages}</div>
      <h3>${ev.title}</h3>
      <p>${formatDate(ev.date)} • ${ev.place}</p>
      <p class="lead">${ev.format}</p>
      <button class="btn" data-cta="${ev.title}">${ev.cta || 'Läs mer'}</button>
    `;
    wrap.appendChild(card);
  });
  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cta]');
    if (btn) {
      alert(`Intresse för: ${btn.dataset.cta}. Gå till Kontakt så hör vi av oss!`);
      location.hash = '#kontakt';
    }
  });
}

function renderNews() {
  const wrap = qs('#news-list');
  wrap.innerHTML = '';
  NEWS.sort((a,b) => new Date(b.date) - new Date(a.date)).forEach(n => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <h3>${n.title}</h3>
      <p class="lead">${n.text}</p>
      <p style="color:#b9c0da">${formatDate(n.date)}</p>
    `;
    wrap.appendChild(card);
  });
}

// ============ Kontaktformulär ============
function handleContact() {
  const form = qs('#contact-form');
  const out = qs('#contact-result');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    out.textContent = `Tack ${data.name}! Vi kontaktar dig på ${data.email}.`;
    form.reset();
  });
}

// ============ Navigation ============
function setupMenu() {
  const btn = qs('.menu-toggle');
  const menu = qs('#menu');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

// ============ Fotår ============
function setYear() {
  const y = qs('#year');
  if (y) y.textContent = new Date().getFullYear();
}

// ============ Init ============
window.addEventListener('DOMContentLoaded', () => {
  renderStats();
  renderEvents();
  renderNews();
  handleContact();
  setupMenu();
  setYear();
});
