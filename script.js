// Interactivity: hamburger, skills animation, project flip, form validation
document.addEventListener('DOMContentLoaded', () => {
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // hamburger
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.querySelector('.nav ul');
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });

  // close menu when link clicked
  document.querySelectorAll('.nav__link').forEach(a => {
    a.addEventListener('click', () => {
      navList.classList.remove('show');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Skills: animate on intersection
  const skillBars = document.querySelectorAll('.skill__bar');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const bar = entry.target;
        const value = bar.getAttribute('data-value');
        const fill = bar.querySelector('.skill__fill');
        fill.style.width = value + '%';
        io.unobserve(bar);
      }
    });
  }, {threshold: 0.35});
  skillBars.forEach(b => io.observe(b));

  // Projects: flip cards on click or keypress
  document.querySelectorAll('.card').forEach(card => {
    const toggle = () => {
      const expanded = card.getAttribute('aria-expanded') === 'true';
      card.setAttribute('aria-expanded', String(!expanded));
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keypress', (e) => {
      if(e.key === 'Enter' || e.key === ' ') toggle();
    });
  });

  // Form validation realtime
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const fields = Array.from(form.querySelectorAll('input, textarea'));

  const validators = {
    name: v => v.trim().length >= 3,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    message: v => v.trim().length >= 10
  };

  function validateField(field){
    const name = field.name;
    const val = field.value || '';
    const ok = validators[name] ? validators[name](val) : true;
    const errEl = field.parentElement.querySelector('.error');
    if(!ok){
      errEl.textContent = name === 'email' ? 'Correo inválido' : 'Ingrese al menos ' + (name==='name'? '3':'10') + ' caracteres';
      field.setAttribute('aria-invalid', 'true');
    } else {
      errEl.textContent = '';
      field.removeAttribute('aria-invalid');
    }
    return ok;
  }

  fields.forEach(f => {
    f.addEventListener('input', () => {
      validateField(f);
      submitBtn.disabled = !fields.every(validateField);
    });
    // initial check
    validateField(f);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!fields.every(validateField)) return;
    submitBtn.disabled = true;
    const status = document.getElementById('formStatus');
    status.textContent = 'Enviando...';
    // Simular envío
    setTimeout(() => {
      status.textContent = 'Mensaje enviado. ¡Gracias!';
      form.reset();
      // reset skill bars or other UI if desired
      submitBtn.disabled = false;
    }, 900);
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
    });
  });
});
