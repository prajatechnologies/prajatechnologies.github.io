/* ==========================================================================
   Praja Technologies — site script (no dependencies)
   ========================================================================== */

/* ---------- Configuration: edit these values ---------- */
const CONFIG = {
  /*
   * Form delivery uses FormSubmit (https://formsubmit.co) — free, no backend, no API key.
   * The first submission sends an activation email to this address; click "Activate" once.
   * After activation FormSubmit gives you a random alias — you can paste it here instead
   * of the email address to hide the email from the page source.
   */
  formEndpoint: 'https://formsubmit.co/ajax/infoprajatechnologies@gmail.com',
  email: 'infoprajatechnologies@gmail.com',
};

document.documentElement.classList.remove('no-js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header: scroll state + mobile menu ---------- */
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = header.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;
  menu.querySelectorAll('.m-link').forEach((a, i) => (a.style.transitionDelay = `${i * 40}ms`));

  const setOpen = (open) => {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    menu.inert = !open;
  };
  menu.inert = true;
  toggle.addEventListener('click', () => setOpen(!header.classList.contains('menu-open')));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
  menu.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
  window.addEventListener('resize', () => window.innerWidth >= 1024 && setOpen(false));
})();

/* ---------- Word-by-word heading reveal ---------- */
document.querySelectorAll('[data-split]').forEach((el) => {
  const base = parseFloat(el.dataset.delay || '0');
  const text = el.textContent.trim();
  el.textContent = '';
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  el.appendChild(sr);
  text.split(/\s+/).forEach((w, i, arr) => {
    const outer = document.createElement('span');
    outer.className = 'word';
    outer.setAttribute('aria-hidden', 'true');
    const inner = document.createElement('span');
    inner.textContent = w + (i < arr.length - 1 ? ' ' : '');
    inner.style.animationDelay = `${base + i * 0.06}s`;
    outer.appendChild(inner);
    el.appendChild(outer);
  });
});

/* Gradient headings: give each animated word the slice of the gradient it covers,
   because background-clip:text doesn't paint through animated child elements. */
const alignGradients = () => {
  document.querySelectorAll('.text-gradient[data-split], .text-gradient [data-split], [data-split].text-gradient').forEach((el) => {
    const box = el.getBoundingClientRect();
    el.querySelectorAll('.word > span').forEach((w) => {
      const r = w.parentElement.getBoundingClientRect();
      w.style.backgroundSize = `${box.width}px 100%`;
      w.style.backgroundPosition = `${box.left - r.left}px 0`;
    });
  });
};
alignGradients();
window.addEventListener('resize', alignGradients);
document.fonts && document.fonts.ready.then(alignGradients);

/* ---------- Scroll reveal ---------- */
(() => {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.transitionDelay = `${el.dataset.delay || 0}s`;
        el.classList.add('is-visible');
        // Remove the stagger delay afterwards so hover effects respond instantly.
        el.addEventListener('transitionend', () => (el.style.transitionDelay = ''), { once: true });
        io.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -60px 0px' },
  );
  items.forEach((el) => io.observe(el));
})();

/* ---------- Cursor spotlight on service cards ---------- */
document.querySelectorAll('.service-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

/* ---------- Founder photo fallback (monogram until real photo is added) ---------- */
document.querySelectorAll('.founder-photo img').forEach((img) => {
  const fail = () => img.parentElement.classList.add('no-photo');
  if (img.complete && img.naturalWidth === 0) fail();
  else img.addEventListener('error', fail);
});

/* ---------- Animated network background (hero) ---------- */
(() => {
  const canvas = document.getElementById('network');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, nodes = [], raf = 0, visible = true;
  const pointer = { x: -9999, y: -9999 };

  const build = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, Math.max(34, (w * h) / 14000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.8,
      c: Math.random() > 0.7,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const max = Math.min(170, Math.max(110, w / 9));
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < max) {
          ctx.strokeStyle = `rgba(110,140,255,${(1 - d / max) * 0.35})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
      if (pd < 180) {
        ctx.strokeStyle = `rgba(37,217,232,${(1 - pd / 180) * 0.55})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
    }
    for (const n of nodes) {
      ctx.fillStyle = n.c ? 'rgba(37,217,232,0.95)' : 'rgba(170,185,255,0.85)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const step = () => {
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -20) n.x = w + 20;
      if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20;
      if (n.y > h + 20) n.y = -20;
      const dx = n.x - pointer.x, dy = n.y - pointer.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0.1) {
        n.x += (dx / d) * 0.6;
        n.y += (dy / d) * 0.6;
      }
    }
    draw();
    raf = requestAnimationFrame(step);
  };

  const start = () => {
    cancelAnimationFrame(raf);
    if (reduceMotion) draw();
    else if (visible && !document.hidden) raf = requestAnimationFrame(step);
  };

  new ResizeObserver(() => { build(); start(); }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : cancelAnimationFrame(raf); }).observe(canvas);
  document.addEventListener('visibilitychange', start);
  window.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { pointer.x = pointer.y = -9999; });
})();

/* ---------- Forms: validation + submission ---------- */
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^\+?[0-9\s-]{10,15}$/;

const RULES = {
  contact: {
    name: (v) => (v.trim().length < 2 ? 'Please enter your full name.' : ''),
    email: (v) => (!emailRe.test(v.trim()) ? 'Please enter a valid email address.' : ''),
    phone: (v) => (v.trim() && !phoneRe.test(v.trim()) ? 'Please enter a valid phone number.' : ''),
    message: (v) =>
      v.trim().length < 10 ? 'Please tell us a little more (at least 10 characters).'
      : v.length > 3000 ? 'Please keep your message under 3000 characters.' : '',
  },
  internship: {
    fullName: (v) => (v.trim().length < 2 ? 'Please enter your full name.' : ''),
    email: (v) => (!emailRe.test(v.trim()) ? 'Please enter a valid email address.' : ''),
    phone: (v) => (!phoneRe.test(v.trim()) ? 'Please enter a valid mobile number.' : ''),
    city: (v) => (v.trim().length < 2 ? 'Please enter your city.' : ''),
    education: (v) => (!v ? 'Please select your current education.' : ''),
    institution: (v) => (v.trim().length < 2 ? 'Please enter your college or institution.' : ''),
    program: (v) => (!v ? 'Please choose a program.' : ''),
    mode: (v) => (!v ? 'Please choose a preferred mode.' : ''),
    portfolio: (v) => (v.trim() && !/^https?:\/\/\S+\.\S+/.test(v.trim()) ? 'Please enter a full link starting with https://' : ''),
    motivation: (v) =>
      v.trim().length < 20 ? 'Please write at least 20 characters.'
      : v.length > 2000 ? 'Please keep this under 2000 characters.' : '',
    consent: (_v, el) => (!el.checked ? 'Please confirm so we can contact you about your application.' : ''),
  },
};

const MESSAGES = {
  contact: {
    subject: (d) => `New website enquiry from ${d.name}${d.service ? ' — ' + d.service : ''}`,
    success: 'Thank you! Your message has been received. We will get back to you shortly.',
  },
  internship: {
    subject: (d) => `Internship application: ${d.fullName} — ${d.program}`,
    success: 'Application received! Our team will contact you soon about the next steps.',
  },
};

function setError(field, msg) {
  const err = document.getElementById(`${field.id}-error`);
  if (msg) {
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', `${field.id}-error`);
  } else {
    field.removeAttribute('aria-invalid');
    const hint = document.getElementById(`${field.id}-hint`);
    hint ? field.setAttribute('aria-describedby', hint.id) : field.removeAttribute('aria-describedby');
  }
  if (err) err.textContent = msg;
}

document.querySelectorAll('form[data-form]').forEach((form) => {
  const type = form.dataset.form;
  const rules = RULES[type];
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const buttonHTML = button.innerHTML;

  // Clear a field's error as soon as the visitor edits it.
  Object.keys(rules).forEach((name) => {
    const el = form.elements[name];
    el && el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => setError(el, ''));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.className = 'form-status';

    let firstInvalid = null;
    Object.entries(rules).forEach(([name, check]) => {
      const el = form.elements[name];
      if (!el) return;
      const msg = check(el.value, el);
      setError(el, msg);
      if (msg && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Honeypot: real visitors never fill this.
    if (form.elements._honey && form.elements._honey.value) {
      status.className = 'form-status success';
      status.textContent = MESSAGES[type].success;
      form.reset();
      return;
    }

    // Build a readable payload using visible labels for select values.
    const data = {};
    new FormData(form).forEach((value, key) => {
      if (key.startsWith('_')) return;
      const el = form.elements[key];
      data[key] = el && el.tagName === 'SELECT' && el.selectedIndex > 0 ? el.options[el.selectedIndex].text : value;
    });
    if (type === 'internship') data.consent = 'Yes';

    const payload = {
      ...data,
      _subject: MESSAGES[type].subject(data),
      _template: 'table',
      _captcha: 'false',
      _replyto: data.email,
      _autoresponse:
        type === 'internship'
          ? 'Thank you for applying to Praja Technologies. We have received your application and will contact you soon about the next steps.'
          : 'Thank you for contacting Praja Technologies. We have received your message and will get back to you shortly.',
    };

    button.disabled = true;
    button.innerHTML = '<span class="spinner" aria-hidden="true"></span> Sending…';
    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || String(body.success) === 'false') throw new Error(body.message || 'Request failed');
      status.className = 'form-status success';
      status.textContent = MESSAGES[type].success;
      form.reset();
    } catch {
      status.className = 'form-status error';
      status.innerHTML = `We could not send your message right now. Please try again, or email us at <a href="mailto:${CONFIG.email}" style="text-decoration:underline">${CONFIG.email}</a>.`;
    } finally {
      button.disabled = false;
      button.innerHTML = buttonHTML;
    }
  });
});

/* ---------- Preselect service on the contact form from ?service= ---------- */
(() => {
  const select = document.getElementById('service');
  const preset = new URLSearchParams(location.search).get('service');
  if (select && preset && [...select.options].some((o) => o.value === preset)) select.value = preset;
})();
