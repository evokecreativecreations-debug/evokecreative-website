'use strict';
const icon=(name,cls='')=>`<svg aria-hidden="true"${cls?` class="${cls}"`:''}><use href="#i-${name}"/></svg>`;
const previewScreen=document.querySelector('#preview-screen');
const announcement=document.querySelector('#preview-announcement');
const sample={done:new Set(),converted:false,invoice:false};
const stat=(name,value,glyph)=>`<div class="preview-stat">${icon(glyph)}<strong>${value}</strong><span>${name}</span></div>`;
function renderPreview(view){
 document.querySelectorAll('[data-side]').forEach(el=>el.classList.toggle('active',el.dataset.side===view));
 previewScreen.setAttribute('aria-labelledby',`tab-${view}`);
 if(view==='today'){
  const rows=[{id:'olivia',initials:'OM',name:'Olivia Martin',action:'Review the branding proposal',cls:''},{id:'james',initials:'JW',name:'James Wilson',action:'Confirm website scope & next steps',cls:'purple'}].filter(r=>!sample.done.has(r.id));
  previewScreen.innerHTML=`<div class="screen-heading"><div><h2>Today</h2><p>Start with what needs your attention.</p></div><span>21 Oct · Sample</span></div><div class="preview-stats">${stat('Follow-ups today',rows.length,'clock')}${stat('Tasks due','2','folder')}${stat('Outstanding','$2,050','wallet')}</div><div class="preview-subheading">Follow-ups & overdue<span>Your next actions</span></div>${rows.map(r=>`<div class="preview-followup"><span class="initials ${r.cls}">${r.initials}</span><div><strong>${r.name}</strong><p>${r.action}</p></div><button class="preview-done" data-done="${r.id}" aria-label="Complete sample follow-up for ${r.name}">${icon('check')}</button></div>`).join('')||'<div class="empty-preview">Sample follow-ups complete. A clearer next step.</div>'}<p class="sample-note">Illustrative workspace. No live records are changed.</p>`;
 }else if(view==='leads'){
  previewScreen.innerHTML=`<div class="screen-heading"><div><h2>Leads</h2><p>Keep every opportunity in context.</p></div><span>Sample pipeline</span></div><div class="preview-stats">${stat('Active leads',sample.converted?'2':'3','users')}${stat('Next actions','2','clock')}${stat('New clients',sample.converted?'1':'0','check')}</div><div class="preview-subheading">Your pipeline<span>From conversation to client</span></div><div class="lead-preview-row"><div><strong>Olivia Martin</strong><p>Brand identity & website</p></div><div class="lead-status"><span class="badge ${sample.converted?'':'amber'}">${sample.converted?'Client':'Negotiating'}</span>${sample.converted?'':`<button data-convert>Mark won</button>`}</div></div><div class="lead-preview-row"><div><strong>James Wilson</strong><p>Website discovery</p></div><span class="badge amber">Contacted</span></div><div class="lead-preview-row"><div><strong>Sophia Lee</strong><p>Campaign launch</p></div><span class="badge amber">Contacted</span></div><p class="sample-note">${sample.converted?'Sample lead moved into the client stage.':'Try “Mark won” to see the sample pipeline change.'}</p>`;
 }else{
  previewScreen.innerHTML=`<div class="screen-heading"><div><h2>Quotations</h2><p>A clear proposal. A connected next step.</p></div><span>Sample billing</span></div><div class="quote-preview"><div class="quote-title"><div><strong>QUO-0024</strong><p>Prepared for Olivia Martin</p></div><span class="badge accepted">Accepted</span></div><div class="quote-amount">$3,500.00</div><p class="quote-meta">Brand identity & website design · USD</p><details><summary>Show service items</summary><div class="quote-lines"><div><span>Brand identity</span><span>$1,250.00</span></div><div><span>Website design</span><span>$2,400.00</span></div><div><span>Discount</span><span>−$150.00</span></div><div class="quote-total"><span>Quotation total</span><span>$3,500.00</span></div><div><span>Advance requested (not received)</span><span>$1,750.00</span></div></div></details>${sample.invoice?'<div class="invoice-result">INV-SAMPLE-024 · Draft invoice prepared.<br>The accepted items stay connected to the project.</div>':`<button data-invoice>Create sample invoice${icon('arrow')}</button>`}</div><p class="sample-note">Illustration only. An advance request is not a recorded payment.</p>`;
 }
}
function activateTabs(buttons,current){
 buttons.forEach(button=>{const active=button===current;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;});
}
function wireTabs(selector,select){
 const buttons=[...document.querySelectorAll(selector)];
 buttons.forEach((button,i)=>{
  button.addEventListener('click',()=>{activateTabs(buttons,button);select(button);});
  button.addEventListener('keydown',event=>{
   let index;if(event.key==='ArrowRight')index=(i+1)%buttons.length;else if(event.key==='ArrowLeft')index=(i-1+buttons.length)%buttons.length;else if(event.key==='Home')index=0;else if(event.key==='End')index=buttons.length-1;else return;
   event.preventDefault();buttons[index].click();buttons[index].focus();
  });
 });return buttons;
}
const previewTabs=wireTabs('[data-view]',button=>renderPreview(button.dataset.view));
previewScreen.addEventListener('click',event=>{
 const done=event.target.closest('[data-done]');
 if(done){sample.done.add(done.dataset.done);renderPreview('today');announcement.textContent='Sample follow-up completed. No live records changed.';previewScreen.focus();}
 if(event.target.closest('[data-convert]')){sample.converted=true;renderPreview('leads');announcement.textContent='Sample lead moved to the client stage.';previewScreen.focus();}
 if(event.target.closest('[data-invoice]')){sample.invoice=true;renderPreview('billing');announcement.textContent='Sample draft invoice prepared. No real invoice created.';previewScreen.focus();}
});
document.querySelectorAll('[data-jump]').forEach(button=>button.addEventListener('click',()=>{
 const target=previewTabs.find(tab=>tab.dataset.view===button.dataset.jump);target.click();document.querySelector('#product').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});target.focus({preventScroll:true});
}));
renderPreview('today');
const workflow=[
 {kicker:'A PLACE TO START',title:'Give every new conversation a place to land.',copy:'Review an inquiry, keep the request in context and decide what happens next. Website-form connections are set up as part of your rollout.',type:'NEW INQUIRY',name:'A new brand for Northstar',message:'“We’re looking for a clear identity and a website that feels like us.”',next:'Review the brief and choose the next step.'},
 {kicker:'BUILD THE RELATIONSHIP',title:'Give a good opportunity a clear next action.',copy:'Move the inquiry into your sales pipeline, track the lead status and schedule a personal follow-up. Keep the last conversation in context.',type:'SALES PIPELINE',name:'Olivia Martin · Negotiating',message:'Next action: discuss the brand proposal and confirm the scope.',next:'Personal reminders appear while CRM is open.'},
 {kicker:'AGREE THE WORK',title:'Put the scope and the price on the same page.',copy:'Build an itemised quotation from your services. Add the agreed discount, tax, advance request and payment terms, then share its PDF.',type:'QUOTATION',name:'QUO-0024 · $3,500',message:'Brand identity and website design, with a $1,750 advance requested.',next:'Mark accepted after the client agrees.'},
 {kicker:'DELIVER WITH CONTEXT',title:'Make space for the work behind the promise.',copy:'Set up the client and their project. Keep tasks, due dates, files and feedback rounds together so the work stays connected.',type:'CLIENT PROJECT',name:'Northstar brand & website',message:'Discovery complete. Design direction in progress. Client review up next.',next:'Keep deliverables and feedback connected.'},
 {kicker:'BILL THE AGREED WORK',title:'Carry the accepted scope into the invoice.',copy:'Convert an accepted quotation into a draft invoice for that client’s project. Keep service items and terms together, then download the invoice PDF.',type:'DRAFT INVOICE',name:'INV-SAMPLE-024 · $3,500',message:'The accepted services and payment terms follow the project into billing.',next:'One quotation connects to one converted invoice.'},
 {kicker:'SEE WHAT REMAINS',title:'Record the receipt. Keep the balance clear.',copy:'Log payments after they arrive. Review the invoice’s received amounts and outstanding balance. An advance request is kept separate from money actually received.',type:'PAYMENT RECORD',name:'$1,750 received · $1,750 remaining',message:'An illustrative payment against the project invoice. No real money moves in this preview.',next:'A clearer view of what has been paid.'}
];
function showWorkflow(index){const step=workflow[index];document.querySelector('#workflow-kicker').textContent=step.kicker;document.querySelector('#workflow-title').textContent=step.title;document.querySelector('#workflow-copy').textContent=step.copy;document.querySelector('#workflow-detail').setAttribute('aria-labelledby',`flow-${index}`);document.querySelector('#workflow-example').innerHTML=`<div class="example-top"><span>${step.type}</span><span>Sample workflow</span></div><h4>${step.name}</h4><p>${step.message}</p><div class="example-bottom">${icon('check')}<span>${step.next}</span></div>`;}
wireTabs('[data-step]',button=>showWorkflow(Number(button.dataset.step)));showWorkflow(0);
const businesses={agencies:{heading:'From a brand brief to the final handover.',copy:'Keep new inquiries, design projects, client feedback and billing connected without losing the next step.',tags:['Creative & branding','Digital marketing','Web design'],project:'Northstar brand identity',stage:'Design & review',next:'Next: review the identity concepts'},studios:{heading:'From discovery to a delivery worth sharing.',copy:'Keep production tasks, files, review rounds and project billing together, whether you’re building a website or producing creative work.',tags:['Web & software','Photo & video','Creative production'],project:'Meridian website launch',stage:'Build & review',next:'Next: share the homepage concepts'},consultants:{heading:'From the first call to an agreed engagement.',copy:'Keep prospects, next actions, client project tasks and invoices in one workspace, so the relationship stays connected to the work.',tags:['Independent consultants','Freelancers','Service professionals'],project:'Clearpath strategy project',stage:'Recommendations',next:'Next: discuss the strategy document'}};
wireTabs('[data-business]',button=>{const data=businesses[button.dataset.business];const story=document.querySelector('#business-story');story.setAttribute('aria-labelledby',button.id);story.querySelector('h3').textContent=data.heading;story.querySelector('p').textContent=data.copy;story.querySelector('.story-tags').innerHTML=data.tags.map(t=>`<span>${t}</span>`).join('');document.querySelector('#project-name').textContent=data.project;document.querySelector('#project-stage').textContent=data.stage;document.querySelector('#project-next').textContent=data.next;});
const menuToggle=document.querySelector('.menu-toggle'),mobileNav=document.querySelector('#mobile-nav');
function closeMenu(restore=false){mobileNav.hidden=true;menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');if(restore)menuToggle.focus();}
menuToggle.addEventListener('click',()=>{const open=mobileNav.hidden;mobileNav.hidden=!open;menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeMenu()));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!mobileNav.hidden)closeMenu(true);});
matchMedia('(min-width: 851px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
const demoDialog=document.querySelector('#demo-dialog'),infoDialog=document.querySelector('#info-dialog');
let lastTrigger=null;
function showDialog(dialog,trigger){lastTrigger=trigger?.closest('#mobile-nav')?menuToggle:trigger;closeMenu();dialog.showModal();if(dialog===demoDialog){if(form.hidden){form.hidden=false;ready.hidden=true;}form.elements.name.focus();}}
document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',()=>showDialog(demoDialog,button)));
document.querySelector('#enquiry-info').addEventListener('click',event=>showDialog(infoDialog,event.currentTarget));
for(const dialog of [demoDialog,infoDialog]){
 dialog.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>dialog.close()));
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
 dialog.addEventListener('close',()=>{if(lastTrigger?.isConnected)lastTrigger.focus();});
}
const form=document.querySelector('#demo-form'),ready=document.querySelector('#request-ready'),formStatus=document.querySelector('#form-status');
const formNote=formStatus.innerHTML,submitButton=form.querySelector('.form-submit'),submitLabel=submitButton.innerHTML;
const WEB3FORMS_KEY='5e8d440c-dba7-4e80-8d15-d79f19e4f843';
form.elements.name.addEventListener('input',()=>form.elements.name.setCustomValidity(''));
form.addEventListener('submit',async event=>{
 event.preventDefault();form.elements.name.setCustomValidity(form.elements.name.value.trim()?'':'Please enter your name.');if(!form.reportValidity())return;
 if(form.getAttribute('aria-busy')==='true')return;
 const data=new FormData(form);const name=String(data.get('name')).trim(),email=String(data.get('email')).trim(),business=String(data.get('business'));
 const message=`EvokeFlow walkthrough request\nBusiness type: ${business}\n\n${String(data.get('needs')).trim()||'I would like to discuss how EvokeFlow fits my workflow.'}`;
 const botcheck=data.get('botcheck');
 form.setAttribute('aria-busy','true');submitButton.disabled=true;submitButton.textContent='Sending…';formStatus.classList.remove('is-error');formStatus.textContent='Sending your request…';
 // Copy into the private CRM (server-side function holds the secret). Never blocks the email copy.
 try{fetch('/.netlify/functions/crm-inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,project_type:'EvokeFlow CRM demo',message,botcheck}),keepalive:true}).catch(()=>{});}catch{}
 try{
  const mail=new FormData();mail.set('access_key',WEB3FORMS_KEY);mail.set('subject','EvokeFlow demo request');mail.set('name',name);mail.set('email',email);mail.set('project_type','EvokeFlow CRM demo');mail.set('message',message);if(botcheck)mail.set('botcheck',String(botcheck));
  const res=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{Accept:'application/json'},body:mail});const result=await res.json();
  if(!(res.ok&&result.success===true))throw new Error(result.message||'Not sent');
  form.reset();formStatus.innerHTML=formNote;form.hidden=true;ready.hidden=false;const notice=ready.querySelector('.request-notice');notice.tabIndex=-1;notice.focus();
 }catch{
  formStatus.classList.add('is-error');formStatus.textContent='Couldn’t send right now. Please email evokecreativecreations@gmail.com directly.';
 }finally{form.setAttribute('aria-busy','false');submitButton.disabled=false;submitButton.innerHTML=submitLabel;}
});
document.querySelector('#year').textContent=String(new Date().getFullYear());

// Scroll reveal: skipped for reduced-motion or old browsers, so content is never hidden without JS.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const targets=document.querySelectorAll('.section-heading,.feature-card,.workflow-steps,.workflow-detail,.business-copy,.business-visual,.faq-list details,.cta-section>div:not(.cta-decoration)');
 document.documentElement.classList.add('js-motion');
 const seen=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-in');seen.unobserve(entry.target);}}),{rootMargin:'0px 0px -8% 0px'});
 targets.forEach(el=>{const sibs=[...el.parentElement.children].filter(c=>c.matches('.feature-card,.faq-list details'));const i=sibs.indexOf(el);if(i>0)el.style.setProperty('--d',`${Math.min(i,4)*70}ms`);el.classList.add('reveal');seen.observe(el);});
}
