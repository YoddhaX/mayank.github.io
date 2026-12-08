const PROJECTS = [
  {
    id: 'boardflow-ai',
    title: 'BoardFlow AI',
    repo: 'YoddhaX/boardflow-ai',
    category: 'AI & ML',
    language: 'Python',
    tagline: 'Synchronized AI educational video annotation engine',
    description:
      'AI-powered educational video annotation system that converts teacher narration and question images into synchronized videos with animated handwriting, equations, highlights, and diagrams.',
    tech: ['Python', 'AI Vision', 'Video Synthesis', 'Animation'],
    githubUrl: 'https://github.com/YoddhaX/boardflow-ai',
    highlights: [
      'Converts narration + static question images into dynamic video lessons',
      'Synchronizes animated handwriting, mathematical equations, and highlights',
      'Built for automated, high-clarity educational content generation',
    ],
  },
  {
    id: 'healthcare-dashboard',
    title: 'Healthcare Intelligence',
    repo: 'YoddhaX/healthcare-dashboard',
    category: 'Data & Analytics',
    language: 'Python',
    tagline: 'Interactive patient analytics & billing intelligence',
    description:
      'An interactive Healthcare Intelligence Dashboard built with Streamlit, Pandas, and Plotly for patient analytics, billing insights, and healthcare data visualization.',
    tech: ['Python', 'Streamlit', 'Pandas', 'Plotly'],
    githubUrl: 'https://github.com/YoddhaX/healthcare-dashboard',
    liveUrl: 'https://healthcare-dashboard-eight-delta.vercel.app',
    highlights: [
      'Live interactive deployment on Vercel',
      'Patient demographics, admission trends & billing KPI visualizations',
      'Built with Plotly interactive charts & Pandas data pipelines',
    ],
  },
  {
    id: 'creditwise-loan',
    title: 'CreditWise Loan System',
    repo: 'YoddhaX/CreditWise-Loan-System',
    category: 'AI & ML',
    language: 'Jupyter Notebook',
    tagline: 'ML classification model for automated loan approvals',
    description:
      'An ML classification model for SecureTrust Bank that automates loan approval predictions (Approved vs. Rejected) using historical customer financial data.',
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'Classification ML'],
    githubUrl: 'https://github.com/YoddhaX/CreditWise-Loan-System',
    highlights: [
      'End-to-end feature engineering on customer financial history',
      'Binary classification pipeline for credit risk decisioning',
      'Evaluated for precision, recall, and interpretability',
    ],
  },
  {
    id: 'fastapi-blog-api',
    title: 'FastAPI Blog Engine',
    repo: 'YoddhaX/fastapi-blog-api',
    category: 'Full-Stack',
    language: 'Python',
    tagline: 'Production-grade REST API with JWT & PostgreSQL',
    description:
      'A Blog Management REST API built with FastAPI, PostgreSQL, SQLAlchemy, and JWT Authentication. Provides secure CRUD operations, pagination, search, and Swagger UI docs.',
    tech: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT Auth'],
    githubUrl: 'https://github.com/YoddhaX/fastapi-blog-api',
    highlights: [
      'JWT token authentication & role-protected CRUD endpoints',
      'PostgreSQL persistence via SQLAlchemy ORM',
      'Built-in pagination, search & interactive Swagger UI',
    ],
  },
  {
    id: 'chat-app',
    title: 'Real-Time Chat App',
    repo: 'YoddhaX/chat-app',
    category: 'Full-Stack',
    language: 'JavaScript',
    tagline: 'Full-stack bi-directional messaging with Socket.io',
    description:
      'Full Stack Real-Time Chat Application engineered with React, Node.js, MongoDB, and Socket.io for low-latency messaging.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    githubUrl: 'https://github.com/YoddhaX/chat-app',
    highlights: [
      'Instant bi-directional WebSocket communication via Socket.io',
      'Persistent message history backed by MongoDB',
      'Responsive React client with live connection state',
    ],
  },
  {
    id: 'react-admin-dashboard',
    title: 'React Admin Dashboard',
    repo: 'YoddhaX/react-admin-dashboard',
    category: 'Full-Stack',
    language: 'JavaScript',
    tagline: 'Modern SaaS admin console & connected accounts UI',
    description:
      'Modern React Admin Dashboard featuring sleek settings panels, Connected Accounts integration (Google, Facebook, X), and clean status management.',
    tech: ['React', 'JavaScript', 'UI Systems'],
    githubUrl: 'https://github.com/YoddhaX/react-admin-dashboard',
    liveUrl: 'https://react-admin-dashboard-navy-seven.vercel.app',
    highlights: [
      'Deployed live on Vercel with responsive layout',
      'Connected Accounts settings flow for Google, Facebook & X',
      'Modular component architecture with clean state transitions',
    ],
  },
  {
    id: 'task-tracker',
    title: 'Next.js Task Tracker',
    repo: 'YoddhaX/task-tracker',
    category: 'Full-Stack',
    language: 'JavaScript',
    tagline: 'Dynamic-routing task manager with local persistence',
    description:
      'A Next.js task tracker app with full CRUD operations, dynamic routing, localStorage persistence, and a responsive interface.',
    tech: ['Next.js', 'React', 'Dynamic Routing'],
    githubUrl: 'https://github.com/YoddhaX/task-tracker',
    liveUrl: 'https://task-tracker-nn97.vercel.app',
    highlights: [
      'Live Vercel deployment with instant client persistence',
      'Next.js dynamic routing for individual task views',
    ],
  },
  {
    id: 'mini-crm-dashboard',
    title: 'Mini CRM Dashboard',
    repo: 'YoddhaX/mini-crm-dashboard',
    category: 'Full-Stack',
    language: 'TypeScript',
    tagline: 'TypeScript CRM interface for pipeline tracking',
    description:
      'A strongly-typed Mini CRM Dashboard built in TypeScript for managing customer pipelines, status workflows, and operational metrics.',
    tech: ['TypeScript', 'React', 'Dashboard UI'],
    githubUrl: 'https://github.com/YoddhaX/mini-crm-dashboard',
    highlights: [
      'Type-safe data models and dashboard components',
      'Clean pipeline overview for client & deal management',
    ],
  },
  {
    id: 'diwali-sales-eda',
    title: 'Diwali Sales Analysis',
    repo: 'YoddhaX/Diwali_Sales_Analysis',
    category: 'Data & Analytics',
    language: 'Jupyter Notebook',
    tagline: 'Consumer purchasing & demographic EDA in Python',
    description:
      'Comprehensive Exploratory Data Analysis using Python and Pandas — data cleaning, customer segmentation, sales insights, and visualization to identify key purchasing trends.',
    tech: ['Python', 'Pandas', 'EDA', 'Visualization'],
    githubUrl: 'https://github.com/YoddhaX/Diwali_Sales_Analysis',
    highlights: [
      'Data cleaning & outlier handling on retail transaction datasets',
      'Demographic & category-level revenue breakdowns',
    ],
  },
  {
    id: 'amazon-prime-eda',
    title: 'Amazon Prime Content EDA',
    repo: 'YoddhaX/Amazon-Prime-TV-Shows-and-Movies-Exploratory-Data-Analysis-',
    category: 'Data & Analytics',
    language: 'Jupyter Notebook',
    tagline: 'Catalog trends, ratings & global diversity analysis',
    description:
      'End-to-end Exploratory Data Analysis on Amazon Prime Video’s library to uncover content trends, genre popularity, ratings, global diversity, and cast/crew contributions.',
    tech: ['Python', 'Pandas', 'EDA'],
    githubUrl:
      'https://github.com/YoddhaX/Amazon-Prime-TV-Shows-and-Movies-Exploratory-Data-Analysis-',
    highlights: [
      'Multi-table analysis across titles.csv and credits.csv',
      'Uncovers release velocity, genre distribution & international reach',
    ],
  },
];

// Mobile Menu
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-links a');

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? '✕' : '☰';
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  });
});

// Scroll Progress & Active Section Highlight
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${pct}%`;
});

const sections = document.querySelectorAll('main section[id]');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((link) => link.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    });
  },
  { rootMargin: '-35% 0px -55% 0px' }
);
sections.forEach((s) => sectionObserver.observe(s));

// Reveal Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Spotlight Mouse Tracking
function bindSpotlight(el) {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
}
document.querySelectorAll('.spotlight-card').forEach(bindSpotlight);

// Render Projects & Filter Tabs
const projectsGrid = document.getElementById('projectsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
let currentFilter = 'All';

function renderProjects(filter) {
  const list =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = '';

  list.forEach((project, idx) => {
    const card = document.createElement('article');
    card.className = `spotlight-card project-card ${
      filter === 'All' && idx === 0 ? 'wide' : ''
    }`;
    card.innerHTML = `
      <div>
        <div class="project-top">
          <span class="cat-badge">${project.category}</span>
          <div>
            ${project.liveUrl ? '<span class="live-badge">● Live</span>' : ''}
          </div>
        </div>
        <h3>${project.title} ↗</h3>
        <p class="project-tagline">${project.tagline}</p>
        <p class="project-desc">${project.description}</p>
      </div>
      <div class="project-foot">
        <div class="tech-pills">
          ${project.tech.slice(0, 3).map((t) => `<span>${t}</span>`).join('')}
        </div>
        <div class="card-links">
          <a href="${project.githubUrl}" target="_blank" rel="noopener">Code</a>
          ${
            project.liveUrl
              ? `<a href="${project.liveUrl}" target="_blank" rel="noopener">Live</a>`
              : ''
          }
        </div>
      </div>
    `;

    card.querySelectorAll('.card-links a').forEach((a) => {
      a.addEventListener('click', (e) => e.stopPropagation());
    });

    card.addEventListener('click', () => openModal(project));
    bindSpotlight(card);
    projectsGrid.appendChild(card);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProjects(currentFilter);
  });
});

renderProjects('All');

// Project Modal
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');

function openModal(project) {
  document.getElementById('modalBadges').innerHTML = `
    <span class="cat-badge">${project.category}</span>
    <span class="cat-badge" style="border-color: rgba(255,255,255,0.14); background: rgba(255,255,255,0.05); color: #d1d5db;">${project.language}</span>
  `;
  document.getElementById('modalTitle').textContent = project.title;
  document.getElementById('modalRepo').textContent = project.repo;
  document.getElementById('modalDesc').textContent = project.description;
  document.getElementById('modalHighlights').innerHTML = project.highlights
    .map((h) => `<li>${h}</li>`)
    .join('');
  document.getElementById('modalTech').innerHTML = project.tech
    .map((t) => `<span>${t}</span>`)
    .join('');
  document.getElementById('modalLinks').innerHTML = `
    <a class="btn btn-primary" href="${project.githubUrl}" target="_blank" rel="noopener">View on GitHub ↗</a>
    ${
      project.liveUrl
        ? `<a class="btn btn-ghost" href="${project.liveUrl}" target="_blank" rel="noopener">Open Live App ↗</a>`
        : ''
    }
  `;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Copy Email
const copyBtn = document.getElementById('copyEmailBtn');
copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText('mayank.sahu8909@gmail.com');
  copyBtn.textContent = 'Copied!';
  setTimeout(() => {
    copyBtn.textContent = 'Copy Email';
  }, 2000);
});

// Footer Year
document.getElementById('year').textContent = new Date().getFullYear();
