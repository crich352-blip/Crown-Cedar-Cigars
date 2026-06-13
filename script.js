// Crown & Cedar Cigars — shared interactions

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Age verification gate ---------- */
  const gate = document.getElementById('age-gate');
  if (gate) {
    if (sessionStorage.getItem('cc-age-verified') === 'true') {
      gate.classList.add('hidden');
    } else {
      const enter = document.getElementById('age-enter');
      const leave = document.getElementById('age-leave');
      if (enter) enter.addEventListener('click', () => {
        sessionStorage.setItem('cc-age-verified', 'true');
        gate.classList.add('hidden');
      });
      if (leave) leave.addEventListener('click', () => {
        window.location.href = 'https://www.google.com';
      });
    }
  }

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll);

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ---------- Floating embers ---------- */
  const embers = document.querySelector('.embers');
  if (embers && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 16; i++) {
      const s = document.createElement('span');
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDelay = (Math.random() * 14) + 's';
      s.style.animationDuration = (10 + Math.random() * 8) + 's';
      s.style.opacity = (0.3 + Math.random() * 0.4).toFixed(2);
      embers.appendChild(s);
    }
  }

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.accordion-item').forEach(item => {
    const btn = item.querySelector('button');
    const panel = item.querySelector('.accordion-panel');
    btn.addEventListener('click', () => {
      const isOpen = item.getAttribute('aria-expanded') === 'true';
      // close siblings
      item.parentElement.querySelectorAll('.accordion-item').forEach(other => {
        if (other !== item) {
          other.setAttribute('aria-expanded', 'false');
          other.querySelector('.accordion-panel').style.maxHeight = null;
        }
      });
      item.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + 'px';
    });
  });

  /* ---------- Newsletter / contact form ---------- */
  const form = document.getElementById('join-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.getElementById('join-note');
      const emailField = form.querySelector('input[type="email"]');
      if (emailField && !emailField.value.includes('@')) {
        note.textContent = 'Please enter a valid email address.';
        note.classList.remove('success');
        return;
      }
      note.textContent = 'Welcome to the Crown. Check your inbox for a confirmation.';
      note.classList.add('success');
      form.reset();
    });
  }
});
