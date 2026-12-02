(function(){
const root=document.getElementById('app-v0');

const PRODUCTS=[
  {id:'gift',name:'Gift Card',price:50,img:'gift'},
  {id:'snow1',name:'The Collection Snowboard: Liquid',price:749.95},
  {id:'snow2',name:'The Complete Snowboard',price:699.95},
  {id:'wax',name:'Selling Plans Ski Wax',price:24.95},
  {id:'snow3',name:'The 3p Fulfilled Snowboard',price:2629.95},
];
const COLLECTIONS=['Frontpage','Hydrogen','Automated Collection','Snowboards'];
const TAX=0.0625;
const fresh=()=>({
  view:'list', noticeOpen:true, step:1, maxStep:1, placement:'pp', name:'Post-purchase upsell',
  allCustomers:true, conds:[], schedule:false,
  offerType:'one', source:'single', picked:[], discountOn:false, discType:'pct', discVal:15,
  subFlow:'A', subItem:'Highest value eligible item', fallbackOn:true, fbSource:'single', fbPicked:[], fbDiscountOn:false,
  title:'Complete your order with this special offer', desc:"Add this item to your order before it's too late!", cta:'Add to order', skip:'Skip Offer', color:'green', swap:false,
  connected:false, device:'desktop', consent:false,
  strategies:[
    {name:'Post-purchase upsell',place:'Post-purchase',status:'draft',isNew:true,meta:'All customers · 1 offer'},
    {name:'Single product upsell',place:'Thank-you & order status',status:'on',meta:'All customers · Shopify recommendations · 1 product offer'},
    {name:'Multi product upsell',place:'Thank-you & order status',status:'on',meta:'All customers · Shopify recommendations · shows 4 · 1 product offer'},
    {name:'Multi product upsell (copy)',place:'Thank-you & order status',status:'draft',meta:'All customers · Shopify recommendations · shows 4 · 1 product offer'},
    {name:'Single product upsell (copy)',place:'Thank-you & order status',status:'draft',meta:'All customers · Shopify recommendations · 1 product offer'},
  ]
});
let S=(()=>{try{const s=JSON.parse(sessionStorage.getItem('cp-v0'));if(s&&typeof s==='object'){const d=fresh();return Object.assign(d,s)}}catch(e){}return fresh()})();
const save=()=>{try{sessionStorage.setItem('cp-v0',JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>'$'+n.toFixed(2);
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function set(p){Object.assign(S,p);render()}

const giftSvg=`<svg viewBox="0 0 120 90" width="70%"><rect x="10" y="22" width="100" height="58" rx="4" fill="#e3b04b"/><rect x="54" y="22" width="12" height="58" fill="#d4584a"/><rect x="10" y="44" width="100" height="10" fill="#d4584a"/><path d="M60 22c-10-14-26-12-22-2 3 6 14 4 22 2zm0 0c10-14 26-12 22-2-3 6-14 4-22 2z" fill="#e06b5a"/></svg>`;
const initials=n=>n.split(/\s+/).filter(w=>/^[A-Za-z]/.test(w)).slice(0,2).map(w=>w[0].toUpperCase()).join('');
const thumb=p=>p.img==='gift'?`<div class="av" style="background:#f4f4f4">${giftSvg}</div>`:`<div class="av">${initials(p.name)}</div>`;

/* ---------- Strategies list ---------- */
function artA(){return `<svg width="230" height="130" viewBox="0 0 230 130"><rect x="10" y="4" width="210" height="46" rx="6" fill="#fff"/><rect x="20" y="16" width="26" height="24" rx="4" fill="#3b5bfd"/><rect x="56" y="20" width="130" height="5" rx="2" fill="#c8d3fb"/><rect x="56" y="31" width="74" height="5" rx="2" fill="#8ea6fb"/><text x="200" y="33" fill="#3b5bfd" font-size="14">+</text><rect x="22" y="58" width="190" height="34" rx="5" fill="#f5f7fe"/><rect x="32" y="66" width="20" height="18" rx="3" fill="#c8d3fb"/><rect x="62" y="73" width="130" height="4" rx="2" fill="#dbe3fd"/><rect x="34" y="98" width="166" height="28" rx="5" fill="#f5f7fe"/><rect x="44" y="104" width="16" height="15" rx="3" fill="#dbe3fd"/><rect x="70" y="110" width="110" height="4" rx="2" fill="#e5eafd"/></svg>`}
function artB(){return `<svg width="240" height="90" viewBox="0 0 240 90"><rect x="2" y="2" width="236" height="86" rx="6" fill="#fff" stroke="#e6eafb"/><rect x="14" y="14" width="26" height="24" rx="4" fill="#3b5bfd"/><rect x="50" y="18" width="176" height="5" rx="2" fill="#dbe3fd"/><rect x="50" y="29" width="76" height="5" rx="2" fill="#c8d3fb"/><rect x="14" y="50" width="212" height="6" rx="3" fill="#dbe3fd"/><rect x="14" y="50" width="174" height="6" rx="3" fill="#3b5bfd"/><rect x="14" y="66" width="38" height="4" rx="2" fill="#e5eafd"/><text x="164" y="72" fill="#3b5bfd" font-size="7" font-weight="700">FREE SHIPPING</text></svg>`}
function artC(){return `<svg width="240" height="80" viewBox="0 0 240 80"><rect x="2" y="2" width="236" height="76" rx="6" fill="#fff"/><rect x="14" y="44" width="9" height="20" fill="#c8d3fb"/><rect x="27" y="30" width="9" height="34" fill="#8ea6fb"/><rect x="40" y="12" width="9" height="52" fill="#3b5bfd"/><rect x="66" y="28" width="110" height="5" rx="2" fill="#dbe3fd"/><rect x="66" y="40" width="70" height="5" rx="2" fill="#8ea6fb"/><path d="M68 62l4-6 4 6z" fill="#3b5bfd"/><rect x="80" y="57" width="34" height="4" rx="2" fill="#e5eafd"/></svg>`}
function artD(){return `<svg width="214" height="110" viewBox="0 0 214 110"><rect x="2" y="2" width="210" height="46" rx="6" fill="#fff"/><rect x="12" y="12" width="26" height="26" rx="4" fill="#3b5bfd"/><rect x="48" y="17" width="134" height="5" rx="2" fill="#dbe3fd"/><rect x="48" y="28" width="66" height="5" rx="2" fill="#8ea6fb"/><text x="192" y="27" fill="#3b5bfd" font-size="8" font-weight="700">#1</text><rect x="2" y="58" width="100" height="44" rx="5" fill="#f5f7fe"/><rect x="12" y="66" width="16" height="16" rx="3" fill="#dbe3fd"/><rect x="12" y="90" width="80" height="4" rx="2" fill="#e5eafd"/><rect x="112" y="58" width="100" height="44" rx="5" fill="#f5f7fe"/><rect x="122" y="66" width="16" height="16" rx="3" fill="#dbe3fd"/><rect x="122" y="90" width="80" height="4" rx="2" fill="#e5eafd"/></svg>`}
const TEMPLATES=[
  {k:'ai',pill:'Post-purchase',t:'AI Recommended offers',d:'Top-converting offers, added right after checkout in one click.',art:artA},
  {k:'fs',pill:'Thank-you & Order status',t:'Free Shipping upgrade',d:'Nudge orders near the free-shipping threshold to add more.',art:artB},
  {k:'aov',pill:'Thank-you & Order status',t:'AOV boost during editing',d:'Upsell recommended items during order editing window.',art:artC},
  {k:'best',pill:'Thank-you & Order status',t:'Bestseller upsell',d:'Pick your bestseller & recommend it after purchase.',art:artD},
];
function listView(){
  return `
  <div class="langrow"><button class="btn lang">English ⌄</button></div>
  <div class="head"><div class="t"><h1>Upsell strategies</h1><p class="sub">Create targeted upsell campaigns for post-purchase and thank-you pages. Each strategy has its own trigger, offers, and content.</p></div>
  <button class="btn btn-dark" style="font-size:16px;padding:9px 18px" data-act="create">Create strategy</button></div>
  <div class="callout"><div class="ic"><svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="10" fill="none" stroke="#8a8a8a" stroke-width="2"/><path d="M10.5 8.5l7 4.5-7 4.5z" fill="none" stroke="#8a8a8a" stroke-width="2" stroke-linejoin="round"/></svg></div>
    <div class="tx"><h3>Want a done-for-you upsell strategy?</h3><p>Book a free 30-minute call — our team designs a custom strategy tailored to your store.</p></div>
    <button class="btn btn-blue" data-act="call">Book a strategy call</button></div>
  ${S.noticeOpen?`<div class="notice"><div class="ii">i</div><div><h4>Your upsell settings are now strategies</h4><p>We migrated your existing post-purchase, product upsell, and free-shipping settings into strategies below. Nothing changed for your buyers.</p></div><button class="x" aria-label="Dismiss" data-act="dismiss">×</button></div>`:''}
  <h2>Recommended for you</h2>
  <div class="cards">${TEMPLATES.map(t=>`<div class="tcard"><div class="art">${t.art()}</div><div class="body"><span class="pill">${t.pill}</span><h3>${t.t}</h3><p>${t.d}</p><button class="btn" data-act="tpl" data-k="${t.k}">Use this</button></div></div>`).join('')}</div>
  ${['Post-purchase','Thank-you & order status'].map(sec=>{
    const rows=S.strategies.filter(s=>s.place.toLowerCase()===sec.toLowerCase());
    return `<div class="section-h"><b>${sec}</b><span>· ${sec==='Post-purchase'?'first match wins':'one product + one free-shipping offer can stack'}</span></div>
    <div class="table">${rows.length?rows.map(r=>{const on=r.status==='on';return `<div class="row srow"><span class="grip">${on?'⠿':''}</span><span class="nm"><span class="t1">${esc(r.name)} <span class="tp">Product</span>${r.isNew?' <span class="tp new">New</span>':''}</span><span class="t2">${esc(r.meta||'All customers · 1 offer')}</span></span><span class="srev"><b>USD 0.00</b><span>30-day revenue</span></span><span class="badge ${on?'on':'draft'}">${on?'Active':'Draft'}</span><span class="mini-toggle ${on?'on':''}" aria-hidden="true"></span><button class="btn">Edit</button><button class="btn dotb" aria-label="More">···</button></div>`}).join(''):`<div class="row"><span class="meta">No strategies yet.</span></div>`}</div>`}).join('')}
  `;
}

/* ---------- Editor ---------- */
const STEPS=['Placement','Trigger','Offers','Content'];
function stepper(){
  return `<div class="stepper">${STEPS.map((s,i)=>{const n=i+1;const cls=n===S.step?'cur':(n<=S.maxStep&&n<S.step||n<S.maxStep&&n!==S.step)?'done':'';
    return `${i?'<span class="chev">›</span>':''}<button class="step ${cls}" data-act="goto" data-n="${n}"><span class="n">${cls==='done'?'✓':n}</span>${s}</button>`}).join('')}</div>`;
}
function placementStep(){
  const pp=S.placement==='pp';
  return `<div class="panel"><h3>Where should this strategy show?</h3><p class="d">Placement is set at creation and can't be changed later.</p>
  <div class="place-grid">
    <button class="pcard ${pp?'sel':''}" data-act="place" data-v="pp"><div class="art" style="background:#eceffd"><svg width="190" height="110" viewBox="0 0 190 110"><rect x="0" y="8" width="70" height="6" rx="3" fill="#c8cef5"/><rect x="0" y="22" width="40" height="6" rx="3" fill="#c8cef5"/><rect x="28" y="14" width="152" height="90" rx="10" fill="#fff" stroke="#8b93e8" stroke-width="2"/><circle cx="58" cy="44" r="15" fill="#ee9a3a"/><path d="M52 50l12-12" stroke="#fff" stroke-width="3"/><rect x="84" y="36" width="76" height="6" rx="3" fill="#c8cef5"/><rect x="84" y="49" width="50" height="6" rx="3" fill="#c8cef5"/><rect x="46" y="72" width="118" height="14" rx="7" fill="#222"/></svg></div>
      <div class="bd"><div class="tt">Post-purchase <span class="radio ${pp?'on':''}"></span></div><p>Native page shown right after payment, before the thank-you page. Supports 1-click add and offer chains.</p></div></button>
    <button class="pcard ${!pp?'sel':''}" data-act="place" data-v="ty"><div class="art" style="background:#e9f6ee"><svg width="200" height="124" viewBox="0 0 200 124"><rect x="6" y="6" width="188" height="112" rx="12" fill="#fff" stroke="#9fd5b2" stroke-width="2"/><circle cx="100" cy="38" r="20" fill="#e4f4ea"/><path d="M90 38l7 7 13-14" fill="none" stroke="#1f8f45" stroke-width="4"/><rect x="48" y="70" width="104" height="7" rx="3" fill="#d9d9d9"/><rect x="66" y="83" width="68" height="6" rx="3" fill="#e5e5e5"/><rect x="24" y="98" width="46" height="10" rx="5" fill="#d9eedf"/><rect x="122" y="98" width="54" height="10" rx="5" fill="#2e8b57"/></svg></div>
      <div class="bd"><div class="tt">Thank-you &amp; order status <span class="radio ${!pp?'on':''}"></span></div><p>Embedded block on the thank-you and order status pages. Product offer or free-shipping upgrade.</p></div></button>
  </div>
  <div class="hr"></div>
  <div class="field-h"><label for="nm">Strategy name (internal)</label><span class="tag-ai">Auto-generated · editable</span></div>
  <input class="input" id="nm" data-bind="name" value="${esc(S.name)}">
  </div>
  <div class="navrow"><span></span><button class="btn btn-dark" data-act="next">Next: Trigger</button></div>`;
}
const COND_LABEL={product:'Product',collection:'Collection',value:'Order Value',country:'Shipping Country/Region',tag:'Customer Tag'};
function triggerStep(){
  const all=S.allCustomers;
  return `<div class="panel"><h3>Trigger</h3><p class="d">Which orders this strategy applies to.</p>
  <button class="checkcard ${all?'':'off'}" data-act="allc"><span class="cb ${all?'on':''}">${all?'✓':''}</span><span><b>Show this strategy to all customers</b><span>No conditions — every matching order sees this strategy.</span></span></button>
  <div class="or">OR</div>
  <h3 style="font-size:17px">Add a condition</h3>
  <p class="d" style="font-size:15px">Uncheck "Show this strategy to all customers" above to add conditions.</p>
  <div class="chips">${Object.entries(COND_LABEL).map(([k,v])=>`<button class="chip ${S.conds.includes(k)?'added':''}" data-act="cond" data-k="${k}" ${all?'disabled':''}>+ ${v}</button>`).join('')}</div>
  ${!all?S.conds.map(k=>`<div class="cond"><b style="min-width:150px">${COND_LABEL[k]}</b><input class="input" placeholder="${k==='value'?'Greater than $50':'Choose '+COND_LABEL[k].toLowerCase()}" id="c-${k}"><button class="link" data-act="cond" data-k="${k}">Remove</button></div>`).join(''):''}
  <div class="hr"></div>
  <div class="toggle-row"><div><h3 style="font-size:17px">Schedule</h3><p class="d" style="font-size:15px">Always on by default. Set a date range to run it for a limited time.</p></div><button class="toggle ${S.schedule?'on':''}" data-act="sched" aria-label="Schedule"></button></div>
  ${S.schedule?`<div class="dates"><input class="input" type="date" id="d1" aria-label="Start date"><input class="input" type="date" id="d2" aria-label="End date"></div>`:''}
  </div>
  <div class="navrow"><button class="btn" data-act="prev">Back</button><button class="btn btn-dark" data-act="next">Next: Offers</button></div>`;
}
const SOURCES={single:'Single product',multi:'Multiple products',coll:'Collection(s)',ai:'AI recommendations',recent:'Recently viewed products'};
function sourceBlock(prefix){
  const src=S[prefix==='fb'?'fbSource':'source'], picked=S[prefix==='fb'?'fbPicked':'picked'], dOn=S[prefix==='fb'?'fbDiscountOn':'discountOn'];
  let body='';
  if(src==='single'||src==='multi') body=`${picked.length?`<div class="chosen">${picked.map(id=>{const p=PRODUCTS.find(x=>x.id===id);return `<div class="it">${thumb(p)}<span>${esc(p.name)}</span><b>${money(p.price)}</b></div>`}).join('')}</div>`:''}<button class="addbtn" data-act="pick" data-p="${prefix}">${picked.length?'Change product':(src==='multi'?'+ Select products':'+ Select product')}</button>`;
  else if(src==='coll') body=`<button class="addbtn" data-act="pickc" data-p="${prefix}">+ Select collection</button>`;
  else if(src==='ai') body=`<div class="aiinfo">Products are chosen automatically for each order based on what the buyer purchased.</div>`;
  else body=`<div class="aiinfo">Shows products the buyer viewed during their session.</div>`;
  return `<label for="${prefix}-src" style="display:block;margin-top:20px;font-size:16px">Offer source</label>
  <select class="input sel" id="${prefix}-src" data-src="${prefix}">${Object.entries(SOURCES).map(([k,v])=>`<option value="${k}" ${k===src?'selected':''}>${v}</option>`).join('')}</select>
  ${body}
  <div class="hr" style="margin:20px 0"></div>
  <button class="chk" data-act="disc" data-p="${prefix}"><span class="cb sm ${dOn?'on':''}">${dOn?'✓':''}</span>Enable discount</button>
  ${dOn&&prefix!=='fb'?`<div class="disc"><select class="input sel" id="dt" data-bind="discType"><option value="pct" ${S.discType==='pct'?'selected':''}>Percentage</option><option value="amt" ${S.discType==='amt'?'selected':''}>Fixed amount</option></select><input class="input" id="dv" type="number" min="0" data-bind="discVal" value="${S.discVal}"></div>`:''}`;
}
function offersStep(){
  const p1=S.picked[0]&&PRODUCTS.find(p=>p.id===S.picked[0]);
  const p1name=S.offerType==='sub'?'Subscription upgrade':S.source==='ai'?'AI recommendations':S.source==='recent'?'Recently viewed products':S.source==='coll'?'Collection':p1?p1.name:'No product selected';
  return `<div class="panel"><h3>Offer flow</h3><p class="d">Buyers see Offer #1 first. Accepting leads to the next upsell; declining shows a downsell. Click an offer to edit it below.</p>
  <div class="lbl">OFFER #1</div>
  <div class="ocard"><div class="h">Offer 1</div><div class="p">${p1&&S.offerType==='one'&&(S.source==='single'||S.source==='multi')?thumb(p1):`<div class="av">${p1name==='No product selected'?'NP':initials(p1name)}</div>`}<b>${esc(p1name)}</b></div><button class="btn" data-act="editoffer">Edit offer</button></div>
  <div class="branches"><div class="branch"><span class="bpill ok">✓ Offer 1 accepted ↓</span></div><div class="branch"><span class="bpill no">✗ Offer 1 declined ↓</span></div></div>
  <div class="lbl">OFFER #2</div>
  <div class="branches" style="margin-top:0"><div><div class="slot-h">Upsell 2</div><button class="slot go" data-act="stub">+ Create offer</button></div><div><div class="slot-h">Downsell 2</div><button class="slot go" data-act="stub">+ Create offer</button></div></div>
  <div class="branches"><div class="branch"><span class="bpill ok">✓ Offer 2 accepted ↓</span></div><div class="branch"><span class="bpill no">✗ Offer 2 declined ↓</span></div></div>
  <div class="lbl">OFFER #3</div>
  <div class="branches" style="margin-top:0"><div><div class="slot-h">Upsell 3</div><div class="slot dis">Create Offer 2 first</div></div><div><div class="slot-h">Downsell 3</div><div class="slot dis">Create Offer 2 first</div></div></div>
  </div>

  <div class="panel" style="margin-top:24px" id="offer-editor">
    <div class="ed-sec"><h3 style="font-size:17px">Editing: Offer 1</h3><span class="r">The first offer every matching buyer sees</span></div>
    <h3 style="font-size:17px;margin-top:20px">Offer type</h3>
    <div class="seg"><button class="${S.offerType==='one'?'on':''}" data-act="otype" data-v="one">One-time product</button><button class="${S.offerType==='sub'?'on':''}" data-act="otype" data-v="sub">Subscription</button></div>
    ${S.offerType==='one'?sourceBlock('main'):subBlock()}
  </div>
  <div class="navrow"><button class="btn" data-act="prev">Back</button><button class="btn btn-dark" data-act="next">Next: Content</button></div>`;
}
function subBlock(){
  return `<div class="numh"><span class="c">1</span><b>Subscription flow</b><span>${S.subFlow==='A'?'Upgrade an item they bought':'Offer a new subscription product'}</span></div>
  <button class="flowopt ${S.subFlow==='A'?'on':''}" data-act="flow" data-v="A"><span class="radio ${S.subFlow==='A'?'on':''}"></span><span><b>Upgrade an item they just bought</b><span class="ft">Flow A</span><p>Offers the subscription version of a product already in the order. The unit they paid for becomes delivery #1 — nothing ships twice and nothing is charged today.</p></span></button>
  <button class="flowopt ${S.subFlow==='B'?'on':''}" data-act="flow" data-v="B"><span class="radio ${S.subFlow==='B'?'on':''}"></span><span><b>Offer a new subscription product</b><span class="ft">Flow B</span><p>For orders where nothing can be upgraded. The item is added to the original order in one click.</p></span></button>
  <div class="infobox"><span class="i">i</span><span><b>One subscription per order.</b> If the order already contains a subscription item, no further subscription offer is shown — Shopify won't accept a second one. Those buyers see the fallback offer instead.</span></div>
  ${S.subFlow==='A'?`<label for="subitem" style="display:block;margin-top:20px;font-size:16px">Which item do we offer?</label>
  <select class="input sel" id="subitem" data-bind="subItem">${['Highest value eligible item','Lowest value eligible item','First eligible item'].map(o=>`<option ${o===S.subItem?'selected':''}>${o}</option>`).join('')}</select>
  <p class="note">Only one item is offered per order, even when several are eligible.</p>`:`<button class="addbtn" data-act="pick" data-p="main">+ Select subscription product</button>`}
  <div class="hr"></div>
  <div class="numh" style="margin-top:0"><span class="c">2</span><b>Fallback configuration</b><span>Product upsell</span></div>
  <p class="d" style="font-size:15px">Shown whenever the subscription offer can't run — nothing in the order is eligible, the order already has a subscription, or the platform is unreachable. Configure it exactly like a one-time product offer.</p>
  <button class="chk" style="margin-top:16px" data-act="fbon"><span class="cb sm ${S.fallbackOn?'on':''}" style="${S.fallbackOn?'background:#303030;border-color:#303030':''}">${S.fallbackOn?'✓':''}</span>Show a product upsell instead</button>
  <p class="note" style="margin-left:34px">Turn this off to show nothing and send the buyer straight to the thank-you page.</p>
  ${S.fallbackOn?sourceBlock('fb'):''}
  <div class="infobox"><span class="i">i</span><span>Headlines, plan labels, consent text and the fallback copy are all edited in Step 4 · Content.</span></div>`;
}
function contentStep(){
  return `<div class="panel"><h3>Content</h3><p class="d">Copy for this strategy. Visual styling stays global per placement.</p>
  <label for="ct" style="display:block;margin-top:20px;font-size:16px">Section Title</label><input class="input" id="ct" data-bind="title" value="${esc(S.title)}">
  <label for="cd" style="display:block;margin-top:20px;font-size:16px">Description</label><textarea class="input" id="cd" data-bind="desc">${esc(S.desc)}</textarea>
  <label for="cc" style="display:block;margin-top:20px;font-size:16px">CTA Button Text</label><input class="input short" id="cc" data-bind="cta" value="${esc(S.cta)}">
  <label for="cs" style="display:block;margin-top:20px;font-size:16px">Skip / Decline Text</label><input class="input short" id="cs" data-bind="skip" value="${esc(S.skip)}">
  <div class="hr"></div>
  <label for="ccol" style="display:block;font-size:16px">Discounted Price Color</label>
  <select class="input sel short" id="ccol" data-bind="color"><option value="green" ${S.color==='green'?'selected':''}>Green (Success)</option><option value="red" ${S.color==='red'?'selected':''}>Red (Critical)</option><option value="default" ${S.color==='default'?'selected':''}>Default</option></select>
  <button class="chk" style="margin-top:16px" data-act="swap"><span class="cb sm ${S.swap?'on':''}">${S.swap?'✓':''}</span>Swap discounted price and original price</button>
  </div>
  <div class="navrow"><button class="btn" data-act="prev">Back</button><button class="btn btn-dark" data-act="publish">Publish</button></div>`;
}
function previewProduct(){
  if(S.offerType==='one'&&(S.source==='single'||S.source==='multi')&&S.picked[0]){
    const p=PRODUCTS.find(x=>x.id===S.picked[0]);
    let price=p.price, was=null;
    if(S.discountOn){was=p.price;price=S.discType==='pct'?p.price*(1-S.discVal/100):Math.max(0,p.price-S.discVal)}
    return {p,price,was};
  }
  return {p:{name:'Sample product',img:null},price:849.15,was:999};
}
function preview(){
  const pp=S.placement==='pp';
  const col=S.color==='green'?'#1a7f37':S.color==='red'?'#c5280c':'#303030';
  const {p,price,was}=previewProduct();
  const tax=+(price*TAX).toFixed(2), total=price+tax;
  const img=p.img==='gift'?`<div class="pv-img" style="background:#f2f2f2">${giftSvg}</div>`:`<div class="pv-img">${p.name==='Sample product'?'SP':initials(p.name)}</div>`;
  const priceHtml=was?(S.swap?`<span style="color:${col}">${money(price)}</span> <s>${money(was)}</s>`:`<s>${money(was)}</s><span style="color:${col};font-weight:600">${money(price)}</span>`):`<span style="color:${col};font-weight:600">${money(price)}</span>`;
  let main;
  if(!pp){
    main=`<div class="ty"><div class="ok"><i>✓</i><div><div style="color:var(--fg-2)">Order #1042</div><div style="font-size:22px;font-weight:700;color:var(--ink)">Thank you, Alex!</div></div></div>
      <div class="blk">${img}<div style="flex:1;min-width:0"><div style="font-weight:600;color:var(--ink)">${esc(S.title)}</div><div>${esc(p.name)} · ${priceHtml}</div></div></div>
      <button class="pv-cta" style="font-size:16px;padding:12px">${esc(S.cta)}</button></div>`;
  } else if(S.offerType==='sub'){
    main=`<div class="pv-main">${`<div class="pv-img">SP</div>`}<div class="pv-info"><div class="o">Offer 1</div><div class="n">Sample product</div><div class="pr"><span style="color:${col};font-weight:600">Subscribe &amp; save 15%</span></div><div class="ds">${esc(S.desc)}</div>
      <div class="pv-lines"><div><span>Final Price</span><span><s style="color:var(--fg-2)">$1061.44</s> $902.22</span></div><div><span>Refund</span><span style="color:var(--green);font-weight:600">$159.22</span></div><div class="b"><span>Then $902.22 every 30 days</span></div></div>
      <label class="consent"><input type="checkbox" id="consent" ${S.consent?'checked':''} data-act-chg="consent"><span>One or more items in your cart is a deferred or subscription purchase. By continuing with your payment, you agree that your payment method will automatically be charged at the price and frequency listed on this page until it ends or you cancel. All cancellations are subject to the <a>cancellation policy</a>.</span></label>
      <button class="pv-cta" ${S.consent?'':'disabled'}>Subscribe &amp; save 15%</button><button class="pv-skip">${esc(S.skip)}</button></div></div>`;
  } else {
    main=`<div class="pv-main">${img}<div class="pv-info"><div class="o">Offer 1</div><div class="n">${esc(p.name)}</div><div class="pr">${priceHtml}</div><div class="ds">${esc(S.desc)}</div>
      <div class="pv-lines"><div><span>Shipping</span><b>Free</b></div><div><span>Taxes</span><b>${money(tax)}</b></div></div>
      <button class="pv-cta">${esc(S.cta)} • ${money(total)} USD</button><button class="pv-skip">${esc(S.skip)}</button></div></div>`;
  }
  return `<div class="pv"><div class="pv-h"><b>Live preview</b><div class="dev"><button class="${S.device==='desktop'?'on':''}" data-act="dev" data-v="desktop" aria-label="Desktop"><svg width="20" height="18" viewBox="0 0 20 18"><rect x="2" y="2" width="16" height="10" rx="1.5" fill="none" stroke="#303030" stroke-width="1.8"/><path d="M6 16h8M10 12v4" stroke="#303030" stroke-width="1.8"/></svg></button><button class="${S.device==='mobile'?'on':''}" data-act="dev" data-v="mobile" aria-label="Mobile"><svg width="14" height="20" viewBox="0 0 14 20"><rect x="2" y="1.5" width="10" height="17" rx="2" fill="none" stroke="#303030" stroke-width="1.8"/><path d="M6 15h2" stroke="#303030" stroke-width="1.8"/></svg></button></div></div>
    <div class="pv-body"><div class="pv-frame ${S.device==='mobile'?'mob':''}">${pp?`<div class="pv-top">Before you go!</div><div class="pv-bar">${esc(S.title)} <b>10:00</b></div>`:''}${main}</div></div></div>
    <div class="setup"><div class="h"><span>Placement setup</span><button class="link" data-act="setup">${S.connected?'Manage':'Set up'}</button></div>
      <div class="r"><span class="dot ${S.connected?'ok':''}"></span><span>${pp?'Post-purchase app · Shopify Settings → Checkout':'App block · Thank-you & order status pages'}</span><span class="badge ${S.connected?'on':'warn'}">${S.connected?'Connected':'Not connected'}</span></div></div>
    <div class="caption">${S.offerType==='sub'&&pp?'Subscription upgrade':'Product upsell'} · ${pp?'post-purchase':'thank-you'}</div>`;
}
function editorView(){
  const steps=[placementStep,triggerStep,offersStep,contentStep];
  return `<div class="ed-head"><button class="back" data-act="back" aria-label="Back">‹</button><div class="t"><h1>${esc(S.name||'Untitled strategy')}</h1><div class="s">${S.placement==='pp'?'Post-purchase':'Thank-you & order status'}</div></div>
    <div class="acts"><button class="btn" data-act="draft">Save as draft</button><button class="btn btn-dark" data-act="publish">Publish</button></div></div>
    ${stepper()}
    <div class="ed-grid"><div style="min-width:0">${steps[S.step-1]()}</div><div style="min-width:0">${preview()}</div></div>`;
}

/* ---------- Modals ---------- */
function pickerModal(prefix,coll){
  const multi=!coll&&S[prefix==='fb'?'fbSource':'source']==='multi';
  let sel=[...(S[prefix==='fb'?'fbPicked':'picked'])];
  const L=$('#layer');
  const draw=()=>{L.innerHTML=`<div class="modal-bg" data-close="1"><div class="modal" role="dialog" aria-label="Select"><div class="mh"><span>${coll?'Select collections':multi?'Select products':'Select product'}</span><button class="link" data-close="1">✕</button></div>
    <div class="mb">${coll?COLLECTIONS.map(c=>`<button class="prow" data-c="${c}"><span>${c}</span></button>`).join(''):PRODUCTS.map(p=>`<button class="prow" data-id="${p.id}"><span class="${multi?'cb sm':'radio'} ${sel.includes(p.id)?'on':''}" style="${multi&&sel.includes(p.id)?'':''}">${multi&&sel.includes(p.id)?'✓':''}</span>${thumb(p)}<span>${esc(p.name)}</span><b>${money(p.price)}</b></button>`).join('')}</div>
    <div class="mf"><button class="btn" data-close="1">Cancel</button><button class="btn btn-dark" data-ok="1">Select</button></div></div></div>`};
  draw();
  L.onclick=e=>{
    const t=e.target.closest('[data-close],[data-ok],[data-id],[data-c]');if(!t)return;
    if(t.dataset.close&&(t===e.target||t.tagName==='BUTTON')){L.innerHTML='';return}
    if(t.dataset.id){const id=t.dataset.id;sel=multi?(sel.includes(id)?sel.filter(x=>x!==id):[...sel,id]):[id];draw();return}
    if(t.dataset.c){L.innerHTML='';toast(`Collection "${t.dataset.c}" selected`);return}
    if(t.dataset.ok){L.innerHTML='';set(prefix==='fb'?{fbPicked:sel}:{picked:sel})}
  };
}
function setupModal(){
  const L=$('#layer');
  const pp=S.placement==='pp';
  L.innerHTML=`<div class="modal-bg" data-close="1"><div class="modal" role="dialog" aria-label="Placement setup"><div class="mh"><span>Placement setup</span><button class="link" data-close="1">✕</button></div>
    <div class="mb" style="padding:16px 20px;font-size:15px">${pp?`<p style="margin-top:0">In Shopify admin go to <b>Settings → Checkout → Post-purchase page</b>, select <b>CP: Order Editing &amp; Upsell</b>, and save.</p>`:`<p style="margin-top:0">In the checkout editor, add the ClickPost app block to the <b>Thank-you</b> and <b>Order status</b> pages, then save.</p>`}
    <p style="color:var(--fg-2)">Prototype note: the real flow for this button wasn't captured in the screenshots. This simulates the merchant completing it.</p></div>
    <div class="mf"><button class="btn" data-close="1">Cancel</button><button class="btn btn-dark" data-ok="1">Mark as connected</button></div></div></div>`;
  L.onclick=e=>{const t=e.target.closest('[data-close],[data-ok]');if(!t)return;
    if(t.dataset.close&&(t===e.target||t.tagName==='BUTTON')){L.innerHTML='';return}
    if(t.dataset.ok){L.innerHTML='';set({connected:true});toast('Placement connected')}};
}

/* ---------- Events ---------- */
function openEditor(extra){S=Object.assign(S,{view:'editor',step:1,maxStep:1,placement:'pp',name:'Post-purchase upsell',offerType:'one',source:'single',picked:[],discountOn:false},extra||{});render();window.scrollTo(0,0)}
root.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||b.closest('#layer'))return;
  const a=b.dataset.act;
  switch(a){
    case 'create': openEditor(); break;
    case 'tpl': {const k=b.dataset.k;
      if(k==='ai') openEditor({name:'AI Recommended offers',source:'ai'});
      else openEditor({placement:'ty',name:TEMPLATES.find(t=>t.k===k).t});
      toast('Prototype assumption: template pre-fills placement + name'); break;}
    case 'call': toast('Opens booking page'); break;
    case 'dismiss': set({noticeOpen:false}); break;
    case 'back': set({view:'list'}); window.scrollTo(0,0); break;
    case 'goto': {const n=+b.dataset.n; set({step:n,maxStep:Math.max(S.maxStep,n)}); break;}
    case 'next': set({step:S.step+1,maxStep:Math.max(S.maxStep,S.step+1)}); window.scrollTo(0,0); break;
    case 'prev': set({step:S.step-1}); window.scrollTo(0,0); break;
    case 'place': {const v=b.dataset.v; set({placement:v,name:S.name==='Post-purchase upsell'||S.name==='Thank-you upsell'?(v==='pp'?'Post-purchase upsell':'Thank-you upsell'):S.name,connected:false}); break;}
    case 'allc': set({allCustomers:!S.allCustomers,conds:S.allCustomers?S.conds:[]}); break;
    case 'cond': {const k=b.dataset.k; set({conds:S.conds.includes(k)?S.conds.filter(x=>x!==k):[...S.conds,k]}); break;}
    case 'sched': set({schedule:!S.schedule}); break;
    case 'editoffer': root.querySelector('#offer-editor').scrollIntoView({behavior:'smooth'}); break;
    case 'stub': toast('Upsell/Downsell 2 editor not replicated in v0'); break;
    case 'otype': set({offerType:b.dataset.v}); break;
    case 'flow': set({subFlow:b.dataset.v}); break;
    case 'fbon': set({fallbackOn:!S.fallbackOn}); break;
    case 'disc': b.dataset.p==='fb'?set({fbDiscountOn:!S.fbDiscountOn}):set({discountOn:!S.discountOn}); break;
    case 'pick': pickerModal(b.dataset.p==='fb'?'fb':'main',false); break;
    case 'pickc': pickerModal(b.dataset.p==='fb'?'fb':'main',true); break;
    case 'swap': set({swap:!S.swap}); break;
    case 'dev': set({device:b.dataset.v}); break;
    case 'setup': setupModal(); break;
    case 'draft': saveStrategy('draft'); break;
    case 'publish': saveStrategy('on'); break;
  }
});
function saveStrategy(status){
  const place=S.placement==='pp'?'Post-purchase':'Thank-you & order status';
  S.strategies=[{name:S.name||'Untitled strategy',place,status},...S.strategies];
  S.view='list';render();window.scrollTo(0,0);
  toast(status==='on'?(S.connected?'Strategy published':'Strategy published (placement still not connected)'):'Saved as draft');
}
root.addEventListener('input',e=>{
  const k=e.target.dataset.bind;if(!k)return;
  S[k]=e.target.type==='number'?+e.target.value:e.target.value;
  // update only preview + header to keep focus
  const g=root.querySelector('.ed-grid > div:last-child'); if(g) g.innerHTML=preview();
  if(k==='name'){const h=root.querySelector('.ed-head h1'); if(h) h.textContent=S.name||'Untitled strategy'}
});
root.addEventListener('change',e=>{
  if(e.target.dataset.src){const p=e.target.dataset.src; set(p==='fb'?{fbSource:e.target.value,fbPicked:[]}:{source:e.target.value,picked:[]})}
  else if(e.target.dataset.actChg==='consent'){set({consent:e.target.checked})}
  else if(e.target.tagName==='SELECT'&&e.target.dataset.bind){render()}
});
function render(){root.innerHTML=S.view==='list'?listView():editorView();save()}
render();

window.CPv0={reset(){try{sessionStorage.removeItem('cp-v0')}catch(e){}S=fresh();document.getElementById('layer').innerHTML='';render();}};
})();
