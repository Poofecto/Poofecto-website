(() => {"use strict";const menu=document.getElementById('menu-toggle');const nav=document.getElementById('navigation');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));}let dogs=1,visits=4;const update=()=>{const rate=15+(dogs-1)*5;document.getElementById('calc-breakdown').textContent=`$${rate} per visit × ${visits} visits`;document.getElementById('calc-total').textContent=`$${rate*visits}`;const formDogs=document.getElementById('form-dogs');if(formDogs)formDogs.value=String(dogs);};for(const key of ['dogs','visits']){document.querySelectorAll(`[data-${key}]`).forEach(btn=>btn.addEventListener('click',()=>{const val=Number(btn.dataset[key]);if(key==='dogs')dogs=val;else visits=val;document.querySelectorAll(`[data-${key}]`).forEach(x=>{const selected=x===btn;x.classList.toggle('active',selected);x.setAttribute('aria-pressed',String(selected))});update()}));}update();document.getElementById('year').textContent=String(new Date().getFullYear());const params=new URLSearchParams(window.location.search);const source=params.get('utm_source')||params.get('source');if(source){const cleaned=source.slice(0,70).replace(/[^\w .-]/g,'');document.getElementById('lead-source').value=cleaned;} })();
/* V8: field-by-field validation. Never transmit until all required fields are valid. */
(function(){
  'use strict';
  var form=document.getElementById('quote-form');
  if(!form)return;
  var fields=Array.prototype.slice.call(form.querySelectorAll('[data-required-field]'));
  var attempted=false;
  function validate(field){
    var value=field.value.trim();
    var kind=field.getAttribute('data-required-field');
    var invalid=!value;
    var message='This field must be completed.';
    if(kind==='name'){message='Please enter your name.';}
    if(kind==='email'){message=!value?'Please enter your email address.':'Please enter a valid email address.';invalid=invalid||!field.validity.valid;}
    if(kind==='phone'){var digits=value.replace(/\D/g,'');message=!value?'Please enter your phone number.':'Please enter a valid 10-digit phone number.';invalid=invalid||digits.length!==10;}
    if(kind==='location'){message='Please enter your ZIP code or neighborhood.';}
    var error=document.getElementById(kind+'-error');
    if(error){error.textContent=message;error.hidden=!invalid;}
    if(invalid)field.setAttribute('aria-invalid','true');else field.removeAttribute('aria-invalid');
    return !invalid;
  }
  fields.forEach(function(field){
    field.addEventListener('blur',function(){validate(field);});
    field.addEventListener('input',function(){if(attempted||field.hasAttribute('aria-invalid')){validate(field);if(status){status.hidden=true;}}});
  });
  var note=form.querySelector('.required-note');
  var status=document.createElement('p');
  status.className='quote-form-status';
  status.setAttribute('role','status');
  status.setAttribute('aria-live','polite');
  status.hidden=true;
  if(note){note.insertAdjacentElement('afterend',status)}else{form.prepend(status)}
  var submitButton=form.querySelector('button[type="submit"]');
  form.addEventListener('submit',function(event){
    attempted=true;
    var firstInvalid=null;
    fields.forEach(function(field){if(!validate(field)&&!firstInvalid)firstInvalid=field;});
    if(firstInvalid){
      event.preventDefault();
      status.hidden=false;
      status.className='quote-form-status quote-form-status--error';
      status.textContent='Please complete the highlighted fields before requesting your quote.';
      firstInvalid.focus({preventScroll:true});
      firstInvalid.scrollIntoView({behavior:'smooth',block:'center'});
      return;
    }
    // Valid: let the browser submit the actual POST directly to FormSubmit.
    // Do not claim success until the third-party service confirms receipt.
    status.hidden=false;
    status.className='quote-form-status quote-form-status--sending';
    status.textContent='Sending your request… You will be taken to a confirmation page.';
    if(submitButton){submitButton.textContent='Sending request…';submitButton.disabled=true;}
    // If navigation is blocked, leave an actionable message instead of a stuck spinner.
    window.setTimeout(function(){
      if(document.visibilityState==='visible'){
        if(submitButton){submitButton.disabled=false;submitButton.textContent='Get my free quote';}
        status.className='quote-form-status quote-form-status--error';
        status.textContent='Still here? Your request may not have gone through. Please retry, or email poofecto@gmail.com.';
      }
    },12000);
  });
})();

/* V10: accessible menu and mobile CTA that never blocks the quote form. */
(() => {
  const toggle=document.getElementById('menu-toggle');
  const nav=document.getElementById('navigation');
  if(toggle&&nav){
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape' && nav.classList.contains('open')){
        nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();
      }
    });
    document.addEventListener('click',event=>{
      if(nav.classList.contains('open')&&!nav.contains(event.target)&&!toggle.contains(event.target)){
        nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');
      }
    });
  }
  const bar=document.querySelector('.mobile-cta');
  const quote=document.getElementById('quote');
  if(bar&&quote&&'IntersectionObserver' in window){
    const watcher=new IntersectionObserver(entries=>{
      bar.classList.toggle('is-hidden',entries.some(entry=>entry.isIntersecting));
    },{threshold:0.12});
    watcher.observe(quote);
  }
})();
