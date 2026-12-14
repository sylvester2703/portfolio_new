const body = document.body;
const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.getElementById('menuToggle');
const navLinkContainer = document.getElementById('navLinks');
const scrollTopButton = document.getElementById('scrollTop');
const roleText = document.querySelector('.hero-role');
const certificateGrid = document.getElementById('certificateGrid');
const categoryButtons = document.querySelectorAll('.category-btn');
const certificateSearch = document.getElementById('certificateSearch');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');
const statNumbers = document.querySelectorAll('.stat-number');
const sections = document.querySelectorAll('main section[id]');

const roles = [
  'Data Analyst',
  'Business Intelligence Enthusiast',
  'Python Developer',
  'Power BI Developer',
  'SQL Developer'
];
let roleIndex = 0;

const certificates = [
  {
    title: 'Tata iQ GenAI Powered Data Analytics',
    org: 'Forage',
    year: '2025',
    category: 'Job Simulations',
    file: 'GenAI Powered Data Analytics Job Simulation.pdf',
    type: 'pdf',
    featured: true
  },
  {
    title: 'Data Analytics Job Simulation',
    org: 'Forage',
    year: '2025',
    category: 'Job Simulations',
    file: 'Data Analytics Job Simulation.pdf',
    type: 'pdf',
    featured: true
  },
  {
    title: 'Sumago Internship Certificate',
    org: 'Sumago Infotech Pvt. Ltd.',
    year: '2025',
    category: 'Internships',
    file: 'Sumago Internship Certificate.jpeg',
    type: 'image',
    featured: true
  },
  {
    title: 'Pantech Solutions Internship',
    org: 'Pantech Solutions',
    year: '2025',
    category: 'Internships',
    file: 'Techdata - 2025.pdf',
    type: 'pdf',
    featured: true
  },
  {
    title: 'Python Internship Certificate',
    org: 'Internship Program',
    year: '2024',
    category: 'Internships',
    file: 'Internship Certificate - Python.jpg',
    type: 'image',
    featured: false
  },
  {
    title: 'Spoken Tutorial – Python',
    org: 'NPTEL',
    year: '2024',
    category: 'Programming',
    file: 'Spoken Tutorial - Python.png',
    type: 'image',
    featured: false
  },
  {
    title: 'Spoken Tutorial – JavaScript',
    org: 'NPTEL',
    year: '2024',
    category: 'Programming',
    file: 'Spoken Tutorial - JavaScript.jpg',
    type: 'image',
    featured: false
  },
  {
    title: 'Spoken Tutorial – Java',
    org: 'NPTEL',
    year: '2024',
    category: 'Programming',
    file: 'Spoken Tutorial - Java.pdf',
    type: 'pdf',
    featured: false
  },
  {
    title: 'Spoken Tutorial – RDBMS PostgreSQL',
    org: 'NPTEL',
    year: '2024',
    category: 'Programming',
    file: 'Spoken Tutorial - RDBMS PostgreSQL.pdf',
    type: 'pdf',
    featured: false
  },
  {
    title: 'Adobe Unstop Certificate',
    org: 'Adobe',
    year: '2025',
    category: 'Competitions',
    file: 'Adobe Unstop Certificate.png',
    type: 'image',
    featured: false
  },
  {
    title: 'ACM Portfolio Challenge',
    org: 'ACM',
    year: '2025',
    category: 'Competitions',
    file: 'ACM Portfolio Challenge.png',
    type: 'image',
    featured: false
  },
  {
    title: 'MATPO Aptitude Idol 2025',
    org: 'MATPO',
    year: '2025',
    category: 'Competitions',
    file: 'MATPO Aptitude Idol - 2025.png',
    type: 'image',
    featured: false
  },
  {
    title: 'Poster Making Competition',
    org: 'PESMCOE',
    year: '2025',
    category: 'Competitions',
    file: 'Poster Making Competition PESMCOE.jpg',
    type: 'image',
    featured: false
  },
  {
    title: 'Viksit Bharat Essay',
    org: 'Viksit Bharat',
    year: '2025',
    category: 'Competitions',
    file: 'Viksit Bharat Essay - 2025.png',
    type: 'image',
    featured: false
  },
  {
    title: 'Viksit Bharat Quiz',
    org: 'Viksit Bharat',
    year: '2026',
    category: 'Competitions',
    file: 'Viksit Bharat Quiz - 2026.jpg',
    type: 'image',
    featured: false
  },
  {
    title: 'GDGC Certificate',
    org: 'GDGC',
    year: '2025',
    category: 'Leadership & Participation',
    file: 'GDGC Certificate.png',
    type: 'image',
    featured: false
  },
  {
    title: 'Spandan Committee Member',
    org: 'Spandan',
    year: '2025',
    category: 'Leadership & Participation',
    file: 'Spandan Committe - 2025.jpg',
    type: 'image',
    featured: false
  },
  {
    title: 'Spandan Theme Performance',
    org: 'Spandan',
    year: '2025',
    category: 'Leadership & Participation',
    file: 'Spandan Theme Performance - 2025.jpg',
    type: 'image',
    featured: false
  },
  {
    title: 'Tata Cruible Prelims',
    org: 'Tata',
    year: '2025',
    category: 'Competitions',
    file: 'Tata Cruible Prelims.pdf',
    type: 'pdf',
    featured: false
  }
];

function fadeInBody() {
  body.style.opacity = 0;
  body.style.transition = 'opacity 400ms ease';
  requestAnimationFrame(() => {
    body.style.opacity = 1;
  });
}

function toggleMenu() {
  const isOpen = navLinkContainer.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}

function closeMenu() {
  navLinkContainer.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

function setActiveLink() {
  const fromTop = window.scrollY + 120;
  sections.forEach(section => {
    const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
    if (!link) return;
    if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

function rotateRole() {
  if (!roleText) return;
  roleText.textContent = roles[roleIndex];
  roleIndex = (roleIndex + 1) % roles.length;
}

function createCertificateCard(cert) {
  const card = document.createElement('article');
  card.className = 'cert-card';
  card.dataset.category = cert.category;
  card.dataset.title = cert.title.toLowerCase();
  card.dataset.org = cert.org.toLowerCase();

  const thumb = document.createElement('div');
  thumb.className = 'cert-thumb';

  if (cert.type === 'image') {
    const img = document.createElement('img');
    img.src = cert.file;
    img.alt = cert.title;
    thumb.appendChild(img);
    card.addEventListener('click', () => openModal(cert));
  } else {
    const badge = document.createElement('div');
    badge.className = 'cert-pdf';
    badge.textContent = 'PDF';
    thumb.appendChild(badge);
  }

  const content = document.createElement('div');
  content.className = 'cert-card-content';
  content.innerHTML = `<h4>${cert.title}</h4><p>${cert.org}</p><div class="cert-card-meta"><span>${cert.category}</span><span>${cert.year}</span></div>`;

  const actions = document.createElement('div');
  actions.className = 'cert-card-actions';
  const viewLink = document.createElement('a');
  viewLink.href = cert.file;
  viewLink.target = '_blank';
  viewLink.rel = 'noopener';
  viewLink.textContent = cert.type === 'pdf' ? 'Open Certificate' : 'Preview Certificate';
  actions.appendChild(viewLink);
  content.appendChild(actions);

  card.appendChild(thumb);
  card.appendChild(content);
  return card;
}

function renderCertificates() {
  if (!certificateGrid) return;
  const query = certificateSearch.value.toLowerCase().trim();
  const activeCategory = document.querySelector('.category-btn.active')?.dataset.category || 'All';
  certificateGrid.innerHTML = '';

  const filtered = certificates
    .filter(cert => {
      const matchCategory = activeCategory === 'All' || cert.category === activeCategory;
      const matchQuery = cert.title.toLowerCase().includes(query) || cert.org.toLowerCase().includes(query) || cert.year.includes(query);
      return matchCategory && matchQuery;
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) return b.featured - a.featured;
      return b.year.localeCompare(a.year);
    });

  if (!filtered.length) {
    const notice = document.createElement('p');
    notice.textContent = 'No certificates matched your search. Try another filter.';
    notice.style.color = '#475569';
    certificateGrid.appendChild(notice);
    return;
  }

  filtered.forEach(cert => certificateGrid.appendChild(createCertificateCard(cert)));
}

function openModal(cert) {
  if (!imageModal || !modalImage || !modalCaption) return;
  modalImage.src = cert.file;
  modalImage.alt = cert.title;
  modalCaption.textContent = `${cert.title} • ${cert.org} • ${cert.year}`;
  imageModal.classList.add('open');
  imageModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  if (!imageModal) return;
  imageModal.classList.remove('open');
  imageModal.setAttribute('aria-hidden', 'true');
}

function handleScrollTop() {
  if (!scrollTopButton) return;
  scrollTopButton.style.display = window.scrollY > 400 ? 'grid' : 'none';
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function animateStats() {
  statNumbers.forEach(el => {
    if (el.dataset.animated) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      const target = Number(el.dataset.target);
      let current = 0;
      const step = Math.max(1, Math.floor(target / 30));
      const counter = () => {
        current += step;
        el.textContent = current > target ? String(target) : String(current);
        if (current < target) requestAnimationFrame(counter);
        else el.dataset.animated = 'true';
      };
      counter();
    }
  });
}

function initObservers() {
  const revealElements = document.querySelectorAll('section, .project-card, .cert-card, .timeline-card, .skill-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealElements.forEach(el => observer.observe(el));
}

let hasCountedThisPageLoad = false;

function animateNumber(element, target, duration = 800) {
  if (!element || isNaN(target)) return;
  const start = 0;
  const startTime = performance.now();
  const formatter = new Intl.NumberFormat('en-US');

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * easeProgress);
    element.textContent = formatter.format(current);
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = formatter.format(target);
    }
  }

  requestAnimationFrame(update);
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 3500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

async function initVisitorCounter() {
  if (hasCountedThisPageLoad) return;
  hasCountedThisPageLoad = true;

  const countEl = document.getElementById('visitorCount');
  if (!countEl) return;

  // Session deduplication: increment only on fresh session, read-only on subsequent views in same tab
  const sessionKey = 'sylvester_portfolio_session_counted';
  const hasSessionCounted = sessionStorage.getItem(sessionKey);
  const action = hasSessionCounted ? 'get' : 'hit';

  let count = null;

  // 1. Try local/Vercel serverless endpoint
  try {
    const res = await fetchWithTimeout(`/api/counter?action=${action}`, {
      headers: { 'Accept': 'application/json' }
    }, 2500);
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.count === 'number' && data.count > 0) {
        count = data.count;
      }
    }
  } catch (e) {
    // Expected fallback when running statically or offline
  }

  // 2. Primary cloud counter API (Abacus)
  if (count === null) {
    try {
      const endpoint = `https://abacus.jasoncameron.dev/${action}/sylvester-gard/portfolio`;
      const res = await fetchWithTimeout(endpoint, {
        headers: { 'Accept': 'application/json' }
      }, 3500);
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.value === 'number') {
          count = data.value;
        } else if (action === 'get') {
          // If key wasn't initialized yet when calling get, initialize with hit
          const retryRes = await fetchWithTimeout('https://abacus.jasoncameron.dev/hit/sylvester-gard/portfolio', {
            headers: { 'Accept': 'application/json' }
          }, 3500);
          if (retryRes.ok) {
            const retryData = await retryRes.json();
            if (retryData && typeof retryData.value === 'number') {
              count = retryData.value;
            }
          }
        }
      }
    } catch (e) {
      // Proceed to secondary fallback
    }
  }

  // 3. Secondary cloud counter API (CountAPI revival)
  if (count === null) {
    try {
      const endpoint = `https://countapi.mileshilliard.com/api/v1/${action}/sylvester-gard-portfolio`;
      const res = await fetchWithTimeout(endpoint, {
        headers: { 'Accept': 'application/json' }
      }, 3500);
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.value === 'number') {
          count = data.value;
        }
      }
    } catch (e) {
      // Fail gracefully
    }
  }

  // Update UI if count is available
  if (count !== null && count > 0) {
    sessionStorage.setItem(sessionKey, 'true');
    animateNumber(countEl, count);
  } else {
    // Graceful fallback if unavailable
    if (countEl.textContent === '—') {
      countEl.textContent = '1,200+';
    }
  }
}

function init() {
  fadeInBody();
  rotateRole();
  setInterval(rotateRole, 3200);
  renderCertificates();
  initObservers();
  setActiveLink();
  animateStats();
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => initVisitorCounter());
  } else {
    setTimeout(initVisitorCounter, 200);
  }
}

menuToggle?.addEventListener('click', toggleMenu);
navLinkContainer?.addEventListener('click', (event) => {
  if (event.target.classList.contains('nav-link')) closeMenu();
});
categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    renderCertificates();
  });
});
certificateSearch?.addEventListener('input', renderCertificates);
scrollTopButton?.addEventListener('click', scrollToTop);
modalClose?.addEventListener('click', closeModal);
imageModal?.addEventListener('click', (event) => {
  if (event.target === imageModal) closeModal();
});
window.addEventListener('scroll', () => {
  setActiveLink();
  handleScrollTop();
  animateStats();
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});
init();
