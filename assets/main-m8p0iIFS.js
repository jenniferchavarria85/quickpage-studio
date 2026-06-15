import"./style-BRH5RhWX.js";document.querySelectorAll(`a[href^="#"]`).forEach(e=>{e.addEventListener(`click`,function(e){e.preventDefault();let t=this.getAttribute(`href`);if(t===`#`)return;let n=document.querySelector(t);if(n){let e=n.getBoundingClientRect().top+window.pageYOffset-80;window.scrollTo({top:e,behavior:`smooth`})}})});var e=document.getElementById(`menu-btn`),t=document.createElement(`div`);t.className=`md:hidden fixed inset-0 bg-slate-900/98 z-[100] flex flex-col items-center justify-center gap-10 text-3xl text-white opacity-0 pointer-events-none transition-all duration-300 backdrop-blur-lg`,t.innerHTML=`
  <a href="#services" class="mobile-link font-bold hover:text-brand transition-colors">Services</a>
  <a href="#process" class="mobile-link font-bold hover:text-brand transition-colors">Process</a>
  <a href="#portfolio" class="mobile-link font-bold hover:text-brand transition-colors">Portfolio</a>
  <a href="#contact" class="bg-brand text-white px-10 py-4 rounded-2xl font-bold mobile-link shadow-xl shadow-brand/20">Get Started</a>
  <button class="absolute top-8 right-8 text-5xl p-2" id="close-menu">✕</button>
`,document.body.appendChild(t),e?.addEventListener(`click`,()=>{t.classList.remove(`opacity-0`,`pointer-events-none`),document.body.style.overflow=`hidden`});var n=()=>{t.classList.add(`opacity-0`,`pointer-events-none`),document.body.style.overflow=``};document.getElementById(`close-menu`)?.addEventListener(`click`,n),document.querySelectorAll(`.mobile-link`).forEach(e=>{e.addEventListener(`click`,n)});var r=document.getElementById(`contact-form`);r?.addEventListener(`submit`,e=>{e.preventDefault();let t=r.querySelector(`button`);t.innerText,t.innerHTML=`
      <svg class="animate-spin h-5 w-5 text-white inline mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sending Inquiry...
    `,t.disabled=!0,setTimeout(()=>{let e=document.createElement(`div`);e.className=`text-center py-10`,e.innerHTML=`
            <div class="mb-6 inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-500 rounded-full">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 class="text-3xl font-bold text-slate-900 mb-2">Message Sent!</h3>
            <p class="text-slate-600">Thank you for your inquiry. We'll get back to you within 24 hours.</p>
        `,r.parentElement.replaceChild(e,r)},2e3)});var i=document.getElementById(`navbar`);window.addEventListener(`scroll`,()=>{window.scrollY>20?(i.classList.add(`py-3`),i.classList.remove(`py-4`),i.parentElement.classList.add(`shadow-md`,`bg-white/95`),i.parentElement.classList.remove(`bg-white/80`)):(i.classList.add(`py-4`),i.classList.remove(`py-3`),i.parentElement.classList.add(`bg-white/80`),i.parentElement.classList.remove(`shadow-md`,`bg-white/95`))});