(() => {
  "use strict";
  const fallback = {"settings":{"base_visit_price":15,"additional_dog_price":5,"announcement":"NOW BOOKING WEEKLY ROUTES IN BAKERSFIELD","hero_eyebrow":"BAKERSFIELD, CA · LOCAL DOG WASTE REMOVAL","hero_headline":"A cleaner yard. A happier life.","hero_description":"Less scooping. More time for what matters. Reliable dog waste removal for Bakersfield backyards—without the hassle.","price_label":"WEEKLY CLEANUPS FROM","extra_dog_text":"+$5 per additional dog, per visit","hero_cta":"Get my free quote","hero_secondary_cta":"See pricing","hero_note_1":"No long-term contracts","hero_note_2":"Weekly, twice-weekly & one-time","carousel_caption_title":"Good dogs deserve clean yards.","carousel_caption_detail":"Fresh grass. More play. Less cleanup.","how_label":"HOW IT WORKS","how_heading":"Three steps to a cleaner yard.","pricing_label":"STRAIGHTFORWARD PRICING","pricing_heading":"Small price. Big relief.","pricing_intro":"Starting at $15 per weekly visit. Each additional dog adds $5 per visit. Monthly charges depend on your scheduled visits.","why_label":"WHY POOFECTO!","why_heading":"The details make the difference.","faq_label":"FREQUENTLY ASKED QUESTIONS","faq_heading":"Good questions. Clear answers.","quote_label":"GET A FREE QUOTE","quote_heading":"A clean yard starts here.","quote_description":"Tell us a little about your dogs and neighborhood. We’ll check your area, confirm your price, and help you choose a service day.","form_heading":"Get your free quote","form_description":"About a minute to fill out. No obligation.","service_area":"Bakersfield, California","contact_email":"poofecto@gmail.com","facebook_url":"https://www.facebook.com/PooFecto","how_intro":"Getting your weekends back shouldn't be complicated.","why_intro":"The little details help make every visit feel effortless.","faq_intro":"Everything you need to know before booking your first cleanup.","hero_cta_url":"#quote","hero_secondary_cta_url":"#pricing","hero_secondary_cta_visible":true,"hero_note_1_visible":true,"hero_note_2_visible":true,"hero_offer_visible":true,"quote_point_1":"✓ Free, no-obligation quote","quote_point_2":"✓ No long-term contract","quote_point_3":"✓ Proudly serving Bakersfield","form_name_label":"Your name","form_email_label":"Email address","form_phone_label":"Phone number","form_phone_optional":"(required)","form_area_label":"ZIP code or neighborhood","form_dogs_label":"How many dogs?","form_frequency_label":"Which service works for you?","form_notes_label":"Anything we should know?","form_notes_optional":"(optional)","form_name_placeholder":"First and last name","form_email_placeholder":"you@example.com","form_phone_placeholder":"(661) 555-1234","form_area_placeholder":"e.g. 93312 or Riverlakes","form_notes_placeholder":"Yard size, last cleanup, or anything else we should know","form_submit_label":"Get my free quote","form_privacy_note":"For your privacy, don't enter a street address or gate code here. We'll collect access details privately if you book.","form_frequency_weekly":"Weekly cleanup","form_frequency_twice":"Twice-weekly cleanup","form_frequency_once":"One-time cleanup","form_dog_5plus":"5 or more dogs","form_followup_note":"We’ll contact you to confirm pricing and availability.","statement_visible":true,"statement_theme":"lime","statement_eyebrow":"MORE FETCH. LESS MESS.","statement_headline":"YOUR DOG MAKES THE MESS. WE MAKE IT DISAPPEAR.","statement_description":"You handle the belly rubs. We’ll handle the backyard.","statement_cta":"Get a free quote ↗","statement_cta_url":"#quote","how_background":"white","pricing_background":"cream","why_background":"white","faq_background":"cream","quote_background":"black","moments_label":"MORE THAN JUST A CLEAN YARD","moments_heading":"Less dodging. More celebrating.","moments_intro":"From the dirty work to the little extras, we make backyard life easier.","moments_visible":false,"birthday_spotlight_visible":true,"birthday_spotlight_label":"A LITTLE EXTRA LOVE","birthday_spotlight_title":"We remember your dog’s birthday.","birthday_spotlight_body":"Every pup deserves to feel special. Tell us their birthday and, with your permission and dietary approval, we’ll bring a dog-safe birthday pupcake during their birthday week.","birthday_spotlight_note":"A little surprise for your best friend. A big smile for you.","birthday_spotlight_image":"assets/birthday-banner-exact.webp","birthday_spotlight_alt":"French bulldog enjoying a dog-safe birthday pupcake"},"steps":[{"number":"01","icon":"","title":"Tell us about your yard","description":"Share your neighborhood, number of dogs, and the cleanup schedule you prefer.","visible":true},{"number":"02","icon":"","title":"Get your route day","description":"We’ll confirm your price and find a convenient recurring service day.","visible":true},{"number":"03","icon":"","title":"Enjoy your yard again","description":"We scoop, bag the waste into your designated bin, and secure the gate.","visible":true}],"features":[{"eyebrow":"CLEAN EQUIPMENT","title":"Clean tools, every yard.","description":"We disinfect equipment and boot soles between properties to help limit cross-contamination.","image":"assets/clean-tools.jpg","alt":"Cleaning dog waste removal tools","visible":true},{"eyebrow":"PEACE OF MIND","title":"A gate check before we go.","description":"We verify the gate is secured and send a completion photo after service.","image":"assets/gate-photo-text.jpg","alt":"A gate secured after a cleanup","visible":true},{"eyebrow":"A LITTLE EXTRA","title":"A treat for your pup.","description":"With your permission, we leave one biscuit per dog in a small bag. You decide whether your dog gets it.","image":"assets/treat-bags.jpg","alt":"Individually packaged dog treats","visible":true}],"faqs":[{"question":"How does monthly billing work?","answer":"Your per-visit price is based on the number of dogs. Each month, you are billed for the scheduled visits in that calendar month, usually four or five."},{"question":"Do I need to be home?","answer":"No. We arrange safe access before your first visit. Please secure your dogs as agreed."},{"question":"Where does the waste go?","answer":"We bag the waste securely and place it in the designated trash bin on your property. We do not transport waste off-site."},{"question":"Do you offer one-time or twice-weekly service?","answer":"Yes. Tell us what you need and we will provide a separate quote."},{"question":"What if I have five or more dogs?","answer":"We can give you a custom quote for five or more dogs."},{"question":"Do you serve my neighborhood?","answer":"We are building weekly routes in Bakersfield. Send your ZIP code or neighborhood and we will confirm service availability."},{"question":"Are the dog treats required?","answer":"No. Treats are opt-in, and we ask about allergies and restrictions first."}],"benefits":[{"visible":true,"icon":"check","text":"Thoughtful, reliable service"},{"visible":true,"icon":"sparkle","text":"Clean tools, every yard"},{"visible":true,"icon":"shield","text":"Gate checked after service"},{"visible":true,"icon":"home","text":"Locally operated"}],"moments":[]};
  // Bundled preview slides: permit carousel to work when index.html is opened directly via file://.
  // On the published website, content/carousel.json remains the editable source of truth.
  const bundledCarousel = {"slides":[{"image":"assets/hero/golden-retriever.jpg","alt":"A happy golden retriever lying on a clean green lawn","title":"Golden Retriever","category":"Dogs","description":"A happy dog, a little sunshine, and a backyard ready for another round of fetch.","link":"","link_text":"","visible":true,"badge_text":"GOOD DOG ENERGY","overlay_heading":"Good dogs deserve clean yards.","overlay_subtitle":"Fresh grass. More play. Less cleanup."},{"image":"assets/scooping.jpg","alt":"PooFecto worker using a rake and yellow dustpan to remove dog waste from a backyard","title":"Land Mines Cleanup","category":"Promotions","description":"A PooFecto cleanup in action: leave the backyard land mines to us.","link":"","link_text":"","visible":true,"badge_text":"LEAVE THE LAND MINES TO US","overlay_heading":"Backyard cleared. Stress gone.","overlay_subtitle":"More room to play, less watching every step."},{"image":"assets/hero/german-shepherd.jpg","alt":"A German shepherd tilting its head in a fenced backyard","title":"German Shepherd","category":"Dogs","description":"A curious face and room to explore. That’s what backyards are for.","link":"","link_text":"","visible":true,"badge_text":"MORE ROOM TO ROAM","overlay_heading":"A backyard worth exploring.","overlay_subtitle":"Less mess. More sniffing adventures."},{"image":"assets/hero/corgi-and-lab.jpg","alt":"A corgi carrying a tennis ball beside a chocolate Lab on green grass","title":"Corgi & Labrador","category":"Dogs","description":"Two friends, one tennis ball, and plenty of grass to play on.","link":"","link_text":"","visible":true,"badge_text":"DOUBLE THE FETCH","overlay_heading":"More pups. Less cleanup.","overlay_subtitle":"You enjoy the playtime. We handle the rest."},{"image":"assets/hero/husky.jpg","alt":"A husky relaxing in the sun on a backyard lawn","title":"Husky","category":"Dogs","description":"A sunny spot in the yard is sometimes all a dog needs.","link":"","link_text":"","visible":true,"badge_text":"CHILL MODE: ON","overlay_heading":"The yard is their happy place.","overlay_subtitle":"Clean grass, sunny naps, zero scooping."},{"image":"assets/hero/french-bulldog-pied.jpg","alt":"A black and white French bulldog standing on a sunny lawn","title":"French Bulldog","category":"Dogs","description":"Small dog, big personality. Every backyard has a story.","link":"","link_text":"","visible":true,"badge_text":"SMALL DOG. BIG JOY.","overlay_heading":"Big personality. Clean backyard.","overlay_subtitle":"Every pup deserves a fresh place to play."},{"image":"assets/hero/boxer.jpg","alt":"A boxer trotting across a backyard lawn","title":"Boxer","category":"Dogs","description":"A good day for a run around the yard.","link":"","link_text":"","visible":true,"badge_text":"READY, SET, FETCH","overlay_heading":"More play. Less work.","overlay_subtitle":"Leave the cleanup to PooFecto!"},{"image":"assets/hero/dachshund.jpg","alt":"A dachshund sniffing the grass in a backyard","title":"Dachshund","category":"Dogs","description":"There’s always something interesting hiding in the grass.","link":"","link_text":"","visible":true,"badge_text":"SNIFF HAPPENS","overlay_heading":"Let the sniffs begin.","overlay_subtitle":"Your dog's adventures, minus the mess."},{"image":"assets/hero/corgi-running.jpg","alt":"A corgi running across a sunny lawn","title":"Corgi on the Run","category":"Dogs","description":"Full speed ahead for another backyard adventure.","link":"","link_text":"","visible":true,"badge_text":"ZOOMIES APPROVED","overlay_heading":"Make room for the zoomies.","overlay_subtitle":"A cleaner yard means more carefree play."},{"image":"assets/hero/black-lab.jpg","alt":"A black Lab sitting on the lawn in front of a house","title":"Black Labrador","category":"Dogs","description":"A clean lawn makes a welcoming space for the whole pack.","link":"","link_text":"","visible":true,"badge_text":"THE GOOD LIFE","overlay_heading":"Fresh yard. Happy dog.","overlay_subtitle":"More tail wags, fewer cleanup chores."},{"image":"assets/hero/dalmatian.jpg","alt":"A Dalmatian running across a fenced backyard lawn","title":"Dalmatian","category":"Dogs","description":"Ready to run, play, and enjoy the sunshine.","link":"","link_text":"","visible":true,"badge_text":"SPOTLESS FOR SPOTS","overlay_heading":"Good yards deserve great care.","overlay_subtitle":"We scoop so you can enjoy the sunshine."}]};
  const $ = (sel) => document.querySelector(sel);
  const create = (tag, klass, value) => { const el = document.createElement(tag); if(klass) el.className=klass; if(value!==undefined) el.textContent=String(value); return el; };
  const validateImage = p => typeof p==='string' && (p.startsWith('assets/') || p.startsWith('/assets/'));
  const setText = (selector,text) => {const el=$(selector);if(el && typeof text==='string')el.textContent=text;};
  const fetchJson = async (p,fb) => {try{const res=await fetch(p,{cache:'no-cache'});if(res.ok)return await res.json()}catch(e){}return fb;};
  const apply = (site) => {
    const cfg=site.settings||fallback.settings;
    document.querySelectorAll('[data-content]').forEach(el=>{const key=el.dataset.content;if(typeof cfg[key]==='string') el.textContent=cfg[key]});
    document.querySelectorAll('[data-placeholder]').forEach(el=>{const key=el.dataset.placeholder;if(typeof cfg[key]==='string')el.placeholder=cfg[key]});

    // Keep every hero button target and promotional element editable through Pages CMS.
    // Only allow internal anchors, same-site paths, and HTTPS links.
    const safeTarget = value => {
      if(typeof value !== 'string') return null;
      const url=value.trim();
      if(/^#[a-z][\w-]*$/i.test(url) || /^\/(?!\/)[a-z0-9\/._#?=&%-]*$/i.test(url) || /^https:\/\/[^\s]+$/i.test(url)) return url;
      return null;
    };
    document.querySelectorAll('[data-cms-link]').forEach(el=>{
      const dest=safeTarget(cfg[el.dataset.cmsLink]);
      if(dest) el.setAttribute('href',dest);
    });
    const toggle=(selector,key)=>{const el=$(selector);if(el)el.hidden=cfg[key]===false};
    toggle('[data-content="hero_secondary_cta"]','hero_secondary_cta_visible');
    toggle('[data-content="hero_note_1"]','hero_note_1_visible');
    toggle('[data-content="hero_note_2"]','hero_note_2_visible');
    toggle('.hero-price','hero_offer_visible');

    // V11: curated background options, one editable high-impact brand section.
    const themes = {
      '.how':['how_background',['white','cream','forest']],
      '.pricing':['pricing_background',['cream','white','forest']],
      '.why':['why_background',['white','cream','forest']],
      '.faq':['faq_background',['cream','white','forest']],
      '.quote-section':['quote_background',['black','forest']],
      '.statement-band':['statement_theme',['lime','black','forest']]
    };
    Object.entries(themes).forEach(([selector,entry])=>{
      const section=$(selector);if(section && entry[1].includes(cfg[entry[0]]))section.dataset.theme=cfg[entry[0]];
    });
    const statement=$('.statement-band');if(statement)statement.hidden=cfg.statement_visible===false;
    const base=Number(cfg.base_visit_price)||15, extra=Number(cfg.additional_dog_price)||5;
    setText('[data-content="extra_dog_text"]',`+$${extra} per additional dog, per visit`);
    const rate=n=>base+Math.max(0,n-1)*extra;
    const heroPrice=$('#hero-price-value');if(heroPrice){heroPrice.textContent='$'+base;heroPrice.append(create('small','', '/week'));}
    // Keep the sticky phone offer synchronized when prices change in Pages CMS.
    const mobileOffer=$('.mobile-cta strong');if(mobileOffer)mobileOffer.textContent='$'+base+'/week';
    const rows=$('.pricing-table tbody');if(rows){rows.replaceChildren();for(let n=1;n<=4;n++){const tr=create('tr');const th=create('th','',n+' dog'+(n!==1?'s':''));th.scope='row';tr.append(th);for(const v of [rate(n),rate(n)*4,rate(n)*5])tr.append(create('td','','$'+v));rows.append(tr)}}
    const updatePrice=()=>{const activeDogs=$('[data-dogs].active'),activeVisits=$('[data-visits].active');const n=Number(activeDogs?.dataset.dogs)||1,visits=Number(activeVisits?.dataset.visits)||4;setText('#calc-breakdown',`$${rate(n)} per visit × ${visits} visits`);setText('#calc-total','$'+rate(n)*visits)};
    document.querySelectorAll('[data-dogs],[data-visits]').forEach(el=>el.addEventListener('click',()=>setTimeout(updatePrice,0)));
    updatePrice();
    // Consistent lightweight icons, with labels and visibility controlled by Pages CMS.
    const iconPaths={
      check:'<path d="m4 12 5 5L20 6"/>',
      sparkle:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
      shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
      home:'<path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9"/><path d="M9 21v-7h6v7"/>',
      paw:'<circle cx="6" cy="8" r="1"/><circle cx="11" cy="5" r="1"/><circle cx="16" cy="6" r="1"/><circle cx="20" cy="10" r="1"/><path d="M12 12c-3 0-7 4-7 7a3 3 0 0 0 5 2c1-1 3-1 4 0a3 3 0 0 0 5-2c0-3-4-7-7-7z"/>',
      heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
      clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>'
    };
    const benefits=$('#benefit-list');if(benefits){benefits.replaceChildren();(site.benefits||[]).filter(v=>v.visible!==false && v.text).forEach(v=>{const item=create('span','benefit-item');if(v.icon!=='none'){const ico=create('b','benefit-icon');ico.setAttribute('aria-hidden','true');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.innerHTML=iconPaths[v.icon]||iconPaths.check;ico.append(svg);item.append(ico)}item.append(document.createTextNode(v.text));benefits.append(item)});benefits.parentElement.hidden=benefits.children.length===0}
    const steps=$('#steps-list');if(steps){steps.replaceChildren();(site.steps||[]).filter(v=>v.visible!==false).forEach((v,i)=>{const article=create('article','step');const icon=create('div','step-icon');icon.append(document.createTextNode(v.number||String(i+1).padStart(2,'0')+' '),create('span','',v.icon||'✳'));article.append(icon,create('h3','',v.title),create('p','',v.description));steps.append(article)})}
    const features=$('#features-list');if(features){features.replaceChildren();(site.features||[]).filter(v=>v.visible!==false).forEach(v=>{const card=create('article','feature');if(validateImage(v.image)){const img=create('img');img.src=v.image;img.alt=v.alt||v.title||'';img.loading='lazy';card.append(img)}const body=create('div');body.append(create('span','',v.eyebrow),create('h3','',v.title),create('p','',v.description));card.append(body);features.append(card)})}
    // Birthday spotlight content uses the same Pages CMS settings as the rest of the site.
    const spotlight=document.querySelector('.birthday-spotlight');
    if(spotlight){
      spotlight.hidden=site.settings?.birthday_spotlight_visible===false;
      const photo=document.querySelector('#birthday-spotlight-image');
      if(photo){
        const imagePath=site.settings?.birthday_spotlight_image;
        if(validateImage(imagePath))photo.src=imagePath;
        photo.alt=site.settings?.birthday_spotlight_alt||'Dog celebrating a birthday';
      }
    }
    const moments=$('#moments-list');if(moments){moments.replaceChildren();(site.moments||[]).filter(v=>v.visible!==false).forEach(v=>{const card=create('article','moment-card');if(validateImage(v.image)){const img=create('img');img.src=v.image;img.alt=v.alt||v.title||'';img.loading='lazy';card.append(img)}const body=create('div','moment-copy');body.append(create('span','moment-eyebrow',v.eyebrow),create('h3','',v.title),create('p','',v.description));card.append(body);moments.append(card)});const wrap=document.querySelector('.moments');if(wrap)wrap.hidden=site.settings?.moments_visible===false||moments.children.length===0}
    const faqs=$('#faq-list');if(faqs){faqs.replaceChildren();(site.faqs||[]).forEach(v=>{const details=create('details');details.append(create('summary','',v.question),create('p','',v.answer));faqs.append(details)})}
  };
  const setupCarousel=(data)=>{
    const frame=$('.photo-frame'),initial=$('#hero-photo');if(!frame||!initial)return;
    const all=(data.slides||[]).filter(x=>x.visible!==false&&validateImage(x.image));
    const slides=all.length?all:[{image:'assets/hero/golden-retriever.jpg',alt:'Happy dog in a yard'}];
    const stage=create('div','hero-slides');frame.insertBefore(stage,frame.firstChild);initial.remove();
    const imgs=slides.map((item,i)=>{const img=create('img','hero-slide'+(i===0?' active':''));img.src=item.image;img.alt=item.alt||'Dog enjoying a clean yard';img.loading=i===0?'eager':'lazy';img.decoding='async';if(i===0)img.fetchPriority='high';stage.append(img);return img});
    let current=0,paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
    const badge=$('.image-accent'),heading=$('.photo-caption strong'),subtitle=$('.photo-caption small');
    const updateOverlay=()=>{
      const item=slides[current];
      const badgeText=typeof item.badge_text==='string'?item.badge_text:'GOOD DOG ENERGY';
      const headingText=typeof item.overlay_heading==='string'?item.overlay_heading:'Good dogs deserve clean yards.';
      const subtitleText=typeof item.overlay_subtitle==='string'?item.overlay_subtitle:'Fresh grass. More play. Less cleanup.';
      if(badge){badge.textContent=badgeText;badge.hidden=!badgeText.trim();}
      if(heading){heading.textContent=headingText;}
      if(subtitle){subtitle.textContent=subtitleText;subtitle.hidden=!subtitleText.trim();}
      const card=$('.photo-caption');if(card)card.hidden=!(headingText.trim()||subtitleText.trim());
    };
    const paint=()=>{imgs.forEach((img,i)=>{img.classList.toggle('active',i===current);img.setAttribute('aria-hidden',String(i!==current))});updateOverlay()};
    const move=d=>{current=(current+d+imgs.length)%imgs.length;paint()};
    const start=()=>{clearInterval(timer);if(!paused&&imgs.length>1&&!document.hidden)timer=setInterval(()=>move(1),5500)};
    // Swipe navigation remains available on touch screens without visible controls.
    let touchStartX=null,touchStartY=null;
    frame.addEventListener('touchstart',event=>{if(event.touches.length===1){touchStartX=event.touches[0].clientX;touchStartY=event.touches[0].clientY}}, {passive:true});
    frame.addEventListener('touchend',event=>{
      if(touchStartX===null||!event.changedTouches.length)return;
      const dx=event.changedTouches[0].clientX-touchStartX;
      const dy=event.changedTouches[0].clientY-touchStartY;
      touchStartX=null;touchStartY=null;
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){move(dx<0?1:-1);start()}
    }, {passive:true});
    frame.addEventListener('mouseenter',()=>clearInterval(timer));frame.addEventListener('mouseleave',start);
    frame.addEventListener('focusin',()=>clearInterval(timer));frame.addEventListener('focusout',start);
    document.addEventListener('visibilitychange',start);paint();start();
  };
  Promise.all([fetchJson('content/site.json',fallback),fetchJson('content/carousel.json',bundledCarousel)]).then(([site,carousel])=>{apply(site);setupCarousel(carousel)});
})();
