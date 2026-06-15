import './style.css'

// Smooth Scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.createElement('div');
mobileMenu.className = 'md:hidden fixed inset-0 bg-slate-900/98 z-[100] flex flex-col items-center justify-center gap-10 text-3xl text-white opacity-0 pointer-events-none transition-all duration-300 backdrop-blur-lg';
mobileMenu.innerHTML = `
  <a href="#services" class="mobile-link font-bold hover:text-brand transition-colors">Services</a>
  <a href="#process" class="mobile-link font-bold hover:text-brand transition-colors">Process</a>
  <a href="#portfolio" class="mobile-link font-bold hover:text-brand transition-colors">Portfolio</a>
  <a href="#contact" class="bg-brand text-white px-10 py-4 rounded-2xl font-bold mobile-link shadow-xl shadow-brand/20">Get Started</a>
  <button class="absolute top-8 right-8 text-5xl p-2" id="close-menu">✕</button>
`;
document.body.appendChild(mobileMenu);

menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
  document.body.style.overflow = 'hidden';
});

const closeMenu = () => {
  mobileMenu.classList.add('opacity-0', 'pointer-events-none');
  document.body.style.overflow = '';
};

document.getElementById('close-menu')?.addEventListener('click', closeMenu);
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Form Handling
const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerText;
    btn.innerHTML = `
      <svg class="animate-spin h-5 w-5 text-white inline mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sending Inquiry...
    `;
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const successEl = document.createElement('div');
        successEl.className = 'text-center py-10';
        successEl.innerHTML = `
            <div class="mb-6 inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-500 rounded-full">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 class="text-3xl font-bold text-slate-900 mb-2">Message Sent!</h3>
            <p class="text-slate-600">Thank you for your inquiry. We'll get back to you within 24 hours.</p>
        `;
        
        contactForm.parentElement.replaceChild(successEl, contactForm);
    }, 2000);
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('py-3');
    navbar.classList.remove('py-4');
    navbar.parentElement.classList.add('shadow-md', 'bg-white/95');
    navbar.parentElement.classList.remove('bg-white/80');
  } else {
    navbar.classList.add('py-4');
    navbar.classList.remove('py-3');
    navbar.parentElement.classList.add('bg-white/80');
    navbar.parentElement.classList.remove('shadow-md', 'bg-white/95');
  }
});
