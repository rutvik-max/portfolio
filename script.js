/* Lightweight interactions & animations */

// TYPED TEXT effect (simple)
const typedEl = document.getElementById('typed');
const phrases = [
  'Software Devloper • Machine Learning',
  //'ML Pipelines • Data Engineering',
  'Kotlin • Android • Full-stack'
];
let tIdx=0, ch=0, dir=1;
function tick(){
  const p = phrases[tIdx];
  typedEl.textContent = p.slice(0,ch);
  ch += dir;
  if (ch > p.length){ dir=-1; setTimeout(tick, 900); return; }
  if (ch < 0){ dir=1; tIdx = (tIdx+1)%phrases.length; ch=0; }
  setTimeout(tick, 40 + Math.random()*50);
}
tick();

// Count-up stats when visible
function animateCount(el, target){
  let val = 0;
  const step = Math.max(1, Math.floor(target / 60));
  const iv = setInterval(()=>{
    val += step;
    if (val >= target){ el.textContent = target; clearInterval(iv); }
    else el.textContent = val;
  }, 20);
}
document.querySelectorAll('.stat .num').forEach(n=>{
  const target = parseInt(n.dataset.target,10) || 0;
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if (e.isIntersecting){
        animateCount(n,target);
        obs.disconnect();
      }
    })
  }, {threshold:0.6});
  obs.observe(n);
});

// IntersectionObserver reveal for fade-up and skill bars
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
      // animate skill fills
      entry.target.querySelectorAll('.fill')?.forEach(f=>{
        f.style.transform = 'scaleX(1)';
      });
    }
  });
},{threshold:0.18});

document.querySelectorAll('.fade-up').forEach(el=>io.observe(el));

// skills: set transform scale based on inline CSS width variable (we animate by scaling)
document.querySelectorAll('.skill .fill').forEach(f=>{
  // set initial transform scale based on computed width
  f.style.transform = 'scaleX(0)';
  // ensure will show when observed (in CSS/observer)
});

// project modal
const modal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.querySelector('.modal-close');
document.querySelectorAll('.btn-small').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const key = btn.dataset.project;
    showProjectModal(key);
  });
});
closeBtn.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
modal.addEventListener('click', (e)=>{ if (e.target===modal) modal.setAttribute('aria-hidden','true') });

function showProjectModal(k){
  const details = {
    doc: {
      title: 'Smart Document Analytics',
      body: `<p>PDF processing system using Transformers, FastAPI and SQLite. Containerized for CPU-only inference. Key features: outline extraction, persona-driven ranking, multi-PDF search, multilingual support.</p>
             <p><strong>Tech:</strong> Python, Transformers, FastAPI, Docker, SQLite</p>`
    },
    stock: {
      title: 'StockWatch — Android',
      body: `<p>Real-time stock & ETF tracking app with live charts, multiple watchlists and dark mode. Built in Kotlin with REST integrations and caching.</p>
             <p><strong>Tech:</strong> Kotlin, REST APIs, Android Studio</p>`
    },
    alloc: {
      title: 'Smart Resource Allocation Configurator',
      body: `<p>Next.js front-end with PyTorch backend to automate allocation workflows. AI-assisted validation and NLG suggestions.</p>
             <p><strong>Tech:</strong> Next.js, PyTorch, AWS/Azure</p>`
    }
  };
  const d = details[k] || {title:'Project','body':'More details coming.'};
  modalContent.innerHTML = `<h2>${d.title}</h2>${d.body}<p><a target="_blank" href="https://github.com/rutvik-max">View my GitHub</a></p>`;
  modal.setAttribute('aria-hidden','false');
}

// contact form simple handler (opens mailto)
document.getElementById('contactForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const form = e.target;
  const name = encodeURIComponent(form.name.value);
  const email = encodeURIComponent(form.email.value);
  const msg = encodeURIComponent(form.message.value);
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
  window.location.href = `mailto:kachhiyarutvik04@gmail.com?subject=${subject}&body=${body}`;
});

// mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
navToggle?.addEventListener('click', ()=>{
  const links = document.querySelector('.nav-links');
  if (links.style.display === 'flex') links.style.display = 'none';
  else links.style.display = 'flex';
});

// small enhancement: reduce motion respect
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // stop JS animations if user prefers reduced motion
  document.querySelectorAll('.fill').forEach(f=>f.style.transition='none');
}
