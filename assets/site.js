'use strict';

// Год в футере
document.querySelectorAll('[data-year]').forEach(x => x.textContent = new Date().getFullYear());

// Мобильное меню
const mb = document.getElementById('menuBtn'), nl = document.getElementById('navLinks');
if (mb && nl) {
  mb.addEventListener('click', () => {
    const open = nl.classList.toggle('open');
    mb.textContent = open ? '✕' : '☰';
    mb.setAttribute('aria-expanded', String(open));
  });
  nl.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
      nl.classList.remove('open');
      mb.textContent = '☰';
      mb.setAttribute('aria-expanded', 'false');
    }
  });
}

// Калькулятор
const calcForm = document.getElementById('calcForm');
if (calcForm) {
  const rates = {
    ac:         { min: 120, max: 250, unit: 'бр.', label: 'Брой климатици' },
    service:    { min: 50,  max: 100, unit: 'бр.', label: 'Брой / визити' },
    vent:       { min: 30,  max: 55,  unit: 'м²',  label: 'Площ, м²' },
    insulation: { min: 18,  max: 32,  unit: 'м²',  label: 'Площ, м²' },
    roof:       { min: 30,  max: 55,  unit: 'м²',  label: 'Площ, м²' },
    waterproof: { min: 25,  max: 45,  unit: 'м²',  label: 'Площ, м²' }
  };
  const svcSel = document.getElementById('service');
  const areaEl = document.getElementById('area');
  const areaLabel = document.getElementById('areaLabel');
  const matEl = document.getElementById('material');
  const accEl = document.getElementById('access');
  const estVal = document.getElementById('estimateValue');

  function calc() {
    const r = rates[svcSel.value] || rates.ac;
    const a = Math.max(1, Number(areaEl.value) || 1);
    const m = Number(matEl.value) || 1;
    const x = Number(accEl.value) || 1;
    const low = Math.round(a * r.min * m * x);
    const high = Math.round(a * r.max * m * x);
    estVal.textContent = 'от ' + low + ' до ' + high + ' €';
    return { low, high, unit: r.unit };
  }
  function syncLbl() {
    const r = rates[svcSel.value] || rates.ac;
    areaLabel.textContent = r.label;
  }
  svcSel.addEventListener('change', () => { syncLbl(); calc(); });
  [areaEl, matEl, accEl].forEach(el => el.addEventListener('input', calc));
  syncLbl(); calc();

  calcForm.addEventListener('submit', e => {
    e.preventDefault();
    const r = calc();
    const msg = `Здравейте! Искам оферта.\nУслуга: ${svcSel.options[svcSel.selectedIndex].text}\nКоличество: ${areaEl.value} ${r.unit}\nНаселено място: ${document.getElementById('city').value}\nИме: ${document.getElementById('clientName').value}\nОценка: от ${r.low} до ${r.high} €`;
    window.open('https://wa.me/359878653217?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
}

// Форма на странице контактов
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const msg = `Здравейте! Запитване.\nИме: ${document.getElementById('contactName').value}\nГрад: ${document.getElementById('contactCity').value}\nУслуга: ${document.getElementById('contactService').value}\nОписание: ${document.getElementById('contactMessage').value}`;
    window.open('https://wa.me/359878653217?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
}

// Счётчики
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || '0', 10);
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / 1600, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(tick);
    counterObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

// Reveal on scroll
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('visible'); revealObs.unobserve(en.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// 3D tilt на карточках
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - .5) * 8;
    const y = ((e.clientY - r.top) / r.height - .5) * -8;
    card.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// Фильтр портфолио
const tabs = document.getElementById('portfolioTabs');
if (tabs) {
  tabs.addEventListener('click', e => {
    const btn = e.target.closest('button'); if (!btn) return;
    tabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('#portfolioGrid .portfolio-item').forEach(item => {
      item.classList.toggle('hidden', f !== 'all' && item.dataset.cat !== f);
    });
  });
}

// Замена отсутствующих имён картинок на klimatizacia.webp
document.querySelectorAll('img').forEach(function(img) {
  const src = img.getAttribute('src') || '';
  if (/klimatizacia-(interior|outdoor)|cassette/.test(src)) {
    img.src = 'assets/klimatizacia.webp';
  }
});
