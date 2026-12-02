/* App home: the page merchants land on when they open CP: Order Editing & Upsell.
   v0 = replica of today's home (screenshot 12, 25 Nov 2026).
   v1 = the same page plus a setup card, because new merchants land here, not on Upsell. */
(function(){
const root=document.getElementById('app-home');
const STORE='Gully Labs';
const DATES=['Oct 26','Oct 29','Nov 1','Nov 4','Nov 7','Nov 10','Nov 13','Nov 16','Nov 19','Nov 22'];
let V='v1', tile=0;

function chart(){
  const y=v=>20+(10-v)/10*200;
  return `<div class="hc">
    <svg viewBox="0 0 1000 240" preserveAspectRatio="none" class="hc-svg" aria-label="Total edits, last 30 days: 0 every day">
      ${[10,5,0].map(v=>`<line x1="40" x2="1000" y1="${y(v)}" y2="${y(v)}" stroke="#e8e8e8" vector-effect="non-scaling-stroke"/>`).join('')}
      <line x1="60" x2="980" y1="${y(0)}" y2="${y(0)}" stroke="#2a9d8f" stroke-width="2" vector-effect="non-scaling-stroke"/>
      <line x1="60" x2="980" y1="${y(0)}" y2="${y(0)}" stroke="#7fb8ff" stroke-width="2" stroke-dasharray="3 5" vector-effect="non-scaling-stroke"/>
    </svg>
    <div class="hc-y"><span>10</span><span>5</span><span>0</span></div>
    <div class="hc-x">${DATES.map(d=>`<span>${d}</span>`).join('')}</div>
    <div class="hc-leg"><span><i class="l1"></i>Total Edits</span><span><i class="l2"></i>Previous period</span></div>
  </div>`;
}

function setupCard(){
  if(V!=='v1') return '';
  const st=window.CPv1?window.CPv1.status():{created:false,live:false};
  if(st.demo) return `<div class="hs-card live"><span class="hs-dot"></span><div class="hs-t"><b>6 upsell offers are live</b><span>₹48,250 added in the last 30 days · demo data</span></div><button class="btn" data-h="upsell">View</button></div>`;
  if(st.attention) return `<div class="an"><div class="an-h"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M10 3l8 14H2z"/><path d="M10 8v4" stroke-linecap="round"/><circle cx="10" cy="14.6" r=".9" fill="currentColor" stroke="none"/></svg><b>Action needed</b></div><div class="an-b"><p>Make sure to select "CP: Order Editing &amp; Upsell" in the Shopify checkout settings under the "Post-purchase page" section. This is required to show ClickPost post-purchase offers to your customers.</p><div class="an-a"><button class="btn" data-h="upsell">Enable setting</button><button class="btn" data-h="upsell">Refresh</button></div></div></div>`;
  if(st.live) return `<div class="hs-card live"><span class="hs-dot"></span><div class="hs-t"><b>Post-purchase upsell is live</b><span>${st.offer?st.offer+' · ':''}reaching about ${st.pct}% of orders</span></div><button class="btn" data-h="upsell">View</button></div>`;
  return `<div class="hs-card">
    <div class="hs-ic">
      <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#2c54d8"/><path d="M12 22l8-11 8 11h-5v7h-6v-7z" fill="#fff"/></svg>
    </div>
    <div class="hs-t"><b>${st.created?'Finish setting up post-purchase upsell':'Add your first post-purchase upsell'}</b>
      <span>${st.created?'Your offer is saved. Connect checkout to start earning.':'Offer an add-on right after payment. Set up in about a minute, nothing goes live until you say so.'}</span></div>
    <div class="hs-a">${st.created?'<button class="btn btn-dark" data-h="upsell">Finish setup</button>':'<button class="link" data-h="manual">Set up manually</button><button class="btn btn-dark" data-h="auto">Build my first offer</button>'}</div>
  </div>`;
}

function render(v){
  if(v) V=v;
  const st=V==='v1'&&window.CPv1?window.CPv1.status():null;
  const demo=st&&st.demo, rev=demo?'₹48,250':'USD 0.00';
  const tiles=[
    ['Total Edits','0',''],
    ['Support Cost Savings','USD 0.00','USD 5 avg saved per edit'],
    ['Upsell Revenue Added',rev,demo?'From 113 completed upsells':'From 0 completed upsells'],
  ];
  root.innerHTML=`
  <div class="langrow"><button class="btn lang">English ⌄</button></div>
  <div class="hh"><h1>Hi, ${STORE} team! <span aria-hidden="true">👋</span></h1><p>Enhance your order management with customizable editing options</p></div>
  ${V==='v1'&&window.CPv1?window.CPv1.connCard():''}
  ${setupCard()}
  <section class="hov">
    <div class="hov-h"><div><b>Overview</b><span>Last 30 days</span></div><button class="link">Detailed analytics →</button></div>
    <div class="hov-tiles">${tiles.map((t,i)=>`<button class="hov-t ${tile===i?'on':''}" data-tile="${i}"><span>${t[0]}</span><b>${t[1]}</b>${t[2]?`<small>${t[2]}</small>`:''}</button>`).join('')}</div>
    ${chart()}
  </section>
  <div class="notice hn"><div class="ii">i</div><div><p>Get deeper insights into order edits, upsells and support savings in Analytics.</p></div></div>`;
}

root.addEventListener('click',e=>{
  const ca=e.target.closest('[data-a]'); if(ca&&window.CPv1){window.CPv1.act(ca.dataset.a,ca.dataset.v);return}
  const t=e.target.closest('[data-tile]'); if(t){tile=+t.dataset.tile;render();return}
  const h=e.target.closest('[data-h]'); if(!h) return;
  const a=h.dataset.h;
  if(a==='upsell') window.CPnav('upsell');
  if(a==='auto') window.CPnav('upsell',()=>window.CPv1.start('auto'));
  if(a==='manual') window.CPnav('upsell',()=>window.CPv1.start('manual'));
});

window.CPhome={render};
})();
