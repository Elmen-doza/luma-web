/**
 * LUMA Rehabilitación Integral — Main JavaScript
 */

// ── Header scroll effect ─────────────────────────────────────
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ── Mobile menu toggle ───────────────────────────────────────
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    const isOpen = mainNav.classList.contains('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    // Animate bars
    const bars = menuToggle.querySelectorAll('span');
    if (isOpen) {
      bars[0].style.transform = 'translateY(7px) rotate(45deg)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    }
  });

  // Mobile dropdown toggles
  document.querySelectorAll('.nav-item .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        const navItem = link.closest('.nav-item');
        if (navItem.querySelector('.dropdown-menu')) {
          e.preventDefault();
          navItem.classList.toggle('open');
        }
      }
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) {
      mainNav.classList.remove('open');
      const bars = menuToggle.querySelectorAll('span');
      bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    }
  });
}

// ── Scroll fade-in observer ──────────────────────────────────
const fadeEls = document.querySelectorAll('.fade-up');
if (fadeEls.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  fadeEls.forEach(el => observer.observe(el));
}

// ── Interactive calendar (demo widget) ──────────────────────
(function initCalendar() {
  const grid = document.getElementById('calDays');
  const monthLabel = document.getElementById('calMonth');
  const prevBtn = document.getElementById('calPrev');
  const nextBtn = document.getElementById('calNext');
  if (!grid) return;

  const months = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  let current = new Date();
  let selectedDay = null;

  function render() {
    const y = current.getFullYear();
    const m = current.getMonth();
    monthLabel.textContent = `${months[m]} ${y}`;
    grid.innerHTML = '';
    const firstDay = new Date(y, m, 1).getDay(); // 0=Sun
    const daysCount = new Date(y, m + 1, 0).getDate();
    const today = new Date();

    // Empty cells
    for (let i = 0; i < firstDay; i++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day empty';
      grid.appendChild(cell);
    }

    for (let d = 1; d <= daysCount; d++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day';
      cell.textContent = d;
      const isPast = new Date(y, m, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const isWeekend = new Date(y, m, d).getDay() === 0 || new Date(y, m, d).getDay() === 6;
      if (isPast || isWeekend) { cell.classList.add('unavailable'); }
      if (y === today.getFullYear() && m === today.getMonth() && d === today.getDate()) {
        cell.classList.add('today');
      }
      if (selectedDay && selectedDay.d === d && selectedDay.m === m && selectedDay.y === y) {
        cell.classList.add('selected');
      }
      if (!isPast && !isWeekend) {
        cell.addEventListener('click', () => {
          selectedDay = { d, m, y };
          render();
          showTimeSlots();
        });
      }
      grid.appendChild(cell);
    }
  }

  function showTimeSlots() {
    const wrap = document.getElementById('timeSlotsWrap');
    if (!wrap) return;
    wrap.style.display = 'grid';
    // mark one as selected for demo
    const slots = wrap.querySelectorAll('.time-slot');
    slots.forEach(s => s.classList.remove('selected'));
    slots[1].classList.add('selected');
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { current.setMonth(current.getMonth() - 1); render(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { current.setMonth(current.getMonth() + 1); render(); });

  // time slot clicks
  document.querySelectorAll('.time-slot').forEach(slot => {
    slot.addEventListener('click', () => {
      document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
    });
  });

  render();
})();

// ── Smooth CTA scroll ────────────────────────────────────────
document.querySelectorAll('[data-scroll]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const target = document.querySelector(btn.dataset.scroll);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
