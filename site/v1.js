/* ClickPost post-purchase setup — v1 draft (editor-based)
   Structure: ClickPost's own strategy editor (stepper + form + live preview).
   Inspired by Kaching: every step arrives pre-filled from store data, real-product preview,
   discount tiles, coverage view, and a final "Go live" step that connects checkout and ends LIVE.
   No AI: products come from rules (bought together / best seller), text from templates.
   Follow-up rule: a declined offer is never repeated. Follow-up shows a different product,
   and the thank-you page only targets buyers who skipped the post-purchase page. */
(function(){
const root=document.getElementById('app-v1');
const layer=()=>document.getElementById('layer');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2800)}

/* ---------- Example store data (dev store) ---------- */
const board=(a,b)=>`<svg class="th" viewBox="0 0 80 80" aria-hidden="true"><g transform="rotate(-35 40 40)"><rect x="31" y="4" width="18" height="72" rx="9" fill="${a}"/><rect x="31" y="4" width="18" height="72" rx="9" fill="none" stroke="#111" stroke-opacity=".25" stroke-width="1"/><path d="M31 30h18M31 50h18" stroke="${b}" stroke-width="5"/><path d="M34 12h12M34 68h12" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/><rect x="29" y="24" width="22" height="6" rx="2" fill="#222"/><rect x="29" y="50" width="22" height="6" rx="2" fill="#222"/><path d="M33 24v-3h14v3M33 56v3h14v-3" fill="none" stroke="#444" stroke-width="1.6"/></g></svg>`;
const wax=()=>`<svg class="th" viewBox="0 0 60 60" aria-hidden="true"><path d="M10 27l22-9 18 9-22 9z" fill="#f4d35e"/><path d="M10 27v13l18 9V36z" fill="#d9a92a"/><path d="M28 36v13l22-9V27z" fill="#e8bb36"/></svg>`;
const gift=()=>`<svg class="th" viewBox="0 0 60 60" aria-hidden="true"><rect x="8" y="20" width="44" height="30" rx="3" fill="#e3b04b"/><rect x="26" y="20" width="8" height="30" fill="#d4584a"/><rect x="8" y="30" width="44" height="6" fill="#d4584a"/><path d="M30 20c-6-9-16-7-13-1 2 4 9 2 13 1zm0 0c6-9 16-7 13-1-2 4-9 2-13 1z" fill="#e06b5a"/></svg>`;
const shoe=(up,acc,sole)=>`<svg class="th" viewBox="0 0 80 80" aria-hidden="true"><path d="M8 52c0-6 3-10 8-12l10-4c4-2 6-6 8-10l2-4c1-2 4-2 5 0 3 6 8 10 15 12 8 2 14 6 16 12v4H8z" fill="${up}"/><path d="M8 52h64v4c0 3-2 5-5 5H13c-3 0-5-2-5-5z" fill="${sole}"/><path d="M8 56h64" stroke="#000" stroke-opacity=".12" stroke-width="1.5"/><path d="M30 38l6 4M34 34l6 4M38 30l6 4" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/><path d="M50 40c4 2 8 4 9 9" fill="none" stroke="${acc}" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="46" r="2.4" fill="${acc}"/></svg>`;
const kit=()=>`<svg class="th" viewBox="0 0 80 80" aria-hidden="true"><rect x="14" y="30" width="22" height="34" rx="4" fill="#1d2b3a"/><rect x="18" y="22" width="14" height="10" rx="2" fill="#e85d2a"/><rect x="17" y="42" width="16" height="10" rx="2" fill="#fff"/><path d="M20 47h10" stroke="#1d2b3a" stroke-width="2"/><rect x="42" y="44" width="28" height="12" rx="4" fill="#c99a62"/><path d="M44 56v6M49 56v6M54 56v6M59 56v6M64 56v6M68 56v5" stroke="#3a2a1a" stroke-width="2" stroke-linecap="round"/></svg>`;
const P={
  b3p:{name:'Gully Number 001 - Baaz Faris Black',short:'sneakers',price:4290,art:'<img class="th photo" src="img/faris-black.jpg" alt="Baaz Faris Black sneaker">'},
  hyd:{name:'Gully Number 001 - Baaz Noor Yellow',short:'sneakers',price:4290,art:'<img class="th photo" src="img/noor-yellow.jpg" alt="Baaz Noor Yellow sneaker">'},
  liq:{name:'Gully Number 001 - Dvaita Calico White',short:'sneakers',price:5990,art:'<img class="th photo" src="img/calico-white.jpg" alt="Dvaita Calico White sneaker">'},
  wax:{name:'Chhatai Yellow Socks',short:'the Chhatai socks',price:500,art:'<img class="th photo" src="img/socks-yellow.jpg" alt="Chhatai Yellow Socks">'},
  gift:{name:'Asmani Blue Socks',short:'the Asmani socks',price:500,art:'<img class="th photo" src="img/socks-blue.jpg" alt="Asmani Blue Socks">'},
  comp:{name:'Gully Number 001 - Baaz Falak Blue',short:'sneakers',price:4290,art:'<img class="th photo" src="img/falak-blue.jpg" alt="Baaz Falak Blue sneaker">'},
};
P.ph={name:'Your product',short:'',price:0,art:'<span class="ph-img"><svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true"><rect x="6" y="9" width="36" height="30" rx="4" fill="none" stroke="#b9bec6" stroke-width="2.4"/><circle cx="17" cy="19" r="3.5" fill="#b9bec6"/><path d="M8 35l11-11 8 8 5-5 9 9" fill="none" stroke="#b9bec6" stroke-width="2.4" stroke-linejoin="round"/></svg></span>'};
const ORDERS=[{id:1042,item:'b3p'},{id:1041,item:'liq'},{id:1039,item:'hyd'}];
const MIX={card:7,wallet:4,other:1,total:12};   // payment mix of last 12 orders (example)
const CATALOG=17;
const STORE='Gully Labs';   // shown as the merchant's own store name and logo (read from Shopify)
const OTHER_APP='Kaching Upsell';

/* ---------- State ---------- */
const prefilled=()=>({
  prefill:true, bannerOpen:true, name:'Best-seller add-on',
  placement:'pp', alsoTy:true, allCustomers:true, conds:[], schedule:false,
  offerType:'one', source:'together', product:null, discOn:true, disc:15,
  follow:'diff', chain:2, tyCount:3, subFreq:'month', fsPick:'auto', widgetOn:'Thank-you & order status pages', device:'mobile', pvPage:'pp', title:'', desc:'', cta:'Add to order', skip:'No thanks',
});
const scratch=()=>({
  prefill:false, bannerOpen:false, name:'Post-purchase upsell',
  placement:'pp', alsoTy:false, allCustomers:true, conds:[], schedule:false,
  offerType:'one', source:'single', product:null, discOn:false, disc:15,
  follow:'none', title:'Complete your order with this special offer', desc:"Add this item to your order before it's too late!", cta:'Add to order', skip:'Skip Offer',
});
const fresh=()=>Object.assign({
  view:'welcome', apOut:false, seen:[], connOpen:null, ppStep:0, ppAdded:null, tyAdded:[], fixOpen:false, trig:'any', moreOpen:false, ds:{shape:'rounded',price:'red',font:'theme',timer:true,urgency:true,size:true}, goal:'auto', brand:'#1E7B65', brandCustom:false, brandDetected:true, fi:0, bi:0, fsMin:5000, step:1, visited:1, created:false, live:false, strategyOn:true, successOpen:false,
  pp:'need', ty:'need', shopPick:false, guideOpen:true, showWhere:false,
  device:'desktop', pvTab:'preview', pvMode:'pp', ex:0,
}, prefilled());
let S=(()=>{try{const s=JSON.parse(sessionStorage.getItem('cp-v1'));if(s&&typeof s==='object'){const d=fresh();if(s.pp==='chk')s.pp='need';if(s.ty==='chk')s.ty='need';if(s.view==='flow'&&s.goal!=='auto'){}return Object.assign(d,s)}}catch(e){}return fresh()})();
const save=()=>{try{sessionStorage.setItem('cp-v1',JSON.stringify(S))}catch(e){}};
/* one-time cleanup: the post-purchase banner image is no longer a default section */
if(!S.mig14){const add=L=>{if(L&&!L.some(x=>x.type==='text')){const ti=L.findIndex(x=>x.type==='timer');L.splice(ti+1,0,{type:'text',tsize:14,talign:'center',tbold:true,titalic:false,tcolor:'#1a1a1a',psize:18,palign:'center',pbold:false,pitalic:false,pcolor:'#1a1a1a',pt:2,pb:2,w:100})}}; if(S.offerType==='sub')add(S.secs); (S.strats||[]).forEach(s=>{if(s.offerType==='sub')add(s.secs)}); S.mig14=true}
if(!S.mig13){const nz=z=>[12,14,16,18,24].reduce((a,b)=>Math.abs(b-z)<Math.abs(a-z)?b:a);const m13=L=>(L||[]).forEach(x=>{if(['text','image','faq'].includes(x.type)){x.pt=2;x.pb=2}if(x.type==='text'){x.tsize=nz(+x.tsize||18);x.psize=nz(+x.psize||12);x.tcolor='#1a1a1a';x.pcolor='#6d7175';if(!(x.w>=1))x.w=100}}); m13(S.secs); (S.strats||[]).forEach(s=>m13(s.secs)); S.mig13=true}
if(!S.mig12){const m12=L=>(L||[]).forEach(x=>{if(x.type==='timer'||x.type==='product'){x.pt=2;x.pb=2;x.w=100}if(x.type==='timer'){const z=+x.size||14;x.size=[12,14,16,18,24].reduce((a,b)=>Math.abs(b-z)<Math.abs(a-z)?b:a);x.color='#1a1a1a';if(!['green','yellow','red','blue'].includes(x.bg))x.bg='green';x.icol=x.icol||'orange'}}); m12(S.secs); (S.strats||[]).forEach(s=>m12(s.secs)); S.mig12=true}
if(!S.mig11){const ua=L=>(L||[]).forEach(x=>{x.hidden=false}); ua(S.secs); (S.strats||[]).forEach(s=>ua(s.secs)); S.mig11=true}
if(!S.mig10){const uh=L=>(L||[]).forEach(x=>{if(x.type==='product'||x.type==='typrods')x.hidden=false}); uh(S.secs); (S.strats||[]).forEach(s=>uh(s.secs)); S.mig10=true}
if(!S.mig9){const sn=L=>(L||[]).forEach(x=>{if(x.type==='timer'){const z=+x.size||14;x.size=[12,14,16,18,24].reduce((a,b)=>Math.abs(b-z)<Math.abs(a-z)?b:a);x.color='#1a1a1a'}}); sn(S.secs); (S.strats||[]).forEach(s=>sn(s.secs)); S.mig9=true}
if(!S.mig8){const off8=L=>(L||[]).forEach(x=>{if(x.type==='product')Object.assign(x,{dRev:false,dDesc:false,dQty:false})}); off8(S.secs); (S.strats||[]).forEach(s=>off8(s.secs)); S.mig8=true}
if(!S.mig7){const fix7=(L,o)=>{if(!L)return; L.forEach(x=>{if(x.type==='timer')Object.assign(x,{icon:true,bg:'green',cd:true,align:'left',size:15,bold:false,italic:false,color:'#1a1a1a',w:100,text:'It’s not too late to add this to your order at a special discount!',hidden:false})}); const ti=L.findIndex(x=>x.type==='timer'); if(ti>0)L.unshift(L.splice(ti,1)[0]); if(!o.title&&!o.desc){const te=L.findIndex(x=>x.type==='text'); if(te>-1)L.splice(te,1)}}; fix7(S.secs,S); (S.strats||[]).forEach(s=>fix7(s.secs,s)); S.ppStep=0; S.ppNode='o1'; S.mig7=true}
if(!S.mig6){const up6=L=>{if(L&&L.length===3&&L[0].type==='text'&&L[1].type==='timer'&&L[2].type==='product')L.splice(0,1)}; up6(S.secs); (S.strats||[]).forEach(s=>up6(s.secs)); S.mig6=true}
if(!S.mig5){const up5=L=>(L||[]).forEach(x=>{if(x.type==='timer'&&!x.icon&&x.bg==='gray'&&x.align==='center')Object.assign(x,{icon:true,bg:'green',align:'left'})}); up5(S.secs); (S.strats||[]).forEach(s=>up5(s.secs)); S.mig5=true}
if(!S.mig4){const up4=L=>{if(!L)return; L.forEach(x=>{ if(x.type==='text'&&x.tsize===16)x.tsize=20}); const ti=L.findIndex(x=>x.type==='timer'), te=L.findIndex(x=>x.type==='text'); if(ti===0&&te===1){const t=L[0];L[0]=L[1];L[1]=t}}; up4(S.secs); (S.strats||[]).forEach(s=>up4(s.secs)); S.mig4=true}
if(!S.mig3){const up3=L=>(L||[]).forEach(x=>{}); up3(S.secs); up3(S.tySecs); (S.strats||[]).forEach(s=>up3(s.secs)); if(S.title==='{first_name}, before you go!')S.title=null; S.mig3=true}
if(!S.mig2){const up=L=>(L||[]).forEach(x=>{if(x.type==='timer'&&x.text==='Your order is confirmed'){Object.assign(x,{icon:true,text:'It’s not too late to add this to your order at a special discount!',align:'left',size:15})}}); up(S.secs); up(S.tySecs); (S.strats||[]).forEach(s=>{up(s.secs);up(s.tySecs)}); S.mig2=true}
if(S.tpl===2){S.tpl=3; [S.secs].forEach(L=>(L||[]).forEach(x=>{if(x.type==='product'){x.layout='one';x.pbOn=false}}))}
if(S.tpl===4){S.tpl=3; [S.secs,S.tySecs].forEach(L=>(L||[]).forEach(x=>{if(x.type==='product'){x.layout='one';x.iOn=true} if(x.type==='typrods'&&x.layout==='list')x.layout='carousel'}))}
if(!S.noBanner){const nb=L=>Array.isArray(L)?L.filter(x=>x.type!=='image'):L; S.secs=nb(S.secs); (S.strats||[]).forEach(x=>{x.secs=nb(x.secs)}); S.noBanner=true}
let timers=[];
const clearT=()=>{timers.forEach(clearTimeout);timers=[]};
function set(p){Object.assign(S,p);render()}

/* ---------- Rules (no AI) ---------- */
const AUTO_PICK={b3p:'wax',liq:'gift',hyd:'wax'};   // best seller -> add-on bought with it
function offered(i){
  const item=ORDERS[i==null?S.ex:i].item;
  if(S.goal==='auto'&&S.source==='together'&&AUTO_PICK[item]) return AUTO_PICK[item];
  if(S.goal==='fs'){ // cheapest add-on that gets the order over the free-shipping line
    const gap=S.fsMin-P[item].price; if(gap<=0) return null;
    const c=['wax','gift'].sort((a,b)=>P[a].price-P[b].price);
    return c.find(k=>P[k].price>=gap)||c[c.length-1];
  }
  if(S.source==='together') return item==='wax'?'gift':'wax';
  if(S.source==='best') return item==='b3p'?'liq':'b3p';
  if(S.source==='collection') return 'wax';
  return S.product;
}
const followProd=()=>S.follow==='diff'?(offered()==='gift'?'wax':'gift'):S.follow==='same'?offered():null;
const discount=()=>S.discOn?S.disc:0;
const followDisc=()=>S.follow==='same'?Math.min(90,discount()+10):discount();
const fsGap=()=>S.fsMin-P[ORDERS[S.ex].item].price;
const fill=t=>String(t).replace(/\{first_name\}/g,'Alex');
const tplTitle=()=>{
  if(S.offerType==='sub') return '';
  if(S.placement==='pp'&&S.goal!=='fs'&&S.goal!=='aov') return 'Before you go!';
  if(S.goal==='fs') return fsGap()>0?`You're ${money(fsGap())} away from free shipping`:'Your order ships free';
  const o=offered();
  if(S.goal==='aov'&&o) return `Add ${P[o].short} before your order ships`;
  return o?`Add ${P[o].short} to your order`:'Complete your order with this special offer'};
const tplDesc=()=>{
  if(S.offerType==='sub') return "We'll refund the item you just bought and start your subscription instead. Your first delivery ships free. Skip or cancel anytime.";
  if(S.placement==='pp'&&S.goal!=='fs'&&S.goal!=='aov') return 'Your order is confirmed but you can still add the following for a limited time';
  const o=offered();
  if(S.goal==='fs'&&o) return `Add ${P[o].short} and the whole order ships free.`;
  if(S.goal==='aov') return `Your order hasn't shipped yet, so it goes in the same box. No new checkout.`;
  return `Goes great with your ${P[ORDERS[S.ex].item].short}. It ships in the same order. No need to re-enter payment.`};
const title=()=>S.title||tplTitle();
const desc=()=>S.desc||tplDesc();
const usesPP=()=>S.placement==='pp';
const usesTY=()=>S.placement==='ty'||S.alsoTy;
function reach(){
  const pp=usesPP()&&S.pp==='ok'?MIX.card:0;
  const ty=usesTY()&&S.ty==='ok'?(S.placement==='ty'?MIX.card+MIX.wallet:MIX.wallet):0;
  return {pp,ty,pct:Math.round((pp+ty)/MIX.total*100)};
}
function potential(){ // ignoring connection status
  const n=S.placement==='ty'?MIX.card+MIX.wallet:MIX.card+(S.alsoTy?MIX.wallet:0);
  return Math.round(n/MIX.total*100);
}
const canLive=()=>(usesPP()&&S.pp==='ok')||(usesTY()&&S.ty==='ok');
const productReady=()=>S.offerType==='sub'||S.goal==='fs'||!!offered();

/* ---------- Preview (ClickPost editor preview, real products) ---------- */
function frame(mode){
  mode=mode||S.pvMode;
  const o=ORDERS[S.ex];
  if(mode==='ty'||S.placement==='ty'){
    const pk=offered(), p=pk&&P[pk];
    const d=discount(), price=p?p.price*(1-d/100):0;
    const head=`<div class="ty"><div class="ok"><i>✓</i><div><div style="color:var(--fg-2)">Order #${o.id} · ${money(P[o.item].price)}</div><div style="font-size:22px;font-weight:700;color:var(--ink)">Thank you, Alex!</div></div></div>`;
    if(S.goal==='fs'&&!p) return head+`<div class="empty">This order is already over ${money(+S.fsMin)}, so it ships free and sees no offer.</div></div>`;
    return head+`${S.goal==='fs'?`<div class="fsbar"><i style="width:${Math.min(100,P[o.item].price/S.fsMin*100)}%"></i></div>`:''}
      <div class="blk">${p?`<div class="pv-img art">${p.art}</div>`:'<div class="pv-img">?</div>'}<div style="flex:1;min-width:0"><div style="font-weight:600;color:var(--ink)">${esc(fill(title()))}</div><div>${p?esc(p.name):'Choose a product'} · ${p?(d?`<s style="color:var(--fg-2)">${money(p.price)}</s> `:'')+`<b style="color:var(--green)">${money(price)}</b>`:''}</div>${S.goal==='fs'||S.goal==='aov'?`<div class="small" style="margin-top:4px">${esc(desc())}</div>`:''}</div></div>
      <button class="pv-cta" style="font-size:16px;padding:12px;background:${S.brand};border-color:${S.brand}" tabindex="-1">${esc(S.cta)}</button></div>`;
  }
  if(S.offerType==='sub'&&mode==='pp'){
    return `<div class="pv-top">Before you go!</div><div class="pv-bar">${esc(fill(title()))} <b>10:00</b></div>
      <div class="pv-main"><div class="pv-img art">${P[o.item].art}</div><div class="pv-info"><div class="o">Subscription upgrade</div><div class="n">${esc(P[o.item].name)}</div><div class="pr"><span style="color:var(--green);font-weight:600">Subscribe &amp; save ${discount()||10}%</span></div><div class="ds">The one you just bought becomes delivery #1. Nothing ships twice and nothing is charged today.</div>
      <button class="pv-cta" tabindex="-1" style="background:${S.brand};border-color:${S.brand}">Subscribe &amp; save</button><button class="pv-skip" tabindex="-1">${esc(S.skip)}</button></div></div>`;
  }
  const pk=mode==='follow'?followProd():offered(), p=pk&&P[pk];
  if(!p) return `<div class="pv-top">Before you go!</div><div class="empty">Choose a product in step 3 to see the preview.</div>`;
  const d=mode==='follow'?followDisc():discount();
  const price=p.price*(1-d/100), tax=+(price*0.0625).toFixed(2);
  return `<div class="pv-top">${mode==='follow'?'One more thing':'Before you go!'}</div><div class="pv-bar">${esc(mode==='follow'?`Add ${p.short} to your order`:title())} <b>${mode==='follow'?'4:52':'10:00'}</b></div>
    <div class="pv-main"><div class="pv-img art">${p.art}</div><div class="pv-info"><div class="o">${mode==='follow'?'If they say no':'Offer 1'}</div><div class="n">${esc(p.name)}</div>
      <div class="pr">${d?`<s>${money(p.price)}</s>`:''}<span style="color:var(--green);font-weight:600">${money(price)}</span>${d?` <span class="dpill g" style="margin-left:6px">SAVE ${d}%</span>`:''}</div>
      <div class="ds">${esc(mode==='follow'&&S.follow==='diff'?`Not this time? Here's something else to go with your ${P[o.item].short}.`:desc())}</div>
      <div class="pv-lines"><div><span>Shipping</span><b>Free</b></div><div><span>Taxes</span><b>${money(tax)}</b></div></div>
      <button class="pv-cta" tabindex="-1" style="background:${S.brand};border-color:${S.brand}">${esc(S.cta)} • ${money(price+tax)}</button><button class="pv-skip" tabindex="-1">${esc(S.skip)}</button></div></div>`;
}
function previewPanel(){
  if(S.view==='editor'&&S.step===2&&S.trigPv!=='preview') return covPanel();
  const both=usesPP()&&usesTY();
  const page=S.placement==='ty'?'ty':(both?(S.view==='editor'&&S.step===4?designPage():S.pvPage==='ty'?'ty':'pp'):'pp');
  const mob=S.device!=='desktop';
  const body=page==='pp'?(mob?ppPhone():ppDesk()):(mob?tyPhone():tyDesk());
  const url=STORE.toLowerCase().replace(/\s+/g,'')+'.com/checkouts/'+(page==='pp'?'post-purchase':'thank-you');
  return `<div class="pvc"><div class="pvc-h">${S.view==='editor'&&S.step===2?trigTabs():'<b>Live preview</b>'}
      ${both?`<div class="dseg"><button class="${page==='pp'?'on':''}" data-a="pvpage" data-v="pp">Post-purchase</button><button class="${page==='ty'?'on':''}" data-a="pvpage" data-v="ty">Thank-you</button></div>`:''}
      <div class="dev"><button class="${!mob?'on':''}" data-a="dev" data-v="desktop" aria-label="Laptop preview"><svg width="20" height="18" viewBox="0 0 20 18"><rect x="3" y="3" width="14" height="9" rx="1.5" fill="none" stroke="#303030" stroke-width="1.7"/><path d="M1 15h18" stroke="#303030" stroke-width="1.7" stroke-linecap="round"/></svg></button><button class="${mob?'on':''}" data-a="dev" data-v="mobile" aria-label="Phone preview"><svg width="14" height="20" viewBox="0 0 14 20"><rect x="2" y="1.5" width="10" height="17" rx="2" fill="none" stroke="#303030" stroke-width="1.7"/><path d="M6 15h2" stroke="#303030" stroke-width="1.7"/></svg></button></div><button class="pv-max" data-a="pvmax" aria-label="Open a bigger preview" title="Bigger preview"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6"/></svg></button></div>
    <div class="pvc-b ${mob?'pv-m':'pv-d'}">${mob?`<div class="pv-mob">${body}</div>`:`<div class="pv-desk">${body}</div>`}
      ${!(S.view==='editor'&&S.step===4)&&(S.ppStep||S.ppAdded||S.tyAdded.length)?'<button class="link pvc-replay" data-a="ppreset">↺ Replay</button>':''}</div></div>`;
}
/* ---------- Trigger data (Kaching-style conditions) ---------- */
const COLS=[{k:'sneakers',n:'Sneakers',c:9,items:['b3p','hyd','liq','comp']},{k:'socks',n:'Socks',c:5,items:['wax','gift']},{k:'best',n:'Bestsellers',c:6,items:['b3p','liq','wax']},{k:'new',n:'New arrivals',c:3,items:['comp','gift']}];
const COUNTRIES=["Afghanistan", "Åland Islands", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas (the)", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia (Plurinational State of)", "Bonaire, Sint Eustatius and Saba", "Bosnia and Herzegovina", "Botswana", "Bouvet Island", "Brazil", "British Indian Ocean Territory (the)", "Brunei Darussalam", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Cayman Islands (the)", "Central African Republic (the)", "Chad", "Chile", "China", "Christmas Island", "Cocos (Keeling) Islands (the)", "Colombia", "Comoros (the)", "Congo (the Democratic Republic of the)", "Congo (the)", "Cook Islands (the)", "Costa Rica", "Côte d'Ivoire", "Croatia", "Cuba", "Curaçao", "Cyprus", "Czechia", "Denmark", "Djibouti", "Dominica", "Dominican Republic (the)", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Falkland Islands (the) [Malvinas]", "Faroe Islands (the)", "Fiji", "Finland", "France", "French Guiana", "French Polynesia", "French Southern Territories (the)", "Gabon", "Gambia (the)", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guernsey", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard Island and McDonald Islands", "Holy See (the)", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran (Islamic Republic of)", "Iraq", "Ireland", "Isle of Man", "Israel", "Italy", "Jamaica", "Japan", "Jersey", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Korea (the Democratic People's Republic of)", "Korea (the Republic of)", "Kosovo", "Kuwait", "Kyrgyzstan", "Lao People's Democratic Republic (the)", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Macao", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands (the)", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia (Federated States of)", "Moldova (the Republic of)", "Monaco", "Mongolia", "Montenegro", "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands (the)", "New Caledonia", "New Zealand", "Nicaragua", "Niger (the)", "Nigeria", "Niue", "Norfolk Island", "North Macedonia", "Northern Mariana Islands (the)", "Norway", "Oman", "Pakistan", "Palau", "Palestine, State of", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines (the)", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar", "Réunion", "Romania", "Russian Federation (the)", "Rwanda", "Saint Barthélemy", "Saint Helena, Ascension and Tristan da Cunha", "Saint Kitts and Nevis", "Saint Lucia", "Saint Martin (French part)", "Saint Pierre and Miquelon", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Sint Maarten (Dutch part)", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia and the South Sandwich Islands", "South Sudan", "Spain", "Sri Lanka", "Sudan (the)", "Suriname", "Svalbard and Jan Mayen", "Sweden", "Switzerland", "Syrian Arab Republic (the)", "Taiwan (Province of China)", "Tajikistan", "Tanzania, the United Republic of", "Thailand", "Timor-Leste", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Türkiye", "Turkmenistan", "Turks and Caicos Islands (the)", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates (the)", "United Kingdom of Great Britain and Northern Ireland (the)", "United States Minor Outlying Islands (the)", "United States of America (the)", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela (Bolivarian Republic of)", "Viet Nam", "Virgin Islands (British)", "Virgin Islands (U.S.)", "Wallis and Futuna", "Western Sahara", "Yemen", "Zambia", "Zimbabwe"];
const CTYPES={
  prod:{g:'Products',t:'Order has product of…',d:'Show an offer when the order contains certain products.',kind:'pick'},
  variant:{g:'Products',t:'Order has product variant of…',d:'Show an offer when the order has a certain product variant.',kind:'pick'},
  title:{g:'Products',t:'Line item title is…',d:'Set conditions for line item title.',kind:'text',ops:['contains','does not contain','is exactly'],ph:'e.g. Socks'},
  price:{g:'Products',t:'Line item price is…',d:'Activate offer at a particular line item price.',kind:'money'},
  selling:{g:'Products',t:'Line item selling type is…',d:'Activate offer when the order has a subscription item.',kind:'sel',opts:['Subscription','One-time purchase']},
  pqty:{g:'Products',t:'Order has product quantity of…',d:'Activate offer when the order has a certain product quantity.',kind:'num'},
  subtotal:{g:'Orders',t:'Order subtotal',d:'Subtotal excludes tax and shipping.',kind:'money'},
  total:{g:'Orders',t:'Order total',d:'Total includes tax and shipping.',kind:'money'},
  oqty:{g:'Orders',t:'Order quantity',d:'The total quantity across all line items.',kind:'num'},
  lines:{g:'Orders',t:'Number of line items',d:'Number of line items in the order.',kind:'num'},
  country:{g:'Shipping',t:'Restrict by country',d:'Select a trigger country.',kind:'sel',ops:['is','is not'],opts:COUNTRIES},
  cust:{g:'Customer',t:'Customer is new or existing',d:'Show an offer based on whether the customer has ordered from the store before.',kind:'sel',opts:['New customer','Returning customer']},
  tags:{g:'Customer',t:'Customer tags',d:'Show or hide an offer based on the tags on the customer record.',kind:'text',ops:['has tag','does not have tag'],ph:'e.g. VIP'},
};
const NUM_OPS=['is greater than','is less than','is equal to','is at least','is at most'];
const CUT={prod:4,variant:5,title:3,price:3,selling:8,pqty:2,subtotal:3,total:3,oqty:2,lines:2,country:2,cust:5,tags:8};
const short=n=>String(n).replace('Gully Number 001 - ','');
const cg=()=>S.cg||(S.cg=[]);
const trigSel=()=>S.trig==='collection'?(S.trigCols||[]):(S.trigItems||[]);
const COL_IC='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="M3.5 14l4-4 3 3 2-2 4 4"/></svg>';
function coverage(){
  const t=S.trig||'any', sel=trigSel();
  let products=CATALOG, orders=MIX.total, empty=false;
  if(t==='products'){products=sel.length; orders=Math.min(MIX.total,sel.length*3); empty=!sel.length}
  if(t==='except'){products=CATALOG-sel.length; orders=Math.max(0,MIX.total-sel.length*2)}
  if(t==='collection'){let c=0; sel.forEach(k=>{const x=COLS.find(y=>y.k===k); if(x) c+=x.c}); products=Math.min(CATALOG,c); orders=Math.min(MIX.total,Math.round(products/CATALOG*MIX.total)+1); empty=!sel.length}
  cg().forEach(grp=>{if(grp.length) orders-=Math.min(...grp.map(c=>CUT[c.t]||2))});
  orders=empty?0:Math.max(products?1:0,orders);
  return {orders,products,empty};
}

/* ---------- Editor steps ---------- */
const STEPS=['Placement','Trigger','Offers','Content & design'];
function stepper(){
  return `<div class="stepper">${STEPS.map((s,i)=>{const n=i+1;
    let cls=n===S.step?'cur':'';
    const done=(S.seen||[]).includes(n);
    if(n!==S.step&&done) cls='done';
    return `${i?'<span class="chev">›</span>':''}<button class="step ${cls}" ${window.CP_LOCK&&n!==4?'disabled':`data-a="step" data-v="${n}"`}><span class="n">${cls==='done'?'✓':n}</span>${s}</button>`}).join('')}</div>`;
}
function banner(){
  if(!S.prefill||!S.bannerOpen||S.live) return '';
  return `<div class="prefill"><span class="ic">✓</span><span class="tx"><b>Pre-filled from your store.</b> Review the tabs or go live now.</span><button class="btn btn-dark" data-a="golive">Go live</button><button class="link" data-a="hidebanner" aria-label="Dismiss">✕</button></div>`;
}
const navrow=(back,next,label)=>`<div class="navrow">${back?'<button class="btn" data-a="prev">Back</button>':'<span></span>'}${next?`<button class="btn btn-dark" data-a="next">Save &amp; next</button>`:''}</div>`;
const ppArt=`<svg width="190" height="110" viewBox="0 0 190 110"><rect x="0" y="8" width="70" height="6" rx="3" fill="#c8cef5"/><rect x="0" y="22" width="40" height="6" rx="3" fill="#c8cef5"/><rect x="28" y="14" width="152" height="90" rx="10" fill="#fff" stroke="#8b93e8" stroke-width="2"/><circle cx="58" cy="44" r="15" fill="#ee9a3a"/><path d="M52 50l12-12" stroke="#fff" stroke-width="3"/><rect x="84" y="36" width="76" height="6" rx="3" fill="#c8cef5"/><rect x="84" y="49" width="50" height="6" rx="3" fill="#c8cef5"/><rect x="46" y="72" width="118" height="14" rx="7" fill="#222"/></svg>`;
const tyArt=`<svg width="200" height="124" viewBox="0 0 200 124"><rect x="6" y="6" width="188" height="112" rx="12" fill="#fff" stroke="#9fd5b2" stroke-width="2"/><circle cx="100" cy="38" r="20" fill="#e4f4ea"/><path d="M90 38l7 7 13-14" fill="none" stroke="#1f8f45" stroke-width="4"/><rect x="48" y="70" width="104" height="7" rx="3" fill="#d9d9d9"/><rect x="66" y="83" width="68" height="6" rx="3" fill="#e5e5e5"/><rect x="24" y="98" width="46" height="10" rx="5" fill="#d9eedf"/><rect x="122" y="98" width="54" height="10" rx="5" fill="#2e8b57"/></svg>`;
function stepPlacement(){
  const g=S.goal, lock=window.CP_LOCK?'pp':null, pp=S.placement==='pp', both=pp&&S.alsoTy, def={sub:'post-purchase',fs:'thank-you',aov:'thank-you'}[g];
  const card=(v,title,desc,art,bg)=>{const sel=S.placement===v, dis=!!lock&&lock!==v;
    return `<button class="pcard ${sel?'sel':''} ${dis?'dis':''}" ${dis?'disabled':`data-a="place" data-v="${v}"`}><div class="art" style="background:${bg}">${art}</div><div class="bd"><div class="tt"><span>${title}</span><span class="radio ${sel?'on':''}"></span></div><p>${desc}</p>${dis?`<span class="na">${window.CP_LOCK?'Not available in this demo':`Not used for ${GOALS[g].t}`}</span>`:''}</div></button>`};
  return `${window.CP_LOCK?`<div class="demo-note"><div><b>Demo</b><span>This prototype is for the <b>Content &amp; design</b> step. We'll open it with a sample product.</span></div><button class="btn btn-dark" data-a="demo4">Open Content &amp; design →</button></div>`:''}<div class="panel"><div class="nmf"><label for="v1nm" class="dl">Strategy name</label><input class="input" id="v1nm" data-in="name" value="${esc(S.name||'')}" maxlength="60" placeholder="e.g. Socks add-on for sneaker buyers"><span class="s">Only you see this name.</span></div>
    <h3>Where should this strategy show?</h3><p class="d">${window.CP_LOCK?'This demo uses the post-purchase page.':def?`${GOALS[g].t} usually runs on the ${def} page. You can pick either page, or both.`:'Pick a page, or show it on both.'}</p>
    <div class="place-grid">${card('pp','Post-purchase','Native page shown right after payment, before the thank-you page. Supports 1-click add and offer chains.',ppArt,'#eceffd')}${card('ty','Thank-you &amp; order status','Embedded block on the thank-you and order status pages. Product offer or free-shipping upgrade.',tyArt,'#e9f6ee')}</div>
    ${window.CP_LOCK?'':`<button class="optrow" style="margin-top:12px" data-a="bothpages"><span class="cb sm ${both?'on':''}">${both?'✓':''}</span><span><b>Show on both pages</b><span class="s">The thank-you page shows it only to buyers who skipped post-purchase, like wallet and PayPal buyers.</span></span></button>`}
    ${usesTY()?`<div class="wsel"><label for="v1wo">Show widget on</label><select id="v1wo" class="input" data-in="widgetOn">${['Thank-you & order status pages','Thank-you page only','Order status page only'].map(t=>`<option ${S.widgetOn===t?'selected':''}>${t}</option>`).join('')}</select></div>`:''}

  </div>${navrow(false,true,'Next: Trigger')}`;
}
const COND_LABEL={product:'Product',collection:'Collection',value:'Order Value',country:'Shipping Country/Region',tag:'Customer Tag'};
const MORE_LABEL={value:'Order value',country:'Shipping country',tag:'Customer tag'};
function condCard(c,gi,ci){
  const T=CTYPES[c.t], id=`${gi}|${ci}`;
  const sel=(k,opts,v)=>`<select class="input kt-sel ${k==='val'?'kt-val':''}" data-cg="${id}" data-ck="${k}" aria-label="${k==='op'?'Operator':'Value'}">${opts.map(o=>`<option ${v===o?'selected':''}>${o}</option>`).join('')}</select>`;
  let f='';
  if(T.kind==='money') f=`${sel('op',NUM_OPS,c.op)}<label class="kt-amt"><span>₹</span><input type="number" min="0" data-cg="${id}" data-ck="val" value="${esc(c.val??'')}" placeholder="0" aria-label="Amount"></label>`;
  if(T.kind==='num') f=`${sel('op',NUM_OPS,c.op)}<label class="kt-amt"><input type="number" min="0" data-cg="${id}" data-ck="val" value="${esc(c.val??'')}" placeholder="1" aria-label="Number"></label>`;
  if(T.kind==='text') f=`${sel('op',T.ops,c.op)}<input class="input kt-txt" data-cg="${id}" data-ck="val" value="${esc(c.val||'')}" placeholder="${T.ph}" aria-label="Value">`;
  if(T.kind==='sel') f=`${T.ops?sel('op',T.ops,c.op):''}${sel('val',T.opts,c.val)}`;
  if(T.kind==='pick'){const it=c.items||[]; f=it.length?`<div class="kt-chips">${it.map(k=>`<span class="kt-chip"><span class="th">${P[k].art}</span>${esc(short(P[k].name))}</span>`).join('')}<button class="btn kt-mini" data-a="cgpick" data-v="${id}">Edit</button></div>`:`<button class="btn kt-mini" data-a="cgpick" data-v="${id}">＋ Select products</button>`}
  return `<div class="kt-cond"><div class="kt-ch"><b>${T.t}</b><button class="kt-del" data-a="cgdel" data-v="${id}" aria-label="Remove condition">${TRASH}</button></div><div class="kt-f">${f}</div></div>`;
}
function stepTrigger(){
  const t=S.trig||'any', sel=trigSel(), isCol=t==='collection', G=cg();
  const opts=[['any','Any product'],['except','Any product except selected'],['products','Specific selected products'],['collection','Products in selected collections']];
  const chips=!sel.length?'':`<div class="kt-chips">${sel.map(k=>{if(isCol){const c=COLS.find(x=>x.k===k);return `<span class="kt-chip"><span class="kt-ci">${COL_IC}</span>${c.n} <em>${c.c}</em><button data-a="trigrm" data-v="${k}" aria-label="Remove ${c.n}">✕</button></span>`}
    return `<span class="kt-chip"><span class="th">${P[k].art}</span>${esc(short(P[k].name))}<button data-a="trigrm" data-v="${k}" aria-label="Remove ${esc(short(P[k].name))}">✕</button></span>`}).join('')}</div>`;
  const pick=t==='any'?'':`${chips}<button class="btn ${sel.length?'':'btn-dark'} kt-selbtn" data-a="trigpick">${sel.length?(isCol?'Edit collections':'Edit products'):`＋ ${isCol?'Select collections':'Select products'}`}</button>`;
  const grp=(g,gi)=>`<div class="kt-grp">${g.map((c,ci)=>condCard(c,gi,ci)).join('<div class="kt-or">OR</div>')}<div class="kt-or">OR</div><div class="kt-addor"><button class="btn" data-a="cgadd" data-v="${gi}">Add condition</button></div></div>`;
  return `<div class="panel kt"><h3>Trigger</h3><p class="d">Which orders show this strategy.</p>
    <div class="kt-box"><b class="kt-t">Show upsell when customer orders:</b>
      <div class="kt-radios">${opts.map(([k,l])=>`<button class="kt-r" data-a="trig" data-v="${k}"><span class="radio ${t===k?'on':''}"></span>${l}</button>`).join('')}</div>${pick}</div>
    <div class="kt-box"><b class="kt-t">AND:</b>
      ${!S.cgInfoX?`<div class="kt-info"><span class="i">ⓘ</span><span>Additional conditions for when this offer is triggered (e.g. order total is higher than ₹2,000).</span><button data-a="cginfo" aria-label="Dismiss">✕</button></div>`:''}
      ${G.map(grp).join('<div class="kt-andsep">AND</div>')}
      ${G.length?'<div class="kt-andl"><b>AND</b><span>ⓘ If you add more AND conditions, the offer only shows when the order matches all of them.</span></div>':''}
      <div class="kt-addand"><button class="btn" data-a="cgadd" data-v="new">＋ Add condition</button></div>
    </div>
    <div class="kt-sched"><div class="toggle-row"><div><b>Schedule</b><p>${S.schedule?'Runs only between these dates.':'Always on by default. Set a date range to run it for a limited time.'}</p></div><button class="toggle ${S.schedule?'on':''}" data-a="sched" role="switch" aria-checked="${!!S.schedule}" aria-label="Schedule"></button></div>
      ${S.schedule?`<div class="kt-dates"><label><span>Start date</span><input class="input" type="date" data-in="schedFrom" value="${esc(S.schedFrom||'2026-11-28')}"></label><label><span>End date</span><input class="input" type="date" data-in="schedTo" value="${esc(S.schedTo||'2026-12-31')}"></label></div>`:''}</div>
  </div>${navrow(true,true)}`;
}
function trigTabs(){const on=S.trigPv!=='preview';
  const eye='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1.5 10S4.5 4.5 10 4.5 18.5 10 18.5 10 15.5 15.5 10 15.5 1.5 10 1.5 10z"/><circle cx="10" cy="10" r="2.5"/></svg>';
  const tgt='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="9" cy="9" r="6.5"/><circle cx="9" cy="9" r="3"/><path d="M11 11l6 6" stroke-linecap="round"/></svg>';
  return `<div class="kt-tabs"><button class="${on?'on':''}" data-a="trvtab" data-v="coverage">${tgt}Coverage</button><button class="${on?'':'on'}" data-a="trvtab" data-v="preview">${eye}Preview</button></div>`}
function covPanel(){
  const cov=coverage(), t=S.trig||'any', sel=trigSel(), pct=Math.round(cov.products/CATALOG*100), opct=Math.round(cov.orders/MIX.total*100);
  const matched=t==='any'?Object.keys(P):t==='except'?Object.keys(P).filter(k=>!sel.includes(k)):t==='products'?sel:[...new Set(sel.flatMap(k=>(COLS.find(c=>c.k===k)||{items:[]}).items))];
  const tip='The share of your recent orders where this offer would show, if it were published as it is now.';
  const ct=`<div class="kt-ct">This offer <span class="kt-tip" tabindex="0" data-tip="${tip}" aria-label="${tip}">ⓘ</span>${cov.empty?'':'<span class="kt-src">From your catalog</span>'}</div>`;
  const head=`<div class="pvc-h">${trigTabs()}<span class="kt-cat">Your catalog · ${CATALOG} products</span></div>`;
  if(cov.empty) return `<div class="pvc">${head}<div class="kt-cov">${ct}<p class="kt-emp">Select ${t==='collection'?'collections':'products'} to see coverage</p><div class="kt-sk"><i class="w"></i>${[120,170,140].map(w=>`<span><i class="d"></i><i style="width:${w}px"></i><i class="e"></i></span>`).join('')}</div></div></div>`;
  const G=cg().length;
  return `<div class="pvc">${head}<div class="kt-cov">${ct}
    <div class="kt-big"><b>${cov.products} of ${CATALOG}</b><span>products trigger this offer</span></div>
    <p class="kt-ord">Shows on <b>${cov.orders} of ${MIX.total}</b> recent orders.${G?` ${G} extra condition${G>1?' groups':''} applied.`:''}</p>
    <div class="kt-bl"><span>Products in this trigger</span><span>${cov.products} of ${CATALOG}</span><b>${pct}%</b></div><div class="kt-bar"><i style="width:${pct}%"></i></div>
    <div class="kt-bl"><span>Recent orders that see it</span><span>${cov.orders} of ${MIX.total}</span><b>${opct}%</b></div><div class="kt-bar o"><i style="width:${opct}%"></i></div>
    <div class="kt-ml"><span class="kt-mh">Triggering products</span>${matched.slice(0,6).map(k=>`<div class="kt-mi"><span class="th">${P[k].art}</span><span>${esc(short(P[k].name))}</span><em>${money(P[k].price)}</em></div>`).join('')}${cov.products>matched.length?`<div class="kt-more">+ ${cov.products-matched.length} more in your catalog</div>`:''}</div>
  </div></div>`;
}
function pickModal(kind,cur,done,single){
  const L=layer(), isCol=kind==='collections'; let picked=cur.slice(), q='';
  const rows=()=>{const items=isCol?COLS.map(c=>({k:c.k,n:c.n,r:c.c,art:COL_IC})):Object.keys(P).map(k=>({k,n:P[k].name,r:money(P[k].price),art:P[k].art}));
    return items.filter(x=>!q||x.n.toLowerCase().includes(q)).map(x=>`<button class="pk-row" data-k="${x.k}"><span class="cb sm ${picked.includes(x.k)?'on':''}">${picked.includes(x.k)?'✓':''}</span><span class="pk-th">${x.art}</span><span class="pk-n">${esc(x.n)}</span><span class="pk-r">${x.r}</span></button>`).join('')||'<p class="pk-none">No matches.</p>'};
  L.innerHTML=`<div class="modal-bg" data-pk="close"><div class="modal pk-m" role="dialog" aria-label="Select ${kind}"><div class="mh"><span>Select ${kind}</span><button class="link" data-pk="close" aria-label="Close">✕</button></div>
    <div class="pk-s"><label class="pk-q"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="9" cy="9" r="5.5"/><path d="M13 13l4 4" stroke-linecap="round"/></svg><input placeholder="Search ${kind}" aria-label="Search ${kind}"></label></div>
    <div class="pk-hd"><span>${isCol?'Collection':'Product'}</span><span>${isCol?'Products':'Price'}</span></div>
    <div class="pk-list"></div>
    <div class="mf"><span class="pk-cnt"></span><span class="sp"></span><button class="btn" data-pk="close">Cancel</button><button class="btn btn-dark" data-pk="ok">Select</button></div></div></div>`;
  const draw=()=>{L.querySelector('.pk-list').innerHTML=rows(); L.querySelector('.pk-cnt').textContent=`${picked.length} ${isCol?'collection':'product'}${picked.length===1?'':'s'} selected`; L.querySelector('[data-pk="ok"]').disabled=!picked.length};
  draw();
  const inp=L.querySelector('.pk-q input'); setTimeout(()=>inp.focus(),0);
  inp.addEventListener('input',()=>{q=inp.value.toLowerCase(); draw()});
  L.onclick=e=>{const el=e.target.closest('[data-k],[data-pk]'); if(!el) return;
    if(el.dataset.k){const k=el.dataset.k; picked=single?[k]:picked.includes(k)?picked.filter(x=>x!==k):[...picked,k]; draw(); return}
    const a=el.dataset.pk;
    if(a==='close'&&(el===e.target||el.tagName==='BUTTON')){L.innerHTML='';return}
    if(a==='ok'){L.innerHTML=''; done(picked)}};
}
function condModal(gi){
  const L=layer();
  L.innerHTML=`<div class="modal-bg" data-cm="close"><div class="modal cm-m" role="dialog" aria-label="Add condition"><div class="mh"><span>Add condition</span><button class="link" data-cm="close" aria-label="Close">✕</button></div>
    <div class="cm-b">${['Products','Orders','Shipping','Customer'].map(g=>`<div class="cm-g">${g}</div>${Object.entries(CTYPES).filter(([k,v])=>v.g===g).map(([k,v])=>`<button class="cm-r" data-ct="${k}"><b>${v.t}</b><span>${v.d}</span></button>`).join('')}`).join('')}</div></div></div>`;
  L.onclick=e=>{const el=e.target.closest('[data-ct],[data-cm]'); if(!el) return;
    if(el.dataset.ct){const k=el.dataset.ct, T=CTYPES[k];
      const c={t:k,op:T.kind==='money'||T.kind==='num'?NUM_OPS[0]:T.ops?T.ops[0]:'',val:k==='country'?'India':T.kind==='sel'?T.opts[0]:'',items:[]};
      const G=cg(); let gi2=+gi; if(gi==='new'){G.push([c]); gi2=G.length-1} else G[gi2].push(c);
      L.innerHTML=''; S.allCustomers=false; render();
      if(T.kind==='pick') pickModal('products',[],arr=>{c.items=arr; render()});
      return}
    if(el.dataset.cm==='close'&&(el===e.target||el.tagName==='BUTTON')) L.innerHTML=''};
}
function stepOffers(){
  const g=S.goal, pp=usesPP(), ty=usesTY(), sub=S.offerType==='sub';
  const countSeg=`<div class="dseg">${[1,2,3,4].map(n=>`<button class="${(S.tyCount||3)===n?'on':''}" data-a="tycount" data-v="${n}">${n}</button>`).join('')}</div>`;
  if(g==='fs') return `<div class="panel"><h3>Free shipping threshold</h3><p class="d">Orders just under this amount are nudged to add one more item.</p>
      <div class="fsin"><span>Free shipping over ₹</span><input class="input" type="number" data-in="fsMin" value="${S.fsMin}"></div>
      <div class="sec-t">Suggest</div><div class="choice">${radioRow(S.fsPick!=='pick','fspick','auto','The cheapest item that unlocks free shipping','Picked per order.',true)}${radioRow(S.fsPick==='pick','fspick','pick','Products I choose','')}</div>
      <div class="sec-t">Products in the row</div>${countSeg}</div>${navrow(true,true,'Next: Content')}`;
  if(sub) return `<div class="panel"><h3>Subscription offer</h3><p class="d">Buyers turn the item into a subscription. This order becomes delivery #1, so nothing ships twice.</p>
      <div class="sec-t">Offer type</div><div class="of-seg"><button data-a="otype" data-v="one">One-time product</button><button class="on" data-a="otype" data-v="sub">Subscription</button></div>
      <div class="sec-t">Product</div>${sourceChoice()}
      <div class="sec-t">Subscriber discount</div>${discTiles(false)}
      <div class="sec-t">Delivery frequency</div><div class="dseg">${[['2w','Every 2 weeks'],['month','Every month'],['2m','Every 2 months']].map(([v,t])=>`<button class="${(S.subFreq||'month')===v?'on':''}" data-a="subfreq" data-v="${v}">${t}</button>`).join('')}</div></div>${navrow(true,true,'Next: Content')}`;
  if(g!=='aov'&&g!=='fs'&&!sub||pp&&g!=='aov') return offerFlow(!pp)+navrow(true,true);
  const cp=chainProds(), lbl=['Right after payment','If they decline','If they decline again'];
  return `<div class="panel"><h3>${g==='aov'?'What can they add?':'Which product?'}</h3>${g==='aov'?'<p class="d">Shown while the order can still be edited, so it ships in the same box.</p>':''}
      ${sourceChoice()}
      <div class="sec-t">Discount</div>${discTiles(true)}</div>
    ${pp&&g!=='aov'?`<div class="panel" style="margin-top:12px"><div class="ed-sec"><h3>Offer chain</h3><span class="r">Post-purchase · up to 3</span></div><p class="d">If a buyer declines, the next offer appears. Each one is a different product.</p>
      <div class="chain">${[0,1,2].map(i=>`<div class="chain-r ${i<chainN()?'':'off'}"><span class="chain-n">${i+1}</span><span class="chain-l">${lbl[i]}</span><span class="chain-p">${P[cp[i]].art}<b>${esc(P[cp[i]].name)}</b></span>${i===0?'<em>Always</em>':`<button class="mini-toggle ${i<chainN()?'on':''}" data-a="chain" data-v="${i+1}" aria-label="Offer ${i+1}"></button>`}</div>`).join('')}</div></div>`:''}
    ${ty?`<div class="panel" style="margin-top:12px"><h3>Thank-you page</h3><p class="d">How many products to show in the row.</p>${countSeg}</div>`:''}
    ${navrow(true,true,'Next: Content')}`;
}
function offerFlow(tyOnly){
  const f=ofl(), open=S.fOpen&&(S.fOpen==='o1'||f[S.fOpen])?S.fOpen:null;
  const T={o1:'Offer 1',u2:'Upsell 2',d2:'Downsell 2',u3:'Upsell 3',d3:'Downsell 3'};
  const prodOf=k=>k==='o1'?(S.source==='single'?S.product:offered()):f[k].product;
  const prodRow=k=>{const pk=prodOf(k);
    return pk?`<div class="of-p"><span class="of-th">${P[pk].art}</span><span><b>${esc(short(P[pk].name))}</b><small>${money(P[pk].price)}</small></span></div>`
      :'<div class="of-p"><span class="of-np">NP</span><span><b>No product selected</b></span></div>'};
  const body=k=>{
    const o=k==='o1'?{type:S.offerType==='sub'?'sub':'one',discOn:S.discOn,disc:S.disc}:f[k], pk=prodOf(k), canChange=k!=='o1'||S.source==='single';
    const hint={o1:'The first offer every matching buyer sees',u2:'Shown if they accept Offer 1',d2:'Shown if they decline Offer 1',u3:'Shown if they accept Offer 2',d3:'Shown if they decline Offer 2'}[k];
    const srcSel=k==='o1'?`<select id="v1fsrc" class="input" data-fsrc="1">${[['single','Single product'],['best','Your best seller'],['together','Frequently bought together']].map(([v,t])=>`<option value="${v}" ${S.source===v?'selected':''}>${t}</option>`).join('')}</select>`
      :'<select id="v1fsrc" class="input" disabled><option>Single product</option></select>';
    return `<p class="of-hint">${hint}</p>
    <div class="of-lb b">Offer type</div><div class="of-seg"><button class="${o.type!=='sub'?'on':''}" data-a="ftype" data-v="one">One-time product</button><button class="${o.type==='sub'?'on':''}" data-a="ftype" data-v="sub">Subscription</button></div>
    <label class="of-lb" for="v1fsrc">Offer source</label>${srcSel}
    <div class="of-pr">${pk?`<span class="of-th lg">${P[pk].art}</span><span class="of-pn"><b>${esc(short(P[pk].name))}</b><small>${money(P[pk].price)}${k==='o1'&&S.source!=='single'?' · picked per order':''}</small></span>`:'<span class="of-np lg">NP</span><span class="of-pn"><b>No product selected</b></span>'}
      ${canChange?`<button class="btn of-chg" data-a="fpick" data-v="${k}">${pk?'Change':'Select product'}</button>`:''}</div>
    ${o.type==='sub'?`<label class="of-lb" for="v1ffq">Delivery frequency</label><select id="v1ffq" class="input" data-ffreq="1">${[['2w','Every 2 weeks'],['month','Every month'],['2m','Every 2 months']].map(([v,t])=>`<option value="${v}" ${(S.subFreq||'month')===v?'selected':''}>${t}</option>`).join('')}</select>`:''}
    <button class="of-cb" data-a="fdisc"><span class="cb sm ${o.discOn?'on':''}">${o.discOn?'✓':''}</span>${o.type==='sub'?'Subscriber discount':'Enable discount'}</button>
    ${o.discOn?`<div class="of-tiles">${[5,10,15,20,25,30].map(v=>`<button class="${+o.disc===v?'on':''}" data-a="fpct" data-v="${v}">${v}%</button>`).join('')}</div>`:''}
    <div class="of-save"><button class="btn btn-dark" data-a="fsave">Save</button></div>`};
  const card=k=>{const t=T[k], isO=open===k;
    return `<div class="of-card ${isO?'on open':''}"><div class="of-ch"><b>${isO?'Editing: ':''}${t}</b>${k!=='o1'?`<button class="of-del" data-a="fdel" data-v="${k}" aria-label="Delete ${t}">${TRASH}</button>`:''}</div>
      ${isO?body(k):`${prodRow(k)}<button class="btn of-ed" data-a="fsel" data-v="${k}">Edit offer</button>`}</div>`};
  const slot=k=>f[k]?card(k):`<div class="of-slot"><b>${T[k]}</b><button class="of-new" data-a="fadd" data-v="${k}">+ Create offer</button></div>`;
  const pills=n=>`<div class="of-conn" aria-label="If Offer ${n} is accepted, go left. If declined, go right."><i class="cl-main"></i><i class="cl-a"></i><i class="cl-b"></i><i class="ah l"></i><i class="ah r"></i><span class="of-acc">Offer ${n} accepted</span><span class="of-dec">Offer ${n} declined</span></div>`;
  const row=(a,b)=>`<div class="of-row ${open===a||open===b?'has-open':''}">${slot(a)+slot(b)}</div>`;
  if(tyOnly) return `<div class="panel of"><h3>Offer</h3><p class="d">Shown on the thank-you page. Click <b>Edit offer</b> to change it.</p>
    <div class="of-lv">Offer #1</div><div class="of-row ${open==='o1'?'has-open':''}">${card('o1')}<span></span></div></div>`;
  return `<div class="panel of"><h3>Offer flow</h3><p class="d">Buyers see Offer #1 first. Accepting leads to the next upsell; declining shows a downsell. Click <b>Edit offer</b> to change one.</p>
    <div class="of-lv">Offer #1</div><div class="of-row ${open==='o1'?'has-open':''}">${card('o1')}<span></span></div>
    ${pills(1)}
    <div class="of-lv">Offer #2</div>${row('u2','d2')}
    ${pills(2)}<div class="of-lv">Offer #3</div>${row('u3','d3')}
  </div>`;
}
function stepContent(){
  return `<div class="panel"><div class="ed-sec"><h3>Content</h3>${S.title||S.desc?'<button class="link" data-a="resetcopy">Reset</button>':''}</div>
    <label for="v1ct" class="dl">Headline</label><input class="input" id="v1ct" data-in="title" value="${esc(title())}">
    <p class="small" style="margin:4px 0 0">Use <b>{first_name}</b> to greet the buyer by name.</p>
    <label for="v1cd2" class="dl">Description</label><textarea class="input" id="v1cd2" data-in="desc" rows="2">${esc(desc())}</textarea>
    <div class="two2"><div><label for="v1cc" class="dl">Button</label><input class="input" id="v1cc" data-in="cta" value="${esc(S.cta)}"></div>
      <div><label for="v1cs" class="dl">Decline link</label><input class="input" id="v1cs" data-in="skip" value="${esc(S.skip)}"></div></div>
  </div>${navrow(true,true,'Next: Design')}`;
}
function shopMock(){
  const apps=[['None',null],['Upsell.com ex ReConvert','#3b3be0'],['Aftersell','#d0157a'],[OTHER_APP,'#e8344e'],['CP: Order Editing & Upsell','#4c7dff']];
  return `<div class="shop" style="margin:0 auto" aria-label="Shopify checkout settings guide"><div class="sb"><span>Unsaved changes</span><span style="display:flex;gap:6px;align-items:center"><span style="opacity:.8">Discard</span><button class="sv hl" data-a="shopsave">Save</button><span class="callnum">3</span></span></div>
    <div class="sc"><div class="small">Settings → Checkout</div><h4 style="margin-top:6px">Post-purchase page</h4><div class="q">Use an app to add features at checkout after payment</div>
    ${apps.map(([n,c])=>{const isCP=n.startsWith('CP:');const sel=isCP?S.shopPick:(n===OTHER_APP&&!S.shopPick);
      return `<button class="opt ${sel?'sel':''} ${isCP?'hl':''}" data-a="${isCP?'shoppick':'noop'}"><span class="rd"></span>${c?`<span class="lg" style="background:${c}"></span>`:''}<span>${n}</span>${isCP?'<span class="callnum">2</span>':''}</button>`}).join('')}
    </div></div>`;
}
function connectBody(){
  const r=reach();
  const st=k=>S[k]==='ok'?`<span class="st ok">● ${k==='pp'?'Connected':'Block added'}</span>`:S[k]==='chk'?'<span class="st chk"><span class="spin"></span>Checking…</span>':'<span class="st need">Needs setup</span>';
  const ready=productReady();
  return `${usesPP()?`<div class="conn ${S.pp==='ok'?'ok':''}" style="margin-top:12px"><div class="h"><b>Post-purchase page</b>${st('pp')}</div>
    ${S.pp==='ok'?'':`
    <p>In Shopify checkout settings, select <b>CP: Order Editing &amp; Upsell</b> and save. <span class="small">Currently: ${OTHER_APP}.</span></p>
    ${S.showWhere?shopMock():''}
    <div class="acts"><button class="btn btn-dark" data-a="openpp">Open settings ↗</button><button class="link" data-a="where">${S.showWhere?'Hide':'Show me where'}</button>${S.pp==='chk'?'':'<button class="link" data-a="recheck">Check again</button>'}</div>`}
  </div>`:''}
  ${usesTY()?`<div class="conn ${S.ty==='ok'?'ok':''}" style="margin-top:10px"><div class="h"><b>Thank-you page block</b>${st('ty')}</div>
    ${S.ty==='ok'?'':`<p>${S.placement==='ty'?'':'For wallet and PayPal buyers. '}We place the block, you press Save.</p>
    <div class="acts"><button class="btn" data-a="openty">Add block ↗</button></div>`}</div>`:''}
  <div class="cov" style="margin-top:10px"><div class="top"><b>Reach</b><span class="big">${r.pct}%</span></div>
    <div class="bar"><i style="width:${r.pp/MIX.total*100}%;background:#2c54d8"></i><i style="width:${r.ty/MIX.total*100}%;background:#8ea6fb"></i></div>
    <div class="legend">${usesPP()?`<span><i style="background:#2c54d8"></i>Post-purchase<em>${MIX.card} of ${MIX.total}</em></span>`:''}${usesTY()?`<span><i style="background:#8ea6fb"></i>Thank-you page<em>${S.placement==='ty'?MIX.card+MIX.wallet:MIX.wallet} of ${MIX.total}</em></span>`:''}<span><i style="background:#ececec"></i>Local pickup<em>${MIX.other} of ${MIX.total}</em></span></div></div>
  ${!ready?'<div class="infobox"><span class="i">i</span><span>Choose a product in <b>Offers</b> before going live.</span></div>':''}`;
}
function stepGoLive(){
  const r=reach(), ready=productReady();
  return `<div class="panel"><h3>Go live</h3><p class="d">We check automatically when you come back.</p>${connectBody()}</div>
  <div class="navrow"><button class="btn" data-a="prev">Back</button><button class="btn btn-dark" data-a="golive" ${canLive()&&ready?'':'disabled'}>${canLive()&&ready?`Go live · reaches ${r.pct}% of orders`:'Connect checkout to go live'}</button></div>`;
}
/* ---------- Design builder (Kaching-style sections). The post-purchase page is drawn from these. ---------- */
const SEC_DEF={
  timer:()=>({type:'timer',bg:'green',icon:true,cd:true,mins:15,text:'It’s not too late to add this to your order at a special discount!',size:14,align:'left',bold:false,italic:false,color:'#1a1a1a',icol:'orange',pt:2,pb:2,w:100}),
  image:()=>({type:'image',src:'banner',size:100,pt:2,pb:2}),
  text:()=>({type:'text',tsize:18,talign:'center',tbold:true,titalic:false,tcolor:'#1a1a1a',psize:12,palign:'center',pbold:false,pitalic:false,pcolor:'#6d7175',pt:2,pb:2,w:100}),
  faq:()=>({type:'faq',q0:'Will this ship with my order?',a0:'Yes. It goes in the same box, with no extra shipping.',q1:'Can I return it?',a1:'Yes, within 30 days, like the rest of your order.',pt:2,pb:2}),
  product:()=>({type:'product',layout:'one',pt:2,pb:2,w:100,iOn:true,iSize:82,iBorder:false,iCar:false,dTitle:true,dDesc:false,dRev:false,dQty:false,dBadge:true,vOos:false,vSingle:false,vPre:'First available',pbOn:false,pbPos:'above',bStyle:'link',bOr:true,g:'layout'}),
};
const subText=()=>Object.assign(SEC_DEF.text(),{tsize:14,tbold:true,psize:18,palign:'center',pcolor:'#1a1a1a'});
const defSecs=()=>[SEC_DEF.timer(),...(S.offerType==='sub'?[subText()]:[]),SEC_DEF.product()].map((s,i)=>Object.assign(s,{open:i===0}));
const tyHead=()=>S.goal==='aov'?'Add to this order before it ships':S.goal==='fs'?'Add one to unlock free shipping':'You may also like these products';
SEC_DEF.fsbar=()=>({type:'fsbar',note:true,pt:4,pb:4});
SEC_DEF.typrods=()=>({type:'typrods',htext:tyHead(),hsize:14,halign:'left',hbold:true,hitalic:false,hcolor:'#1a1a1a',layout:'carousel',strike:true,btn:'Add',pt:4,pb:4});
SEC_DEF.tyedit=()=>({type:'tyedit',warn:true,pt:4,pb:4});
const defTySecs=()=>[...(S.goal==='fs'?[SEC_DEF.fsbar()]:[]),SEC_DEF.typrods(),SEC_DEF.tyedit()].map((s,i)=>Object.assign(s,{open:i===0}));
const designPage=()=>!usesPP()?'ty':!usesTY()?'pp':(S.dPage==='ty'?'ty':'pp');
const secsFor=pg=>pg==='ty'?(S.tySecs||(S.tySecs=defTySecs())):(S.secs||(S.secs=defSecs()));
const secs=()=>secsFor(designPage());
const tstyle=(sz,al,b,it,c)=>`font-size:${sz}px;text-align:${al};font-weight:${b?700:400};font-style:${it?'italic':'normal'};color:${c}`;
const TSP={none:0,small:6,medium:12,large:20};
const PSTEP={1:4,2:8,3:12,4:16};const pad=v=>PSTEP[v]??PSTEP[2];
const ICOL={orange:'#f26b1d',red:'#d92d20',green:'#1a9e4b',blue:'#2c6ecb',gray:'#8a8a8a'};
const TBG={green:'#e9f6ea',blue:'#eaf0fe',yellow:'#fff6d6',gray:'#f3f3f3',red:'#fdecea',none:'transparent'};
const PCT_BADGE='<svg class="sx-pct" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2l5 4 6-1 3 5 6 2-1 6 4 5-4 5 1 6-6 2-3 5-6-1-5 4-5-4-6 1-3-5-6-2 1-6-4-5 4-5-1-6 6-2 3-5 6 1z" fill="ICOLX"/><circle cx="18" cy="18" r="3.4" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="30" cy="30" r="3.4" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M31 16L17 32" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg>';
const TM_ICONS={pct:{name:'Discount badge'},gift:{name:'Gift',svg:'<svg class="sx-pct" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="ICOLX"/><rect x="13" y="21" width="22" height="15" rx="2" fill="#fff"/><rect x="11" y="16" width="26" height="6" rx="2" fill="#fff"/><path d="M24 16v20" stroke="ICOLX" stroke-width="3"/><path d="M24 16c-2-5-9-6-8-1 1 3 8 1 8 1zm0 0c2-5 9-6 8-1-1 3-8 1-8 1z" fill="#fff"/></svg>'},clock:{name:'Clock',svg:'<svg class="sx-pct" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="ICOLX"/><circle cx="24" cy="25" r="12" fill="none" stroke="#fff" stroke-width="3"/><path d="M24 18v7l5 3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M20 9h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>'}};
const SHOP_FILES={logo:{name:'gully-labs-logo.png',svg:'<svg class="sx-pct" viewBox="0 0 48 48" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="12" fill="#1f2430"/><text x="24" y="31" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#fbbf24">GL</text></svg>'},sale:{name:'sale-tag.png',svg:'<svg class="sx-pct" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 8h18l18 18-16 16L8 24z" fill="#e11d48"/><circle cx="15" cy="16" r="3" fill="#fff"/><text x="27" y="31" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" font-weight="700" fill="#fff" transform="rotate(45 27 28)">SALE</text></svg>'},star:{name:'best-seller.png',svg:'<svg class="sx-pct" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#fde68a"/><path d="M24 9l4.4 9 9.9 1.4-7.2 7 1.7 9.8L24 31.6l-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4z" fill="#d97706"/></svg>'}};
const SHOP_IMGS={faris:{name:'faris-black.jpg',src:'img/faris-black.jpg'},noor:{name:'noor-yellow.jpg',src:'img/noor-yellow.jpg'},calico:{name:'calico-white.jpg',src:'img/calico-white.jpg'},falak:{name:'falak-blue.jpg',src:'img/falak-blue.jpg'},socksy:{name:'socks-yellow.jpg',src:'img/socks-yellow.jpg'},socksb:{name:'socks-blue.jpg',src:'img/socks-blue.jpg'}};
const FILES=Object.assign({},...Object.entries(SHOP_FILES).map(([k,f])=>({[k]:{name:f.name,type:'PNG',svg:f.svg}})),...Object.entries(SHOP_IMGS).map(([k,f])=>({[k]:{name:f.name,type:'JPG',src:f.src}})));
const fileArt=k=>{const f=FILES[k]||FILES.logo;return f.svg||`<img class="sx-pct sx-fimg" src="${f.src}" alt="">`};
const fileName=k=>(FILES[k]||FILES.logo).name;
const tmIcon=s=>{const k=s.ico||'pct';if(k.startsWith('f:'))return fileArt(k.slice(2));return (k==='pct'?PCT_BADGE:TM_ICONS[k].svg).replace(/ICOLX/g,ICOL[s.icol]||ICOL.orange)};
function secTimer(s){
  if(S.offerType==='sub'){const DEF='It’s not too late to add this to your order at a special discount!', txt=s.text===DEF?'Add it to your order before the timer runs out.':s.text;
    return `<div class="sx-tm sb-tm" style="background:${TBG[s.bg]};margin:${pad(s.pt)}px auto ${pad(s.pb)}px;width:${s.w}%">${s.icon?tmIcon(s):''}<div class="sb-tmt"><b>Switch to a subscription and save</b><div style="${tstyle(s.size,s.align,s.bold,s.italic,s.color)}">${esc(fill(txt))}</div></div>${s.cd?`<b class="sx-clk sb-clk" data-cd="${s.mins}" data-ic="0">${String(s.mins).padStart(2,'0')}:00</b>`:''}</div>`;}
  return `<div class="sx-tm ic ${s.icon?'':'noic'}" style="background:${TBG[s.bg]};margin:${pad(s.pt)}px auto ${pad(s.pb)}px;width:${s.w}%">${s.icon?tmIcon(s):''}<div class="sx-tmb ${s.cd?'':'nocd'}">${s.cd?`<div class="sx-clk" data-cd="${s.mins}" data-ic="0" style="text-align:${s.icon?'left':s.align||'center'}">${String(s.mins).padStart(2,'0')}:00</div>`:''}<div style="${tstyle(s.size,s.align,s.bold,s.italic,s.color)}">${esc(fill(s.text))}</div></div></div>`;
}
function secImage(s,p,d){
  const multi=p.short==='sneakers';
  const inner=String(s.src).startsWith('f:')?`<div class="sx-ph sx-file">${fileArt(s.src.slice(2))}</div>`:s.src==='photo'?`<div class="sx-ph">${p.art}</div>`
    :`<div class="pbn" style="background:linear-gradient(120deg,${S.brand},#0e1a2b)"><div class="pbn-t"><b>${multi?'Complete<br>your look':'Made for<br>your new pair'}</b><span>Ends when the timer runs out</span>${d?`<em>${d}% off, today only</em>`:''}</div><div class="pbn-i">${p.art}</div></div>`;
  return `<div class="sx-im" style="margin:${pad(s.pt)}px auto ${pad(s.pb)}px;width:${s.size}%">${inner}</div>`;
}
function secText(s){
  return `<div class="sx-tx" style="margin:${pad(s.pt)}px auto ${pad(s.pb)}px;width:${s.w}%">${S.ppStep||title()?`<div style="${tstyle(s.tsize,s.talign,s.tbold,s.titalic,s.tcolor)}">${S.ppStep?'Wait, one more thing':esc(fill(title()))}</div>`:''}<div style="${tstyle(s.psize,s.palign,s.pbold,s.pitalic,s.pcolor)};margin-top:4px">${esc(fill(desc()))}</div></div>`;
}
function secFaq(s){
  if(![0,1].some(i=>s['q'+i]&&s['a'+i]))return '';
  return `<div class="sx-faq" style="margin:${pad(s.pt)}px 0 ${pad(s.pb)}px"><b class="sx-fh">Questions</b>${[0,1].map(i=>s['q'+i]&&s['a'+i]?`<details ${i===0?'open':''}><summary>${esc(s['q'+i])}</summary><p>${esc(s['a'+i]||'')}</p></details>`:'').join('')}</div>`;
}
function secProduct(s,desk){
  const n=chainN(), ni=nodeInfo(nodeOf()), sub=ni.sub, pk=ni.p, p=P[pk], d=ni.d, price=sub?p.price*(1-(d||20)/100):p.price*(1-d/100);
  const two=desk&&s.layout==='two', comp=s.layout==='compact'||!desk&&s.layout==='two', multi=p.short==='sneakers';
  const VIEWS=['','transform:scaleX(-1)','transform:scale(1.7) translateY(8%)'], vi=[0,1,2].includes(+S.pvImg)?+S.pvImg:0, showTh=sub||s.iCar;
  const artV=v=>p.art.replace('<img ',`<img style="${VIEWS[v]}" `);
  const img0=s.layout!=='text'?`<div class="sx-pi ${s.iBorder?'bd':''}" ${two||comp||showTh?'':`style="width:${s.iSize}%"`}>${pk==='ph'?p.art:artV(vi)}</div>`:'';
  const th=pk==='ph'?'<div class="sb-th ph-th"><span class="on"></span><span></span><span></span></div>':`<div class="sb-th">${[0,1,2].map(v=>`<span class="${v===vi?'on':''}" data-a="pvthumb" data-v="${v}" role="button" aria-label="Photo ${v+1}">${artV(v)}</span>`).join('')}</div>`;
  const img=img0&&showTh?`<div class="sb-imw" ${two||comp?'':`style="width:${s.iSize}%;margin:0 auto"`}>${img0}${th}</div>`:img0;
  if(pk==='ph'){const note='<p class="ph-note">Pick a product in <b>Offers</b> to see it here.</p>', pbph=s.pbOn?`<div class="sx-pb ph-pb">${['Subtotal','Shipping','Taxes'].map(t=>`<div class="pp-ln"><span>${t}</span><i></i></div>`).join('')}<div class="pp-ln tot"><span>Total</span><i></i></div></div>`:'', bt=`<button class="ph2-cta" style="background:${btnC()};opacity:.55" disabled>${esc(S.cta||'Add to order')}</button>${s.bOr?'<div class="ph2-or"><span>OR</span></div>':''}<button class="ph2-no" disabled>${esc(S.skip)}</button>`;
    return `<div class="sx-prod ${two?'two':''} ${comp?'comp':''} is-ph" style="margin:${pad(s.pt)}px auto ${pad(s.pb)}px;width:${s.w}%;--isz:${s.iSize/82}">${img}<div class="sx-pd"><div class="pp-n">Your product</div><div class="ph-bars"><i class="pr"></i><i></i><i class="s"></i></div>${comp?'':note+pbph+bt}</div>${comp?`<div class="sx-pfull">${note}${pbph}${bt}</div>`:''}</div>`;}
  const cta=/\{\{\s*new_total\s*\}\}/.test(S.cta)?S.cta.replace(/\{\{\s*new_total\s*\}\}/g,money(price)):(sub?`Subscribe & get ${money(p.price-price)} back`:`${S.cta} · ${money(price)}`);
  const pb=s.pbOn?`<div class="sx-pb"><div class="pp-ln"><span>Subtotal</span><b>${money(price)}</b></div><div class="pp-ln"><span>Shipping</span><b>Free</b></div><div class="pp-ln"><span>Taxes</span><b>Free</b></div><div class="pp-ln tot"><span>Total</span><b>${money(price)}</b></div>${sub?`<div class="pp-ln sb-rec"><span>Recurring subtotal</span><b>${money(subPrice(p))} ${FREQ[S.subFreq||'month']}</b></div><p class="sb-note">Doesn't include shipping, tax or duties</p>`:''}</div>`:'';
  const variant=multi&&S.view!=='editor'||s.vSingle?`<div class="pp-sel"><small>${multi?'Size':'Variant'}</small><span>${multi?'UK 8':'Standard'} — ${money(p.price)}</span><i>⌄</i></div>`:'';
  const consent=sub?'<label class="sb-consent"><span class="sb-cb"></span><span>One or more items in your cart is a deferred or subscription purchase. By continuing with your payment, you agree that your payment method will automatically be charged at the price and frequency listed on this page until it ends or you cancel. All cancellations are subject to the cancellation policy.</span></label>':'';
  const skipT=sub&&S.skip==='No thanks'?'No thanks, keep my one-time purchase':S.skip;
  const btns=`${consent}<button class="ph2-cta ${sub?'sb-off':''}" style="background:${sub?'#d4d4d8':btnC()}" data-a="ppaccept" data-v="${pk}">${esc(cta)}</button>${s.bOr?'<div class="ph2-or"><span>OR</span></div>':''}<button class="ph2-no ${s.bStyle==='button'?'asbtn':''}" data-a="ppdecline">${esc(skipT)}</button>`;
  return `<div class="sx-prod ${two?'two':''} ${comp?'comp':''}" style="margin:${pad(s.pt)}px auto ${pad(s.pb)}px;width:${s.w}%;--isz:${s.iSize/82}">${img}<div class="sx-pd">
    ${sub?'':S.view==='editor'?'':`<div class="pp-of">Offer ${lvl(nodeOf())} of ${n}</div>`}
    ${s.dTitle?`<div class="pp-n">${esc(p.name)}</div>`:''}
    ${s.dRev?'<div class="sx-rev">★★★★★ <span>4.8 · 126 reviews</span></div>':''}
    ${s.dDesc?`<div class="sx-desc">${multi?'Hand-finished leather sneaker, made in India.':'Soft cotton socks, made to match your new pair.'}</div>`:''}
    ${sub?`<div class="pp-pr"><s>${money(p.price)}</s><b>${money(price)}</b>${s.dBadge?` <span class="sx-badge">SAVE ${d||20}%</span>`:''}</div><div class="pp-sel sb-sel"><small>Purchase options</small><span>Delivered ${FREQ[S.subFreq||'month']}</span><i>⌄</i></div><p class="sb-help">Auto-renews, skip or cancel anytime</p>`:`<div class="pp-pr">${d?`<s>${money(p.price)}</s>`:''}<b>${money(price)}</b>${s.dBadge&&d?` <span class="sx-badge">SAVE ${d}%</span>`:''}</div>`}
    ${sub?'':variant}
    ${s.dQty?'<div class="sx-qty"><span>−</span><b>1</b><span>+</span></div>':''}
    ${comp?'':`${s.pbPos==='above'?pb:''}${btns}${s.pbPos==='below'?pb:''}`}</div>${comp?`<div class="sx-pfull">${s.pbPos==='above'?pb:''}${btns}${s.pbPos==='below'?pb:''}</div>`:''}</div>`;
}
function renderSecs(desk){
  const ni=nodeInfo(nodeOf()), p=P[ni.p], d=ni.d;
  return secsFor('pp').filter(s=>!s.hidden).map(s=>s.type==='timer'?secTimer(s):s.type==='image'?secImage(s,p,d):s.type==='text'?secText(s):s.type==='faq'?secFaq(s):secProduct(s,desk)).join('');
}
/* live countdowns in the preview */
const T0=Date.now();
setInterval(()=>{document.querySelectorAll('[data-cd]').forEach(el=>{const m=+el.dataset.cd||1;const left=m*60-Math.floor((Date.now()-T0)/1000)%(m*60);el.textContent=(el.dataset.ic==='1'?'⏱ ':'')+String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')})},1000);

/* builder controls */
const SXI={
  timer:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="11" r="6.5"/><path d="M10 7.5V11l2.5 1.5M8 2.5h4" stroke-linecap="round"/></svg>',
  image:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="14" height="12" rx="2"/><circle cx="7.5" cy="8.5" r="1.4"/><path d="M3 14l4-3.5 3 2.5 3-2.5 4 3.5"/></svg>',
  text:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 16L10 4l5 12M7 12h6"/></svg>',
  faq:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M8 8a2 2 0 1 1 2.5 1.9c-.4.2-.5.6-.5 1.1"/><circle cx="10" cy="13.6" r=".5" fill="currentColor"/></svg>',
  typrods:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="4" width="6" height="9" rx="1.5"/><rect x="11.5" y="4" width="6" height="9" rx="1.5"/><path d="M3 16h5M12 16h5"/></svg>',
  product:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 3h7l7 7-7 7-7-7z"/><circle cx="7" cy="7" r="1.1"/></svg>',
  tyedit:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 16l1-4 8.5-8.5 3 3L8 15z"/></svg>',
  fsbar:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M2 5h10v8H2zM12 8h3l3 3v2h-6"/><circle cx="5.5" cy="14.5" r="1.5"/><circle cx="14.5" cy="14.5" r="1.5"/></svg>',
  settings:'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="2.6"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4"/></svg>',
};
const SXN={timer:'Timer',image:'Image',text:'Text',faq:'FAQ',product:'Upsell Product',typrods:'Upsell Products',tyedit:'Order editing',fsbar:'Free shipping bar'};
const EYE='<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1.5 10S4.5 4.5 10 4.5 18.5 10 18.5 10 15.5 15.5 10 15.5 1.5 10 1.5 10z"/><circle cx="10" cy="10" r="2.5"/></svg>';
const EYEOFF='<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 3l14 14M8 5a8 8 0 0 1 2-.5c5.5 0 8.5 5.5 8.5 5.5a14 14 0 0 1-2.4 3M5 6.5A13 13 0 0 0 1.5 10S4.5 15.5 10 15.5a8 8 0 0 0 3.2-.7"/></svg>';
const TRASH='<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10"/></svg>';
const ALIGN={left:'<svg viewBox="0 0 20 20" width="16" height="16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 5h14M3 9h9M3 13h14M3 17h9"/></svg>',center:'<svg viewBox="0 0 20 20" width="16" height="16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 5h14M5.5 9h9M3 13h14M5.5 17h9"/></svg>',right:'<svg viewBox="0 0 20 20" width="16" height="16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 5h14M8 9h9M3 13h14M8 17h9"/></svg>'};
function icoPick(s,i){const cur=s.ico||'pct', isF=cur.startsWith('f:'), col=ICOL[s.icol]||ICOL.orange;
  const tile=(k,svg,lab)=>`<button class="ico-t ${cur===k?'on':''}" data-a="sxval" data-v="${i}|ico|${k}" aria-label="${lab}" title="${lab}">${svg}</button>`;
  return `<div class="sx-lb">Icon image</div><div class="ico-row">${Object.keys(TM_ICONS).map(k=>tile(k,(k==='pct'?PCT_BADGE:TM_ICONS[k].svg).replace(/ICOLX/g,col),TM_ICONS[k].name)).join('')}${isF?tile(cur,fileArt(cur.slice(2)),fileName(cur.slice(2))):''}<button class="btn ico-sel" data-a="imgpick" data-v="${i}|ico">Select image</button></div>
  ${isF?`<p class="small ico-note">From Shopify Files: ${esc(fileName(cur.slice(2)))}</p>`:''}`;}
function sxCard(s,i){
  const tg=(k,l)=>`<div class="sx-tg"><span>${l}</span><button class="mini-toggle ${s[k]?'on':''}" data-a="sxset" data-v="${i}|${k}" aria-label="${l}"></button></div>`;
  const rg=(k,l,mn,mx,u)=>`<div class="sx-rg"><span>${l}</span><div class="sx-rgc"><input type="range" min="${mn}" max="${mx}" value="${s[k]}" data-sx="${i}" data-k="${k}" aria-label="${l}"><span class="sx-nb"><input type="number" min="${mn}" max="${mx}" value="${s[k]}" data-sx="${i}" data-k="${k}" aria-label="${l}"><em>${u}</em></span></div></div>`;
  const sl=(k,l,o)=>`<label class="sx-sl"><span>${l}</span><select class="input" data-sx="${i}" data-k="${k}">${o.map(([v,t])=>`<option value="${v}" ${s[k]===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
  const rt=(sz,al,b,it,c,area,lim)=>`<div class="rt"><div class="rt-bar">${lim?`<select class="rt-szs" data-sx="${i}" data-k="${sz}" aria-label="Font size">${[['12','12'],['14','14'],['16','16'],['18','18'],['24','24']].map(([v,t])=>`<option value="${v}" ${String(s[sz])===v?'selected':''}>${t}</option>`).join('')}</select>`:`<span class="rt-sz"><button data-a="sxnum" data-v="${i}|${sz}|-1" aria-label="Smaller">−</button><b>${s[sz]}</b><button data-a="sxnum" data-v="${i}|${sz}|1" aria-label="Bigger">+</button></span>`}<button class="rt-b" data-a="sxalign" data-v="${i}|${al}" aria-label="Alignment">${ALIGN[s[al]]}</button><button class="rt-b ${s[b]?'on':''}" data-a="sxset" data-v="${i}|${b}" aria-label="Bold"><b>B</b></button><button class="rt-b ${s[it]?'on':''}" data-a="sxset" data-v="${i}|${it}" aria-label="Italic"><i>I</i></button>${lim?`<select class="rt-szs" data-sx="${i}" data-k="${c}" aria-label="Text colour">${[['#1a1a1a','Neutral'],['#6d7175','Subdued'],['#1a7f37','Green'],['#9a6700','Yellow'],['#c5221f','Red']].map(([v,t])=>`<option value="${v}" ${s[c]===v?'selected':''}>A · ${t}</option>`).join('')}</select>`:`<label class="rt-b rt-c" aria-label="Text colour"><span style="border-bottom:3px solid ${s[c]}">A</span><input type="color" data-sx="${i}" data-k="${c}" value="${s[c]}"></label>`}</div>${area}</div>`;
  const grp=(g,l,ic,body,tk)=>`<div class="sx-g ${s.g===g?'open':''}"><div class="sx-gh" data-a="sxgrp" data-v="${i}|${g}"><span class="sx-ch">›</span>${ic||''}<b>${l}</b>${tk?`<span class="sp"></span><button class="mini-toggle ${s[tk]?'on':''}" data-a="sxset" data-v="${i}|${tk}" aria-label="${l}"></button>`:''}</div>${s.g===g?`<div class="sx-gb">${body}</div>`:''}</div>`;
  let body='';
  if(s.type==='timer') body=`${sl('bg','Background',[['green','Green (Success)'],['yellow','Yellow (Warning)'],['red','Red (Critical)'],['blue','Blue (Info)']])}${tg('icon','Icon')}${s.icon?icoPick(s,i)+(String(s.ico||'pct').startsWith('f:')?'':sl('icol','Icon colour',[['orange','Orange'],['red','Red'],['green','Green'],['blue','Blue'],['gray','Gray']])):''}${tg('cd','Timer')}
    ${s.cd?`<div class="sx-nb wide"><input type="number" min="1" max="60" value="${s.mins}" data-sx="${i}" data-k="mins" aria-label="Minutes"><em>minutes</em></div>`:''}
    <div class="sx-lb">Title</div>${rt('size','align','bold','italic','color',`<textarea class="rt-ta" rows="2" data-sx="${i}" data-k="text">${esc(s.text)}</textarea>`,1)}
    ${rg('pt','Padding top',1,4,'px')}${rg('pb','Padding bottom',1,4,'px')}${rg('w','Width',1,100,'%')}`;
  if(s.type==='image') body=`<div class="sx-imr"><span class="sx-thumb">${String(s.src).startsWith('f:')?fileArt(s.src.slice(2)):s.src==='photo'?P[chainProds()[0]].art:`<span class="sx-mini" style="background:linear-gradient(120deg,${S.brand},#0e1a2b)"></span>`}</span><span class="sp"></span><button class="btn" data-a="imgpick" data-v="${i}|img">${SXI.image} Select image</button></div>
    <p class="small" style="margin:4px 0 0">${String(s.src).startsWith('f:')?'From Shopify Files: '+esc(fileName(s.src.slice(2))):s.src==='photo'?'Product photo':'Offer banner, made from the product and your brand colour'}</p>
    ${rg('size','Size',40,100,'%')}${rg('pt','Padding top',1,4,'px')}${rg('pb','Padding bottom',1,4,'px')}`;
  if(s.type==='text') body=`<div class="sx-lb">Title</div>${rt('tsize','talign','tbold','titalic','tcolor',`<textarea class="rt-ta" rows="2" data-in="title">${esc(title())}</textarea>`,1)}
    <div class="sx-lb">Paragraph</div>${rt('psize','palign','pbold','pitalic','pcolor',`<textarea class="rt-ta" rows="3" data-in="desc">${esc(desc())}</textarea>`,1)}
    ${rg('pt','Padding top',1,4,'px')}${rg('pb','Padding bottom',1,4,'px')}${rg('w','Width',1,100,'%')}`;
  if(s.type==='fsbar') body=`${tg('note','Show helper text')}${rg('pt','Padding top',0,24,'px')}${rg('pb','Padding bottom',0,24,'px')}`;
  if(s.type==='typrods') body=`<div class="sx-lb">Title</div>${rt('hsize','halign','hbold','hitalic','hcolor',`<textarea class="rt-ta" rows="2" data-sx="${i}" data-k="htext">${esc(s.htext)}</textarea>`)}
    ${sl('layout','Layout',[['carousel','Carousel (scrolls sideways)'],['grid','Grid'],['list','List']])}
    <label class="sx-sl"><span>Products to show</span><select class="input" data-in="tyCount">${[1,2,3,4].map(n=>`<option value="${n}" ${(+S.tyCount||3)===n?'selected':''}>${n}</option>`).join('')}</select></label>
    ${tg('strike','Show original price')}<label class="sx-lb">Button text</label><input class="input" data-sx="${i}" data-k="btn" value="${esc(s.btn)}">
    ${rg('pt','Padding top',0,24,'px')}${rg('pb','Padding bottom',0,24,'px')}`;
  if(s.type==='tyedit') body=`${tg('warn','Show the editing timer')}<p class="small" style="margin:0">Order editing is ClickPost’s own block. Buyers can change address, items or cancel while the timer runs.</p>${rg('pt','Padding top',0,24,'px')}${rg('pb','Padding bottom',0,24,'px')}`;
  if(s.type==='faq') body=[0,1].map(n=>`<div class="sx-lb">Question ${n+1}</div><input class="input" data-sx="${i}" data-k="q${n}" value="${esc(s['q'+n])}"><textarea class="input" rows="2" data-sx="${i}" data-k="a${n}" style="margin-top:6px">${esc(s['a'+n])}</textarea>`).join('')+rg('pt','Padding top',1,4,'px')+rg('pb','Padding bottom',1,4,'px');
  if(s.type==='product') body=
    grp('layout','Layout','<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4"/></svg>',`${rg('pt','Padding top',1,4,'px')}${rg('pb','Padding bottom',1,4,'px')}${rg('w','Width',1,100,'%')}`)+
    grp('image','Image',SXI.image,`${rg('iSize','Size',40,100,'%')}${tg('iBorder','Border')}${tg('iCar','Carousel')}`)+
    grp('details','Product Details','<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 15l4-10 4 10M4.5 12h5M13 9h4M13 13h4"/></svg>',`${tg('dTitle','Show product title')}${tg('dDesc','Show description')}<div class="sx-tg" style="opacity:.5"><span>Show reviews</span><button class="mini-toggle" disabled aria-label="Show reviews (needs Judge.me)" style="cursor:not-allowed"></button></div><p class="small" style="margin:-2px 0 6px">Works only if you use Judge.me. Connect it in app settings.</p>${tg('dQty','Quantity selector')}${tg('dBadge','Discount badge')}`)+
    grp('variants','Product Variants','<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 5h10M7 10h10M7 15h10M3 5h.5M3 10h.5M3 15h.5"/></svg>',`${tg('vOos','Show out of stock variants')}${tg('vSingle','Show single-option variant selectors')}${sl('vPre','Variant preselection',[['First available','First available'],['Same as ordered','Same as ordered'],['None','None']])}`)+
    grp('buttons','Buttons','<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="6" width="15" height="8" rx="3"/></svg>',`<label class="sx-lb">CTA text</label><input class="input" data-in="cta" value="${esc(S.cta)}"><p class="small" style="margin:4px 0 0">Use <b>{{new_total}}</b> to show the price inside the text.</p>
      <label class="sx-lb">Decline text</label><input class="input" data-in="skip" value="${esc(S.skip)}">
      ${sl('bStyle','Decline button style',[['link','Link'],['button','Button']])}${tg('bOr','Show "OR" separator')}`);
  return `<div class="sx ${s.open?'open':''} ${s.hidden?'hid':''}" data-si="${i}"><span class="sx-drag" draggable="true" data-si="${i}" title="Drag to reorder">⠿</span>
    <div class="sx-card"><div class="sx-h" data-a="sxtog" data-v="${i}"><span class="sx-ch">›</span>${SXI[s.type]}<b>${SXN[s.type]}</b><span class="sp"></span>${s.type!=='product'&&s.type!=='typrods'?`<button class="sx-ib" data-a="sxdel" data-v="${i}" aria-label="Delete section">${TRASH}</button>`:''}</div>
    ${s.open?`<div class="sx-b">${body}</div>`:''}</div></div>`;
}
const KA_IM='<svg class="ka-im" viewBox="0 0 44 44" aria-hidden="true"><rect x=".5" y=".5" width="43" height="43" rx="4" fill="#f1f1f4" stroke="#d9d9de" stroke-dasharray="2 2"/><rect x="14" y="15" width="16" height="13" rx="2" fill="none" stroke="#b5b5bd" stroke-width="1.6"/><circle cx="19" cy="19.5" r="1.6" fill="#b5b5bd"/><path d="M15 27l5-5 3 3 2-2 4 4" fill="none" stroke="#b5b5bd" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const KA_TM='<span class="ka-tm"><i class="ka-dot"></i><span class="ka-tml"><i class="t1"></i><i class="t2"></i></span></span>';
const KA_TXT='<i class="nm"></i><i class="ln"></i><i class="ln s"></i>';
const TPL_ART={
  1:`<span class="ka ka-page">${KA_TM}<span class="ka-row2">${KA_IM}<span class="ka-col">${KA_TXT}<i class="bx"></i><i class="kb"></i></span></span></span>`,
  2:`<span class="ka ka-page">${KA_TM}<span class="ka-row2">${KA_IM}<span class="ka-col">${KA_TXT}<i class="kb"></i></span></span></span>`,
  5:`<span class="ka ka-page">${KA_TM}${KA_IM}${KA_TXT}<i class="bx"></i><i class="kb"></i></span>`,
  3:`<span class="ka ka-page">${KA_TM}${KA_IM}${KA_TXT}<i class="kb"></i></span>`,
};
function closeDesign(){S.setOpen=true;(S.secs||[]).forEach(x=>x.open=false);try{secs().forEach(x=>x.open=false)}catch(e){}}
function detachLook(){if(!useLook())return;S.useStoreLook=false;S.brand=STORE_LOOK.btn;S.accent=STORE_LOOK.accent;S.ds.shape=STORE_LOOK.shape;S.ds.font='theme'}
const effBrand=()=>useLook()?STORE_LOOK.btn:S.brand, effAcc=()=>useLook()?STORE_LOOK.accent:'#2c54d8';
function settingsCard(){
  const open=S.setOpen!==false;
  const eff=k=>useLook()?({shape:STORE_LOOK.shape,font:'theme'}[k]??S.ds[k]):S.ds[k];
  const seg=(k,o)=>`<div class="dseg">${o.map(([v,t])=>`<button class="${eff(k)===v?'on':''}" data-a="ds" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
  const uniq=a=>[...new Set(a.map(c=>c.toLowerCase()))];
  const sw=uniq([STORE_LOOK.btn,'#1E7B65','#111111','#2c54d8','#e85d2a']), aw=uniq([STORE_LOOK.accent,'#2c54d8','#111111','#1E7B65']);
  const row=(list,cur,act,inp)=>`<div class="dsw-row">${list.map(c=>`<button class="dsw ${cur.toLowerCase()===c?'on':''}" style="background:${c}" data-a="${act}" data-v="${c}" aria-label="${c}"></button>`).join('')}<label class="dsw dsw-c" title="Custom colour"><input type="color" data-in="${inp}" value="${cur}" aria-label="Custom colour">+</label></div>`;
  return `<div class="sx sx-set ${open?'open':''}"><span class="sx-drag ghost"></span><div class="sx-card"><div class="sx-h" data-a="settog"><span class="sx-ch">›</span>${SXI.settings}<b>Settings</b></div>
    ${open?`<div class="sx-b"><div class="sx-lb">Template</div><div class="sx-tpls">${[[1,'Shipping on the side'],[5,'Shipping at the bottom'],[3,'Without shipping']].map(([t,l])=>`<button class="sx-tpl ${(S.tpl||3)===t?'on':''}" data-a="sxtpl" data-v="${t}" aria-label="${l}"><span class="radio ${(S.tpl||3)===t?'on':''}"></span>${TPL_ART[t]}</button>`).join('')}</div>
      <div class="sx-tg sx-look"><span><b>Use my store's checkout look</b></span><button class="mini-toggle ${useLook()?'on':''}" data-a="storelook" aria-label="Use my store's checkout look"></button></div>
      <div class="drow"><span class="dlab">Price colour</span>${seg('price',[['red','Red'],['green','Green'],['ink','Black']])}</div>
</div>`:''}</div></div>`;
}
function stepDesign(){
  const nav=`<div class="navrow"><button class="btn" data-a="prev">Back</button><button class="btn btn-dark" data-a="publish">Publish</button></div>`;
  const pg=designPage(), both=usesPP()&&usesTY();
  const add=S.addOpen?`<div class="sx-add open">${['timer','text','image','faq'].map(t=>`<button class="btn" data-a="sxnew" data-v="${t}">${SXI[t]} ${SXN[t]}</button>`).join('')}</div>`
    :`<button class="sx-add" data-a="sxaddopen">⊕ Add section</button>`;
  return `<div class="panel sx-panel"><div class="ed-sec"><h3>Content &amp; design · ${pg==='pp'?'post-purchase':'thank-you'} page</h3>${both?`<div class="dseg"><button class="${pg==='pp'?'on':''}" data-a="dpage" data-v="pp">Post-purchase</button><button class="${pg==='ty'?'on':''}" data-a="dpage" data-v="ty">Thank-you</button></div>`:'<span class="r">Drag ⠿ to reorder</span>'}</div>
    ${settingsCard()}<div class="sx-list">${secs().map(sxCard).join('')}</div>${add}</div>${nav}`;
}

function approvalBar(){
  const n=needs();
  if(!n.length) return `<div class="apb ok"><span class="apb-ok">✓</span><span><b>Checkout is ready.</b> Buyers will see this offer as soon as you publish.</span></div>`;
  const warn='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M10 3l8 14H2z"/><path d="M10 8v4" stroke-linecap="round"/><circle cx="10" cy="14.6" r=".9" fill="currentColor" stroke="none"/></svg>';
  const row=k=>k==='pp'
    ?`<div class="apb-r"><span class="apb-t"><b>Approve ClickPost as your post-purchase app</b><span>Shopify → Settings → Checkout → Post-purchase page → select CP: Order Editing &amp; Upsell → Save</span></span><span class="apb-a">${S.pp==='chk'?'<span class="lp-st chk"><span class="spin"></span>Checking…</span>':`<button class="btn btn-dark" data-a="apopen">Approve in Shopify ↗</button>${S.apOut?'<button class="btn qcheck" data-a="apcheck">Check now</button>':''}`}</span></div>`
    :`<div class="apb-r"><span class="apb-t"><b>Add the ClickPost block to your thank-you page</b><span>We open the checkout editor with the block already placed. Just click Save.</span></span><span class="apb-a">${S.ty==='chk'?'<span class="lp-st chk"><span class="spin"></span>Checking…</span>':'<button class="btn btn-dark" data-a="openty">Add block ↗</button>'}</span></div>`;
  return `<div class="apb ${S.pulse?'pulse':''}"><div class="apb-h">${warn}<b>Before you publish</b><span>Buyers can’t see this offer until checkout is set up.</span></div>${n.map(row).join('')}</div>`;
}
function editor(){
  const steps=[stepPlacement,stepTrigger,stepOffers,stepDesign];
  if(S.step>steps.length) S.step=steps.length;
  const pg=usesPP()&&usesTY()?'Post-purchase + thank-you page':usesPP()?'Post-purchase':'Thank-you & order status';
  return `<div class="ed2"><div class="ed-head"><button class="back" data-a="tolist" aria-label="Back" ${window.CP_LOCK?'disabled':''}>‹</button><div class="t"><h1>${esc(S.name||'Untitled strategy')}</h1><div class="s">${pg}</div></div>
    <div class="acts"><button class="btn" data-a="draft" ${window.CP_LOCK?'disabled':''}>Save as draft</button><button class="btn btn-dark" data-a="publish" ${window.CP_LOCK?'disabled':''}>Publish</button></div></div>
    ${stepper()}
    <div class="ed-grid" ${S.pvW?`style="--pvw:${S.pvW}px"`:''}><div class="ed-l">${steps[S.step-1]()}</div><div class="ed-rz" role="separator" aria-orientation="vertical" aria-label="Drag to resize the preview" tabindex="0" title="Drag to resize"><span></span></div><div class="ed-r" id="v1pv">${previewPanel()}</div></div></div>`;
}

/* ---------- Guided setup: welcome → one linear flow → live ----------
   Two ways in, same ending. "Build my first offer" asks one question (discount) and fills
   the rest from order rules. "Set up manually" picks a goal, then walks the steps in order.
   Both end on the same Go live step. The tabbed editor is only for editing later. */
const GOALS={
  classic:{t:'Classic upsell',d:'A proven upsell and downsell flow, ready to launch.',pill:'Popular',pop:true},
  product:{t:'Bestseller upsell',d:'Offer your bestseller, or any product you pick, after purchase.',pill:'Post-purchase or thank-you'},
  sub:{t:'Subscription upgrade',d:'Turn what they just bought into a subscription.',pill:'Post-purchase or thank-you'},
  fs:{t:'Free Shipping upgrade',d:'Nudge orders near the free-shipping threshold to add more.',pill:'Thank-you or post-purchase'},
  aov:{t:'AOV boost during editing',d:'Upsell recommended items during the order editing window.',pill:'Thank-you page',cp:true},
  auto:{tag:'Quick setup',t:'Let us set it up',d:'We pick the best product for every order.',pill:'One-minute setup',green:true},
};
function flowSteps(){
  return {
    auto:[['brand',''],['qdisc',''],['build',''],['offers','']],
    product:[['placement','Placement'],['product','Offer'],['audience','Who sees it'],['content','Text'],['connect','Go live']],
    sub:[['subscription','Offer'],['audience','Who sees it'],['content','Text'],['connect','Go live']],
    fs:[['fs','Threshold'],['audience','Who sees it'],['content','Text'],['connect','Go live']],
    aov:[['product','Offer'],['audience','Who sees it'],['content','Text'],['connect','Go live']],
  }[S.goal];
}
function startGoal(g){
  clearT();
  const extra={
    auto:{alsoTy:true,placement:'pp'},
    product:{source:'single',product:null,placement:'pp',alsoTy:false,chain:2,follow:'diff',offerType:'one',name:'Bestseller upsell'},
    classic:{source:'single',product:null,placement:'pp',alsoTy:false,chain:2,follow:'diff',offerType:'one',name:'Classic upsell'},
    sub:{offerType:'sub',source:'single',product:null,placement:'pp',alsoTy:false,chain:1,follow:'none',disc:20,discOn:true,name:'Subscription upgrade'},
    fs:{placement:'ty',alsoTy:false,discOn:false,chain:1,follow:'none',name:'Free Shipping upgrade',ex:2,fsMin:4500},
    aov:{placement:'ty',alsoTy:false,source:'together',chain:1,follow:'none',name:'AOV boost during editing'},
  }[g];
  Object.assign(S,prefilled(),{ex:0,apOut:false,ppStep:0,ppNode:'o1',fSel:'o1',flow:{u2:null,d2:null,u3:null,d3:null},ppAdded:null,tyAdded:[],trig:'any',trigItems:[],trigCols:[],cg:[],trigPv:'coverage',cgInfoX:false},extra,{goal:g,fi:0,bi:0,showWhere:false,pvMode:g==='fs'||g==='aov'?'ty':'pp'});
  S.editId=null; S.secs=defSecs(); S.tySecs=null; S.dPage='pp'; S.tpl=3; S.addOpen=false;
  if(g==='auto'){S.view='flow'} else {Object.assign(S,{view:'editor',step:1,seen:[],device:'mobile',pvPage:S.placement,prefill:false})}
  layer().innerHTML=''; render(); scrollTo(0,0);
}
function go(i){
  clearT();
  const steps=flowSteps(); S.fi=Math.max(0,Math.min(steps.length-1,i));
  const k=steps[S.fi][0];
  if(k==='build'){ // visible, rule-based progress, then continue on its own
    S.bi=0;
    const tick=()=>{S.bi++;render();if(S.bi<6)timers.push(setTimeout(tick,650))};
    timers.push(setTimeout(tick,520));
  }
  if(k==='review') S.pvMode='pp';
  render(); scrollTo(0,0);
}
const discTiles=(none)=>{const tiles=[10,15,20,30], cust=S.discOn&&(S.customDisc||!tiles.includes(S.disc));
  return `<div class="tiles" role="radiogroup" aria-label="Discount">${none?`<button class="tile ${!S.discOn?'on':''}" role="radio" aria-checked="${!S.discOn}" data-a="nodisc">None</button>`:''}${tiles.map(v=>`<button class="tile ${S.discOn&&!cust&&S.disc===v?'on':''}" role="radio" aria-checked="${S.discOn&&!cust&&S.disc===v}" data-a="disc" data-v="${v}">${v===15?'<span class="pop">Suggested</span>':''}${v}%</button>`).join('')}<button class="tile ${cust?'on':''}" data-a="customdisc">${cust&&!S.customDisc?S.disc+'%':'Custom'}</button></div>
  ${S.customDisc?`<div class="qcust"><input class="input" id="v1cd" type="number" min="1" max="90" value="${S.disc}" data-in="disc" aria-label="Custom discount"><span>% off</span></div>`:''}`};
const radioRow=(on,a,v,t,s,rec,extra)=>`<button class="ch ${on?'on':''}" data-a="${a}" data-v="${v}"><span class="radio ${on?'on':''}"></span><span style="flex:1;min-width:0"><b>${t}</b>${rec?' <span class="rec">Recommended</span>':''}${s?`<span class="s">${s}</span>`:''}${on&&extra?extra:''}</span></button>`;
function sourceChoice(){
  const res=()=>{const p=offered();return p?`<span class="res"><span class="th">${P[p].art}</span><b>${esc(P[p].name)}</b></span>`:''};
  const pick=`<span class="res">${S.product?`<span class="th">${P[S.product].art}</span><b>${esc(P[S.product].name)}</b> · `:''}<span class="link" data-a="pick">${S.product?'Change':'+ Select product'}</span></span>`;
  return `<div class="choice">
    ${radioRow(S.source==='best','src','best','Your best seller','Same product for every order.',S.goal==='product',res())}
    ${radioRow(S.source==='together','src','together','Frequently bought together','Picked per order.',S.goal!=='product',res())}
    ${radioRow(S.source==='single','src','single','A product I choose','','',pick)}
  </div>`;
}
function fStep(k){
  const o=offered();
  switch(k){
  case 'discount': return `<h2 class="q">What's the most you'll discount?</h2>
    <p class="qd">We'll offer <b>${esc(P[o].name)}</b>, the product customers most often buy with yours. You can change it on the review screen.</p>
    ${discTiles(true)}<p class="note">A small discount is usually enough. Add-ons under a third of the order sell best.</p>`;
  case 'build': {const L=[`Reading your last ${MIX.total} orders`,'Finding products bought together',S.discOn?`Pricing within ${discount()}% off`:'Keeping full price','Writing the offer text'];
    return `<h2 class="q">Setting up your offer</h2><p class="qd">Using rules on your own orders. A few seconds.</p>
    <ul class="bsteps">${L.map((t,i)=>`<li class="${i<S.bi?'ok':i===S.bi?'run':''}"><i>${i<S.bi?'✓':i===S.bi?'<span class="spin"></span>':''}</i>${t}</li>`).join('')}</ul>`;}
  case 'review': {const row=(mode,n,lbl,body,act)=>`<div class="rvl ${S.pvMode===mode?'on':''}" data-a="pvmode" data-v="${mode}" role="button" tabindex="0"><span class="n">${n}</span><span class="b"><small>${lbl}</small>${body}</span>${act}</div>`;
    return `<h2 class="q">Here's your offer</h2><p class="qd">Shown to every customer. Select a line to preview it.</p>
    <div class="rv">
      ${row('pp',1,'Right after payment',`<b>${esc(P[o].name)}</b> · ${S.discOn?discount()+'% off':'full price'}`,`<span class="link" data-a="fgo" data-v="discount">Change</span>`)}
      ${S.follow!=='none'?row('follow',2,'If they say no',`<b>${esc(P[followProd()].name)}</b> · a different product`,`<span class="link" data-a="nofollow">Remove</span>`):''}
      ${row('ty',S.follow!=='none'?3:2,'Thank-you page',`Same offer for wallet and PayPal buyers`,`<span class="mini-toggle ${S.alsoTy?'on':''}" data-a="alsoty" role="switch" aria-checked="${S.alsoTy}" aria-label="Thank-you page"></span>`)}
    </div>
    <p class="note">Need conditions or custom text? <button class="link" data-a="fulledit">Open full editor</button></p>`;}
  case 'placement': {const pp=S.placement==='pp';
    return `<h2 class="q">Where should it show?</h2><p class="qd">You can add the other page later.</p>
    <div class="place-grid">
      <button class="pcard ${pp?'sel':''}" data-a="place" data-v="pp"><div class="art" style="background:#eceffd">${ppArt}</div><div class="bd"><div class="tt"><span>Post-purchase <span class="rec">Recommended</span></span><span class="radio ${pp?'on':''}"></span></div><p>Right after payment. One-click add.</p></div></button>
      <button class="pcard ${!pp?'sel':''}" data-a="place" data-v="ty"><div class="art" style="background:#e9f6ee">${tyArt}</div><div class="bd"><div class="tt">Thank-you page <span class="radio ${!pp?'on':''}"></span></div><p>Works with every payment method.</p></div></button>
    </div>
    ${pp?`<button class="optrow" style="margin-top:12px" data-a="alsoty"><span class="cb sm ${S.alsoTy?'on':''}">${S.alsoTy?'✓':''}</span><span><b>Also show on thank-you page</b><span class="s">For wallet and PayPal buyers, who skip the post-purchase page.</span></span></button>`:''}
    <div class="reachline"><span>Reaches <b>${potential()}%</b> of orders</span></div>`;}
  case 'product': return `<h2 class="q">${S.goal==='aov'?'What can they add?':'What do you want to offer?'}</h2>
    ${S.goal==='aov'?'<p class="qd">Shown while the order can still be edited, so it ships in the same box.</p>':''}
    ${sourceChoice()}
    <div class="sec-t">Discount</div>${discTiles(true)}
    ${S.goal==='product'&&S.placement==='pp'?`<div class="sec-t">If they say no</div><div class="choice">
      ${radioRow(S.follow==='diff','follow','diff','Show a different product','',true,`<span class="res"><span class="th">${P.gift.art}</span><b>${P.gift.name}</b></span>`)}
      ${radioRow(S.follow==='none','follow','none','No second offer','')}</div>`:''}`;
  case 'subscription': return `<h2 class="q">Subscription offer</h2>
    <p class="qd">Buyers turn what they just bought into a subscription. This order becomes delivery #1, so nothing ships twice.</p>
    <div class="sec-t">Subscriber discount</div>${discTiles(false)}
    <div class="sec-t">If there's nothing to upgrade, offer</div>${sourceChoice()}`;
  case 'fs': return `<h2 class="q">When is shipping free?</h2>
    <p class="qd">Orders just under this line see the cheapest product that gets them over it.</p>
    <div class="fsin"><span>Free shipping over $</span><input class="input" id="v1fs" type="number" min="1" data-in="fsMin" value="${S.fsMin}"></div>
    <p class="note">Orders already over it see nothing. Use the order chips on the right to check.</p>`;
  case 'audience': return `<h2 class="q">Who should see it?</h2>
    <div class="choice">
      ${radioRow(S.allCustomers,'aud','all','All customers','Every order sees it.',true)}
      ${radioRow(!S.allCustomers,'aud','some','Only some orders','Pick one or more conditions.')}
    </div>
    ${!S.allCustomers?`<div class="chips">${Object.entries(COND_LABEL).map(([c,v])=>`<button class="chip ${S.conds.includes(c)?'added':''}" data-a="cond" data-k="${c}">${S.conds.includes(c)?'✓':'+'} ${v}</button>`).join('')}</div>
      <div class="infobox"><span class="i">i</span><span>Other buyers see no offer.</span></div>`:''}`;
  case 'content': return `<h2 class="q">Check the text</h2><p class="qd">Suggested for you. It changes with each order.${S.title||S.desc?' <button class="link" data-a="resetcopy">Reset</button>':''}</p>
    <label for="v1ct">Headline</label><input class="input" id="v1ct" data-in="title" value="${esc(fill(title()))}">
    <label for="v1cd2">Description</label><textarea class="input" id="v1cd2" data-in="desc">${esc(desc())}</textarea>
    <div class="two"><div><label for="v1cc">Button</label><input class="input" id="v1cc" data-in="cta" value="${esc(S.cta)}"></div>${S.placement==='pp'?`<div><label for="v1cs">Decline</label><input class="input" id="v1cs" data-in="skip" value="${esc(S.skip)}"></div>`:''}</div>`;
  case 'connect': return `<h2 class="q">Connect checkout and go live</h2><p class="qd">We check automatically when you come back to this tab.</p>${connectBody()}`;
  }
}
function flowPreview(){
  const modes=[];
  if(S.placement==='pp'){modes.push(['pp','After payment']);if(S.follow!=='none'&&S.offerType==='one')modes.push(['follow','If they say no']);if(S.alsoTy)modes.push(['ty','Thank-you page'])}
  else modes.push(['ty','Thank-you page']);
  if(!modes.find(m=>m[0]===S.pvMode)) S.pvMode=modes[0][0];
  return `<div class="wz-pv">
    <div class="wz-pvh"><span class="wz-lbl">Live preview</span>${modes.length>1?`<div class="wz-seg">${modes.map(([k,v])=>`<button class="${S.pvMode===k?'on':''}" data-a="pvmode" data-v="${k}">${v}</button>`).join('')}</div>`:''}</div>
    <div class="pv-frame">${frame()}</div>
    <div class="wz-ex"><span>Order of</span>${ORDERS.map((x,i)=>`<button class="${S.ex===i?'on':''}" data-a="ex" data-v="${i}">${esc(P[x.item].name.replace('Gully Number 001 - ',''))}</button>`).join('')}</div>
  </div>`;
}
/* Post-purchase page phone: Shopify's native layout (confirmation header, limited-time offer) */
/* Offer flow (ClickPost style): Offer 1 -> accepted: Upsell 2 / declined: Downsell 2 -> Upsell 3 / Downsell 3 */
const ofl=()=>S.flow||(S.flow={u2:null,d2:null,u3:null,d3:null});
const lvl=k=>k==='o1'?1:+k[1];
const nodeOf=()=>S.ppStep?(S.ppNode||'o1'):'o1';
function nodeInfo(k){
  if(k==='o1'||!ofl()[k]) return {p:(S.source==='single'?S.product:offered())||'ph',d:discount(),sub:S.offerType==='sub'};
  const f=ofl()[k]; return {p:f.product||'ph',d:f.discOn?(+f.disc||0):0,sub:f.type==='sub'};
}
const chainN=()=>{const f=ofl();return 1+((f.u2||f.d2)?1:0)+((f.u3||f.d3)?1:0)};
const chainProds=()=>{const a=offered()||'wax';const b=a==='wax'?'gift':'wax';return [a,b,'comp']};
const FREQ={'2w':'every 2 weeks',month:'every month','2m':'every 2 months'};
const subPrice=p=>p.price*(1-(discount()||20)/100);
const subOpts=p=>`<div class="sb-o"><div class="sb-opt"><i></i><span>One-time purchase</span><em>${money(p.price)}</em></div><div class="sb-opt on"><i></i><span>Deliver ${FREQ[S.subFreq||'month']}<small>Save ${discount()||20}% · cancel anytime</small></span><em>${money(subPrice(p))}</em></div></div>`;
function needs(){const n=[];if(usesPP()&&S.pp!=='ok')n.push('pp');if(usesTY()&&S.ty!=='ok')n.push('ty');return n}
const STORE_LOOK={btn:'#1f4d3a',btnName:'Dark green',accent:'#c8742b',accentName:'Orange',shape:'pill',shapeName:'Pill',font:"'Trebuchet MS',Verdana,sans-serif",fontName:'Trebuchet MS'};
const useLook=()=>S.useStoreLook!==false;
const btnC=()=>useLook()?STORE_LOOK.btn:S.brand;
const dsStyle=()=>{const r={square:'2px',rounded:'8px',pill:'999px'}[useLook()?STORE_LOOK.shape:'rounded'],pc={red:'#e02020',green:'#1a8a4a',ink:'#1a1a1a'}[S.ds.price],f=useLook()?STORE_LOOK.font:'Inter,Arial,sans-serif',_f={theme:STORE_LOOK.font,modern:"'Helvetica Neue',Arial,sans-serif",classic:"Georgia,'Times New Roman',serif"}[S.ds.font];return `--btnr:${r};--pc:${pc};font-family:${f}${`;--acc:${effAcc()}`}`};
const noProd=()=>`<div class="pv-empty"><svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true"><rect x="14" y="8" width="36" height="46" rx="4" fill="#eceef1"/><path d="M24 40c0-8 8-16 8-16s8 8 8 16a8 8 0 0 1-16 0z" fill="#cfd3d9"/><rect x="20" y="46" width="16" height="3" rx="1.5" fill="#cfd3d9"/></svg><b>No product selected</b><span>Pick a product for this offer to see it here.</span></div>`;
function ppPhone(){
  const o=ORDERS[S.ex], n=chainN(), sub=S.offerType==='sub';
  if(nodeOf()==='ty') return tyPhone();
  // (no product yet -> placeholder product is drawn instead)
  if(S.ppAdded) return `<div class="dsw-wrap" style="${dsStyle()}"><div class="pp-conf"><i>✓</i><div><small>Confirmation #${o.id}</small><b>Thank you, Alex!</b></div></div>
    <div class="pp-done"><span class="pp-dck">✓</span><b>${esc(P[S.ppAdded].name)} ${sub?'subscription started':'added to your order'}</b><span>Charged to the same card. It ships with the rest of your order.</span>
    <button class="pp-again" data-a="ppreset">↺ Replay offer</button></div></div>`;
  const ed=S.view==='editor';
  return `<div class="dsw-wrap" style="${dsStyle()}">${ed?'':`<div class="pp-conf"><i>✓</i><div><small>Confirmation #${o.id}</small><b>Thank you, Alex!</b></div></div>
    <div class="pp-link">View order confirmation ›</div>`}<div class="sx-wrap">${renderSecs(false)}</div></div>`;
}
/* Thank-you page phone: ClickPost order-editing block + upsell carousel */
function tyBlocks(desk){
  const o=ORDERS[S.ex], d=discount(), first=offered()||'wax';
  const rows=[['user','Change Contact Information'],['pin','Edit Shipping Address'],['pen','Update your order'],['tag','Apply Discount Code'],['x','Cancel Your Order']];
  const IC={user:'<circle cx="10" cy="6.5" r="3.2"/><path d="M4 17c1-3.2 3.3-4.8 6-4.8s5 1.6 6 4.8"/>',pin:'<path d="M10 18s-5.5-5-5.5-9a5.5 5.5 0 0 1 11 0c0 4-5.5 9-5.5 9z"/><circle cx="10" cy="9" r="2"/>',pen:'<path d="M4 16l1-4 8.5-8.5 3 3L8 15z"/>',tag:'<path d="M3 3h7l7 7-7 7-7-7z"/><circle cx="7" cy="7" r="1.1"/>',x:'<path d="M5 5l10 10M15 5L5 15"/>'};
  const ic=k=>`<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
  const pool=S.goal==='fs'?['wax','gift']:[first,...['gift','wax','liq','hyd','comp'].filter(k=>k!==first)];
  const items=pool.slice(0,+S.tyCount||3);
  const tot=P[o.item].price, gap=S.fsMin-tot;
  const m=(s,inner)=>`<div style="margin:${s.pt}px 0 ${s.pb}px">${inner}</div>`;
  return secsFor('ty').filter(s=>!s.hidden).map(s=>{
    if(s.type==='timer') return secTimer(s);
    if(s.type==='text') return secText(s);
    if(s.type==='image') return secImage(s,P[first],d);
    if(s.type==='faq') return secFaq(s);
    if(s.type==='fsbar') return S.goal==='fs'||true?m(s,`<div class="ty-card ty-fs"><b class="ty-h">${gap>0?`You’re ${money(gap)} away from free shipping`:'Your order ships free'}</b><span class="gm-bar"><i style="width:${Math.min(100,tot/S.fsMin*100)}%"></i></span>${s.note?`<span class="ty-fsm">${gap>0?'Add one of these and your whole order ships free.':'Nothing to add.'}</span>`:''}</div>`):'';
    if(s.type==='typrods') return S.goal==='fs'&&gap<=0?'':m(s,`<div class="ty-card"><div class="ty-h" style="${tstyle(s.hsize,s.halign,s.hbold,s.hitalic,s.hcolor)}">${esc(fill(s.htext))}</div>
      <div class="ty-car ${s.layout==='grid'||desk&&s.layout!=='list'?'desk':''} ${s.layout==='list'?'list':''}">${items.map(k=>{const p=P[k],pr=p.price*(1-d/100);return `<div class="ty-it"><div class="ty-im">${p.art}</div><div class="ty-n">${esc(p.name)}</div><div class="ty-p">${d&&s.strike?`<s>${money(p.price)}</s> `:''}<b>${money(pr)}</b></div>${S.tyAdded.includes(k)?'<button class="ty-add done" data-a="tyadd" data-v="'+k+'">✓ Added</button>':`<button class="ty-add" style="background:${btnC()}" data-a="tyadd" data-v="${k}">${esc(s.btn)} · ${money(pr)}</button>`}</div>`}).join('')}</div></div>`);
    if(s.type==='tyedit') return m(s,`<div class="ty-card"><b class="ty-h">Make changes to your order</b>
      ${s.warn?'<div class="ty-warn"><span>⚠</span><span>You can make changes to order for another <em>59 minutes and 42 seconds</em></span></div>':''}
      ${rows.map(([k,t])=>`<div class="ty-row">${ic(k)}<span>${t}</span><i>⌄</i></div>`).join('')}</div>`);
    return '';
  }).join('');
}
function tyPhone(){
  const o=ORDERS[S.ex];
  return `<div class="dsw-wrap" style="${dsStyle()}">${S.view==='editor'?'':`<div class="pp-conf"><i>✓</i><div><small>Confirmation #${o.id}</small><b>Thank you, Alex!</b></div></div>`}<div class="pv-ty">${tyBlocks(false)}</div></div>`;
}
/* Desktop versions for the laptop preview */
function ppDesk(){
  const o=ORDERS[S.ex], n=chainN(), sub=S.offerType==='sub';
  if(nodeOf()==='ty') return tyDesk();
  // (no product yet -> placeholder product is drawn instead)
  const top=`<div class="dk-top"><b>${STORE}</b><span>Order #${o.id} confirmed</span></div>`;
  if(S.ppAdded) return `<div class="dk dsw-wrap" style="${dsStyle()}">${top}<div class="dk-done"><span class="pp-dck">✓</span><b>${esc(P[S.ppAdded].name)} ${sub?'subscription started':'added to your order'}</b><span>Charged to the same card. It ships with the rest of your order.</span><button class="pp-again" data-a="ppreset">↺ Replay offer</button></div></div>`;
  return `<div class="dk dsw-wrap" style="${dsStyle()}">${S.view==='editor'?'':top}<div class="sx-wrap desk">${renderSecs(true)}</div></div>`;
}
function tyDesk(){
  const o=ORDERS[S.ex], t=P[o.item];
  if(S.view==='editor') return `<div class="dk dsw-wrap" style="${dsStyle()}"><div class="pv-ty desk">${tyBlocks(true)}</div></div>`;
  return `<div class="dk dsw-wrap" style="${dsStyle()}"><div class="dk-top"><b>${STORE}</b><span>Order #${o.id}</span></div>
    <div class="dk-ty"><div class="dk-tyl"><div class="pp-conf"><i>✓</i><div><small>Confirmation #${o.id}</small><b>Thank you, Alex!</b></div></div>${tyBlocks(true)}</div>
      <div class="dk-sum"><div class="dk-li"><span class="dk-th">${t.art}</span><span>${esc(t.name)}</span><b>${money(t.price)}</b></div>
        <div class="pp-ln"><span>Subtotal</span><b>${money(t.price)}</b></div><div class="pp-ln"><span>Shipping</span><b>${S.goal==='fs'&&t.price<S.fsMin?'₹99':'Free'}</b></div><div class="pp-ln tot"><span>Total</span><b>${money(t.price)}</b></div></div></div></div>`;
}
/* Last step (Kaching pattern): turn on placements, with automatic checking. Ends live, not as drafts. */
function lastScreen(){
  const st=k=>S[k]==='ok'?'<span class="lp-st ok">● Connected</span>':S[k]==='chk'?'<span class="lp-st chk"><span class="spin"></span>Checking…</span>':'<span class="lp-st need">Needs setup</span>';
  const anyOn=S.pp==='ok'||S.ty==='ok';
  const both=Math.round((MIX.card+MIX.wallet)/MIX.total*100);
  const icCard='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="14" height="10" rx="2"/><path d="M3 9h14"/></svg>';
  const icRcpt='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h10v14l-2-1.5L11 17l-1-1.5L9 17l-2-1.5L5 17z"/><path d="M8 7h4M8 10h4"/></svg>';
  const card=(k,ic,t,d,btn,a)=>`<div class="lp-card ${S[k]==='ok'?'ok':''}"><span class="lp-ic">${ic}</span><div class="lp-b"><div class="lp-h"><b>${t}</b>${st(k)}</div><p>${d}</p>${S[k]==='ok'?'':`<button class="btn" data-a="${a}">${btn}</button>`}</div></div>`;
  return `<div class="wz wz-brand wz-last">
    <div class="wz-l"><div class="bs">
      <button class="bs-back" data-a="lastback"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>Back</button>
      <h1 class="wz-h">The last step<em>turn on your placements</em></h1>
      <p class="bs-lead">Your offer is ready. Turn on at least one page below and it goes live straight away.</p>
      <div class="lp-prog"><span class="d"><i>✓</i>Offer ready</span><span class="${anyOn?'d':'c'}"><i>${anyOn?'✓':'2'}</i>Placements on</span><span><i>3</i>Live</span></div>
      ${card('pp',icCard,'Post-purchase page','Select <b>CP: Order Editing &amp; Upsell</b> in Settings → Checkout → Post-purchase page. Shows offers right after payment, with one-click add.','Open checkout settings','lastpp')}
      ${card('ty',icRcpt,'Thank-you page','Add the ClickPost block in the checkout editor → Thank-you page. Reaches buyers the post-purchase page can’t, like PayPal and wallet payments.','Open checkout editor','openty')}
      <button class="btn btn-dark wz-cta" data-a="finish" ${anyOn?'':'disabled'}>${anyOn?`Go live · reaches ${reach().pct}% of orders`:'Turn on a page to go live'}</button>
      <button class="link lp-later" data-a="finishlater">Do this later</button>
    </div></div>
    <div class="wz-r art lp-r">
      <img class="art-logo" src="logo.svg" alt="ClickPost" width="64" height="64">
      <div class="lp-tip"><b>Did you know?</b><span>The thank-you page catches the orders the post-purchase page can’t — PayPal, wallets and instalments — so turning on both reaches ~${both}% of orders.</span></div>
    </div>
  </div>`;
}
function brandScreen(){
  const o=ORDERS[S.ex], pk=offered(), p=P[pk], d=discount(), price=p.price*(1-d/100);
  return `<div class="wz wz-brand">
    <div class="wz-l"><div class="bs">
      <button class="bs-back" data-a="fback"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>Back</button>
      <img class="bs-logo" src="logo.svg" alt="ClickPost" width="48" height="48">
      <h1 class="wz-h">Let’s match every offer<em>to your brand</em></h1>
      <p class="bs-lead">${S.brandCustom?'Your offers will use this colour. You can change it anytime.':S.brandDetected?'We found your brand colour in your theme and used it for every offer. Keep it or choose another. You can change it anytime.':'We couldn’t find a brand colour in your theme, so we picked a neutral one. Choose your own or continue. You can change it anytime.'}</p>
      <div class="bs-lbl">Brand colour</div>
      <label class="bcard" for="v1brand">
        <span class="bsw" style="background:${S.brand}"></span>
        <span class="bt"><b>Primary colour</b><span class="bhex">${S.brand.toUpperCase()} · ${S.brandCustom?'your colour':S.brandDetected?'from your theme':'neutral default'}</span></span>
        <span class="bbadge ${S.brandCustom||S.brandDetected?'ok':''}">${S.brandCustom?'Custom':S.brandDetected?'Auto-detected':'Not detected'}</span>
        <input type="color" id="v1brand" data-in="brand" value="${S.brand}" aria-label="Pick brand colour">
      </label>
      <button class="btn btn-dark wz-cta" data-a="fnext">Continue</button>
    </div></div>
    <div class="wz-r bs-r">
      <div class="ph2 pp2"><div class="pp-wrap">${S.placement==='pp'?ppPhone():tyPhone()}
        </div>
      </div>
    </div>
  </div>`;
}
function whereScreen(){
  const pp=S.placement==='pp', o=ORDERS[S.ex], p=P[offered()], d=discount(), price=p.price*(1-d/100);
  const opt=(v,t,s,rec)=>`<button class="wopt ${S.placement===v?'on':''}" data-a="pickplace" data-v="${v}"><span class="radio ${S.placement===v?'on':''}"></span><span class="wt"><b>${t}${rec?' <span class="rec">Recommended</span>':''}</b><span>${s}</span></span></button>`;
  return `<div class="wz wz-brand">
    <div class="wz-l"><div class="bs">
      <button class="bs-back" data-a="fback"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>Back</button>
      <img class="bs-logo" src="logo.svg" alt="ClickPost" width="48" height="48">
      <h1 class="wz-h">Where should buyers<em>see your offer?</em></h1>
      <p class="bs-lead">Pick a page to start. You can add the other one later.</p>
      <div class="place-grid wgrid">
        <button class="pcard ${pp?'sel':''}" data-a="pickplace" data-v="pp"><div class="art" style="background:#eceffd">${ppArt}</div>
          <div class="bd"><div class="tt"><span>Post-purchase</span><span class="radio ${pp?'on':''}"></span></div><p>Native page shown right after payment, before the thank-you page. Supports 1-click add and offer chains.</p></div></button>
        <button class="pcard ${!pp?'sel':''}" data-a="pickplace" data-v="ty"><div class="art" style="background:#e9f6ee">${tyArt}</div>
          <div class="bd"><div class="tt">Thank-you &amp; order status <span class="radio ${!pp?'on':''}"></span></div><p>Embedded block on the thank-you and order status pages. Product offer or free-shipping upgrade.</p></div></button>
      </div>
      <button class="btn btn-dark wz-cta" data-a="fnext">Continue</button>
    </div></div>
    <div class="wz-r bs-r">
      ${pp?`<div class="ph2 pp2"><div class="pp-wrap">${ppPhone()}`:`<div class="ph2 pp2"><div class="pp-wrap">${tyPhone()}`}
        </div>
      </div>
    </div>
  </div>`;
}
/* ---------- Quick setup ("Build my first offer"): one guided flow ---------- */
const backBtn='<button class="bs-back" data-a="fback"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>Back</button>';
const qShell=(left,right)=>`<div class="wz wz-brand"><div class="wz-l"><div class="bs">${left}</div></div><div class="wz-r bs-r">${right}</div></div>`;
const qPhone=()=>`<div class="ph2 pp2"><div class="pp-wrap">${ppPhone()}</div></div>`;
function qdiscScreen(){
  const p=P[offered()], d=discount();
  return qShell(`${backBtn}<img class="bs-logo" src="logo.svg" alt="ClickPost" width="48" height="48">
    <h1 class="wz-h">What’s the most<em>you’ll discount?</em></h1>
    <p class="bs-lead">This is the most any offer will give. You can change it anytime.</p>
    ${discTiles(true)}
    <button class="btn btn-dark wz-cta" data-a="fnext">Continue</button>`, qPhone());
}
const BUILD=()=>[
  `Reading your catalog · ${CATALOG} products`,
  `Reading your last ${MIX.total} orders`,
  'Finding your 3 best sellers',
  'Finding what customers buy with them',
  S.discOn?`Pricing offers within ${discount()}% off`:'Keeping offers at full price',
  'Writing offers in your brand colour'];
function buildScreen(){
  const ok=S.pp==='ok', chk=S.pp==='chk', atLast=S.bi>=6;
  const L=BUILD();
  const last=!atLast?`<li><i></i>Turning on your post-purchase and thank-you pages</li>`
    :ok?`<li class="ok"><i>✓</i>Post-purchase and thank-you pages are on</li>`
    :`<li class="issue"><i>!</i><div class="qi"><b>ClickPost isn’t approved on your checkout yet</b>
        <span>Shopify shows one post-purchase app at a time. In <b>Settings → Checkout → Post-purchase page</b>, select <b>CP: Order Editing &amp; Upsell</b> and click Save. We add the thank-you block for you.</span>
        <div class="qacts"><button class="btn btn-dark" data-a="apopen">Open checkout settings ↗</button>${chk?'<span class="lp-st chk"><span class="spin"></span>Checking…</span>':`<button class="btn qcheck" data-a="apcheck">Check now</button>`}</div></div></li>`;
  return qShell(`<img class="bs-logo" src="logo.svg" alt="ClickPost" width="48" height="48">
    <h1 class="wz-h">Building your first offers<em>in under a minute</em></h1>
    <p class="bs-lead">We’re reading your store and setting up offers for both your post-purchase and thank-you pages.</p>
    <ul class="bsteps qb">${L.map((t,i)=>`<li class="${i<S.bi?'ok':i===S.bi?'run':''}"><i>${i<S.bi?'✓':i===S.bi?'<span class="spin"></span>':''}</i>${t}</li>`).join('')}${last}</ul>
    ${atLast?`<button class="btn btn-dark wz-cta" data-a="fnext" ${ok?'':'disabled'}>${ok?'Next':'Approve ClickPost to continue'}</button>`:''}`,
    `<div class="qcenter"><img class="art-logo" src="logo.svg" alt="ClickPost" width="64" height="64"><div class="lp-tip"><b>Did you know?</b><span>Turning on both the post-purchase and thank-you pages reaches ~${Math.round((MIX.card+MIX.wallet)/MIX.total*100)}% of orders, including PayPal and wallet buyers.</span></div></div>`);
}
function approveScreen(){
  const ok=S.pp==='ok', chk=S.pp==='chk';
  return qShell(`${backBtn}<img class="bs-logo" src="logo.svg" alt="ClickPost" width="48" height="48">
    <h1 class="wz-h">Approve ClickPost<em>on your checkout</em></h1>
    <p class="bs-lead">Your offers are ready. Shopify shows one post-purchase app at a time, so select ClickPost to let buyers see them.</p>
    <div class="lp-card ${ok?'ok':''}"><span class="lp-ic"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="14" height="10" rx="2"/><path d="M3 9h14"/></svg></span>
      <div class="lp-b"><div class="lp-h"><b>Post-purchase page</b>${ok?'<span class="lp-st ok">● Approved</span>':chk?'<span class="lp-st chk"><span class="spin"></span>Checking…</span>':'<span class="lp-st need">Needs approval</span>'}</div>
      ${ok?'<p>ClickPost is selected. Your offers will show right after payment.</p>':`<ol class="qsteps"><li>Open <b>Settings → Checkout</b> in Shopify</li><li>Under <b>Post-purchase page</b>, select <b>CP: Order Editing &amp; Upsell</b></li><li>Click <b>Save</b> and come back here</li></ol>
      <div class="qacts"><button class="btn btn-dark" data-a="apopen">Open checkout settings ↗</button>${S.apOut&&!chk?'<button class="btn qcheck" data-a="apcheck">Check now</button>':''}</div>`}</div></div>
    <button class="btn btn-dark wz-cta" data-a="fnext" ${ok?'':'disabled'}>${ok?'Continue':'Approve ClickPost to continue'}</button>`, qPhone());
}
function offersScreen(){
  const sel=S.ex, open=S.qOpen==null?S.ex:S.qOpen, last=P[ORDERS[sel].item].name.replace('Gully Number 001 - ','');
  return qShell(`${backBtn}<img class="bs-logo" src="logo.svg" alt="ClickPost" width="48" height="48">
    <h1 class="wz-h qrv-h">Your offers are done<em>here’s your last ${esc(last)} order</em></h1>
    <p class="qrv-sub"><b>Offers for your 3 best sellers</b> <span>Pick one to preview it</span></p>
    <div class="qrv">${ORDERS.map((o,i)=>{const t=P[o.item],a=P[offered(i)],f=P[offered(i)==='gift'?'wax':'gift'],on=i===open;
      return `<button class="qrv-r ${on?'on':''}" data-a="qrow" data-v="${i}" aria-expanded="${on}"><span class="qof-th">${t.art}</span><span class="qof-t"><b>${esc(t.name.replace('Gully Number 001 - ',''))}</b><span>Post-purchase and thank-you pages · ${S.discOn?`up to ${discount()}% off`:'full price'}</span></span><span class="qrv-ch ${on?'up':''}"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5l5 5-5 5"/></svg></span></button>
      ${on?`<div class="qrv-d"><div class="qof-lb">What we set up</div>
        <div class="qof-r"><i>1</i><span>Right after payment</span><span class="qof-p">${a.art}<b>${esc(a.name)}</b></span><em>${S.discOn?discount()+'% off':'Full price'}</em></div>
        <div class="qof-r"><i>2</i><span>If they say no</span><span class="qof-p">${f.art}<b>${esc(f.name)}</b></span><em>${S.discOn?discount()+'% off':'Full price'}</em></div></div>`:''}`}).join('')}</div>
    <button class="btn btn-dark wz-cta" data-a="golive">Go to dashboard</button>
    <p class="qnote qnote-k">Live on both pages · fine-tune them from your dashboard anytime</p>`,
    `<div class="ph2 pp2"><div class="pp-wrap">${ppPhone(true)}</div></div>`);
}
function flow(){
  {const k=flowSteps()[S.fi][0];
   if(k==='qdisc') return qdiscScreen(); if(k==='build') return buildScreen(); if(k==='approve') return approveScreen(); if(k==='offers') return offersScreen();}
  if(flowSteps()[S.fi][0]==='brand') return brandScreen();
  if(flowSteps()[S.fi][0]==='where') return whereScreen();
  const steps=flowSteps(), key=steps[S.fi][0], last=S.fi===steps.length-1;
  const vis=steps.filter(s=>s[1]);
  const cur=key==='build'?vis.findIndex(s=>s[0]==='review'):vis.findIndex(s=>s[0]===key);
  const ok=canLive()&&productReady(), r=reach();
  const label=key==='discount'?'Set up my offer':last?(ok?`Go live · reaches ${r.pct}% of orders`:'Connect checkout to go live'):'Continue';
  return `<div class="wz">
    <div class="wz-l">
      <div class="wz-top"><span class="wz-goal">${GOALS[S.goal].tag||GOALS[S.goal].t}</span><span class="sp"></span><span class="wz-n">${key==='build'?'':`Step ${cur+1} of ${vis.length}`}</span><button class="wz-x" data-a="fexit" aria-label="Exit setup">✕</button></div>
      <div class="wz-prog" aria-hidden="true">${vis.map((s,j)=>`<span class="${j<cur?'done':j===cur&&key!=='build'?'cur':''}"><i></i><em>${s[1]}</em></span>`).join('')}</div>
      <div class="wz-body">${fStep(key)}</div>
      ${key==='build'?'':`<div class="wz-nav"><button class="btn" data-a="fback">Back</button><button class="btn btn-dark" data-a="${last?'golive':'fnext'}" ${last&&!ok?'disabled':''}>${label}</button></div>`}
    </div>
    <div class="wz-r" id="v1pv">${flowPreview()}</div>
  </div>`;
}
function welcome(){
  return `<div class="wz wz-welcome">
    <div class="wz-l"><div class="wz-hero">
      <h1 class="wz-h">Your first upsell offer<em>live in about a minute</em></h1>
      <p class="wz-lead">We look at what your customers buy together and set up a ready-to-run offer. Nothing goes live until you say so.</p>
      <button class="btn btn-dark wz-cta" data-a="startauto">Build my first offer</button>
      <button class="link wz-alt" data-a="goals">Set up manually</button>
    </div></div>
    <div class="wz-r art"><img class="art-logo" src="logo.svg" alt="ClickPost" width="64" height="64"></div>
  </div>`;
}
function nameModal(g){
  const L=layer(), def=GOALS[g]?.t||'Upsell strategy';
  L.innerHTML=`<div class="modal-bg" data-close="1"><div class="modal nm-m" role="dialog" aria-label="Name your strategy"><div class="mh"><span>Name your strategy</span><button class="link" data-close="1" aria-label="Close">✕</button></div>
    <div class="mb"><p class="gm-sub">${esc(GOALS[g]?.t||'')} · Only you see this name. You can change it later.</p>
    <label for="v1newnm" class="dl">Strategy name</label><input class="input" id="v1newnm" value="${esc(def)}" maxlength="60"></div>
    <div class="mf"><button class="btn" data-back="1">Back</button><button class="btn btn-dark" data-create="1">Create strategy</button></div></div></div>`;
  const inp=L.querySelector('#v1newnm'); setTimeout(()=>{inp.focus();inp.select()},0);
  const go=()=>{const nm=inp.value.trim()||def; startGoal(g); S.name=nm; render()};
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
  L.onclick=e=>{const el=e.target.closest('[data-close],[data-back],[data-create]');if(!el)return;
    if(el.dataset.create){go();return}
    if(el.dataset.back){goalModal();return}
    if(el.dataset.close&&(el===e.target||el.tagName==='BUTTON')) L.innerHTML='';};
}
/* Shopify-style "Select image" picker (used by Timer icon and Image section) */
function fileModal(i,kind){
  const L=layer(), sx=secs()[i], cur=kind==='ico'?sx.ico:sx.src; let sel=String(cur||'').startsWith('f:')?cur.slice(2):null;
  const keys=Object.keys(FILES);
  L.innerHTML=`<div class="modal-bg" data-close="1"><div class="modal fm" role="dialog" aria-label="Select image"><div class="fm-h"><b>Select image</b><button class="fm-x" data-close="1" aria-label="Close">✕</button></div>
    <div class="fm-b"><div class="fm-tools"><label class="fm-search"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="M13 13l4 4"/></svg><input type="search" placeholder="Search files" aria-label="Search files"></label><span class="sp"></span><button class="fm-pill" type="button">⇅ Sort</button><button class="fm-pill" type="button" aria-label="View">▦ ⌄</button></div>
    <div class="fm-chips"><button type="button">File size ⌄</button><button type="button">Used in ⌄</button><button type="button">Product ⌄</button></div>
    <div class="fm-drop"><div><button class="fm-pill" type="button">+ Add files</button><button class="fm-pill" type="button">✦ Generate image</button></div><span>Drag and drop images</span></div>
    <div class="fm-grid">${keys.map(k=>`<button class="fm-f ${sel===k?'on':''}" data-f="${k}" data-n="${FILES[k].name}"><span class="fm-im"><span class="fm-cb"></span>${fileArt(k)}</span><span class="fm-n">${FILES[k].name}</span><span class="fm-t">${FILES[k].type}</span></button>`).join('')}</div></div>
    <div class="fm-ft"><button class="btn" data-close="1">Cancel</button><button class="btn btn-dark fm-done" ${sel?'':'disabled'}>Done</button></div></div></div>`;
  const done=L.querySelector('.fm-done');
  L.querySelector('.fm-search input').oninput=e=>{const q=e.target.value.toLowerCase();L.querySelectorAll('.fm-f').forEach(b=>b.hidden=!b.dataset.n.toLowerCase().includes(q))};
  L.onclick=e=>{const f=e.target.closest('[data-f]');
    if(f){sel=sel===f.dataset.f?null:f.dataset.f;L.querySelectorAll('.fm-f').forEach(b=>b.classList.toggle('on',b.dataset.f===sel));done.disabled=!sel;return}
    if(e.target.closest('.fm-done')){if(!sel)return;if(kind==='ico')sx.ico='f:'+sel;else sx.src='f:'+sel;L.innerHTML='';render();return}
    const c=e.target.closest('[data-close]');if(c&&(c===e.target||c.tagName==='BUTTON'))L.innerHTML='';};
}
function goalModalIfManual(){if(S.goal!=='auto') goalModal()}
function goalModal(){
  const L=layer();
  const t=k=>`<span class="gt">${P[k].art}</span>`;
  const im=k=>P[k].art;
  const art={
    classic:`<div class="ga-w">
      <div class="gm-card gm-cls"><span class="gm-lbl">Upsell</span><span class="gm-ph">${im('b3p')}</span><b>Most expensive item in cart</b><span class="gm-mut">₹4,290 <span class="gm-stars">★★★★☆</span></span><span class="gm-btn">Accept offer</span></div>
      <span class="gm-ifd">If declined<span class="gm-arrow">→</span></span>
      <div class="gm-card gm-cls"><span class="gm-lbl">Downsell</span><span class="gm-ph">${im('wax')}</span><b>Chhatai Yellow Socks</b><span><s>₹500</s> <em class="red">₹425</em></span><span class="gm-btn">Accept offer</span></div></div>`,
    product:`<div class="ga-w">
      <div class="gm-card gm-ord"><span class="gm-lbl">Just ordered</span><span class="gm-ph">${im('liq')}</span><b>Dvaita Calico White</b><span class="gm-mut">₹5,990 · Paid</span></div>
      <span class="gm-arrow">→</span>
      <div class="gm-card gm-off"><span class="gm-tag">Before you go!</span><span class="gm-ph">${im('wax')}</span><b>Chhatai Yellow Socks</b><span><s>₹500</s> <em class="red">₹425</em></span><span class="gm-btn">Add to order</span></div></div>`,
    sub:`<div class="ga-w">
      <div class="gm-card gm-wide"><span class="gm-ph sm">${im('wax')}</span><div class="gm-col"><b>Chhatai Yellow Socks</b>
        <label class="gm-opt"><i></i><span>One-time purchase</span><em>₹500</em></label>
        <label class="gm-opt on"><i></i><span>Deliver every month<small>Save 20% · cancel anytime</small></span><em>₹400</em></label>
        <span class="gm-btn">Subscribe &amp; save</span></div></div>
      <div class="gm-cal"><span>↻</span><b>Every 30 days</b><small>Next: 25 Dec</small></div></div>`,
    fs:`<div class="ga-w">
      <div class="gm-card gm-wide"><div class="gm-col"><span class="gm-row"><span>🚚</span><b>You're ₹710 away from free shipping</b></span>
        <span class="gm-bar"><i style="width:86%"></i></span><span class="gm-mut">Cart ₹4,290 · Free shipping over ₹5,000</span>
        <span class="gm-sug"><span class="gm-ph xs">${im('gift')}</span><span>Asmani Blue Socks ₹500</span><span class="gm-btn sm">Add</span></span></div></div>
      <div class="gm-unl"><span>✓</span><b>Free shipping<br>unlocked</b></div></div>`,
    aov:`<div class="ga-w">
      <div class="gm-card gm-wide"><div class="gm-col"><span class="gm-row"><b>Edit your order</b><span class="gm-time">⏱ 59 min left</span></span>
        <span class="gm-li"><span class="gm-ph xs">${im('b3p')}</span><span>Baaz Faris Black</span><em>₹4,290</em></span>
        <span class="gm-li add"><span class="gm-ph xs">${im('wax')}</span><span>Chhatai Yellow Socks</span><span class="gm-btn sm">+ Add</span></span>
        <span class="gm-mut">Ships in the same box · no new checkout</span></div></div></div>`,
  };
  L.innerHTML=`<div class="modal-bg" data-close="1"><div class="modal gm" role="dialog" aria-label="Create upsell offer"><div class="mh"><span>Create upsell offer</span><span class="sp"></span><button class="btn gm-ai" data-goal="auto">✨ Build with AI</button><button class="link" data-close="1" aria-label="Close">✕</button></div>
    <div class="mb"><p class="gm-sub">Pick what the offer should do.</p><div class="gm-grid">${Object.keys(GOALS).filter(k=>k!=='auto').map(k=>{const g=GOALS[k];
      return `<button class="gcard" data-goal="${k}"><div class="ga"><div class="gart">${art[k]}</div><span class="go">Start →</span></div><div class="gb"><div><b>${g.t}</b><span>${g.d}</span></div><span class="gp ${g.cp?'cp':''} ${g.green?'gr':''}">${g.cp?'Only on ClickPost':g.pill}</span></div></button>`}).join('')}</div></div></div></div>`;
  L.onclick=e=>{const el=e.target.closest('[data-close],[data-goal]');if(!el)return;
    if(el.dataset.goal){L.innerHTML=''; startGoal(el.dataset.goal); render(); return}
    if(el.dataset.close&&(el===e.target||el.tagName==='BUTTON')) L.innerHTML='';};
}

/* ---------- Strategies list ---------- */
const CP_TEMPLATES=['product','sub','fs','aov'].map(k=>({k,t:GOALS[k].t,d:GOALS[k].d,pill:GOALS[k].pill,cp:GOALS[k].cp}));
/* Upsell strategies page: same as today's ClickPost page. If the offer is live but
   checkout isn't connected, the problem is flagged at the top and fixed right there. */
/* ---------- Publish: check checkout right at the moment of publishing ---------- */
function publishModal(){
  const L=layer();
  const pages=[...(usesPP()?['pp']:[]),...(usesTY()?['ty']:[])];
  const scanning=S.pubScan;
  const row=k=>{const st=scanning?'scan':S[k]==='ok'?'ok':S[k]==='chk'?'chk':'no';
    const t=k==='pp'?'Post-purchase page':'Thank-you page block';
    const d=k==='pp'?'ClickPost must be selected in Shopify → Settings → Checkout → Post-purchase page.':'The ClickPost block must be added to the thank-you page in the checkout editor.';
    const badge=st==='scan'||st==='chk'?'<span class="lp-st chk"><span class="spin"></span>Checking…</span>':st==='ok'?'<span class="pb-ok">● Enabled</span>':'<span class="pb-no">Not enabled</span>';
    const acts=st!=='no'?'':k==='pp'?`<div class="qacts"><button class="btn btn-dark" data-pa="approve">Approve in Shopify ↗</button>${S.apOut?'<button class="btn qcheck" data-pa="check">Check now</button>':''}</div>`
      :`<div class="qacts"><button class="btn btn-dark" data-pa="block">Add block ↗</button></div>`;
    return `<div class="pb-r ${st}"><div class="pb-h"><b>${t}</b>${badge}</div>${st==='no'?`<p>${d}</p>${acts}`:''}</div>`};
  const ready=!scanning&&!needs().length;
  L.innerHTML=`<div class="modal-bg" data-pa="close"><div class="modal pb-m" role="dialog" aria-label="Before you publish"><div class="mh"><span>Before you publish</span><button class="link" data-pa="close" aria-label="Close">✕</button></div>
    <div class="mb"><p class="gm-sub">${scanning?'Checking your checkout…':ready?'Checkout is ready. Buyers will see this offer as soon as you publish.':'ClickPost isn’t enabled on your checkout yet, so buyers can’t see this offer. Fix it here, then publish.'}</p>${pages.map(row).join('')}</div>
    <div class="mf"><button class="btn" data-pa="close">Cancel</button><button class="btn btn-dark" data-pa="publish" ${ready?'':'disabled'}>${ready?'Publish':'Enable checkout to publish'}</button></div></div></div>`;
  L.onclick=e=>{const el=e.target.closest('[data-pa]');if(!el)return;const a=el.dataset.pa;
    if(a==='close'){if(el===e.target||el.tagName==='BUTTON'){L.innerHTML='';render()}return}
    if(a==='approve'){try{window.open('https://admin.shopify.com/settings/checkout','_blank','noopener')}catch(err){} S.apOut=true; publishModal(); return}
    if(a==='check'){S.shopPick=true; S.pp='chk'; publishModal(); timers.push(setTimeout(()=>{S.pp='ok';publishModal();toast('Post-purchase page enabled')},1200)); return}
    if(a==='block'){S.ty='chk'; publishModal(); timers.push(setTimeout(()=>{S.ty='ok';publishModal();toast('Thank-you block added')},1500)); return}
    if(a==='publish'){L.innerHTML=''; goLive(); return}};
}
function startPublish(){
  if(!productReady()){toast('Choose a product first');return}
  S.pubScan=true; publishModal();
  timers.push(setTimeout(()=>{S.pubScan=false; publishModal()},900));
}

/* ---------- Dashboard on the strategies page ---------- */
function dashboard(){
  const demo=!!S.demoStats, on=demo||S.live&&S.strategyOn&&canLive();
  const vals=demo?[600,900,1200,800,1500,2100,1700,2600,3000,2400,3400,3900,3600,4300,4800,4400,5200,5900,5600,6300]:Array(20).fill(0);
  const prev=demo?[400,500,700,600,800,900,1100,1000,1300,1400,1200,1600,1800,1700,2000,2100,2300,2200,2500,2600]:Array(20).fill(0);
  const mx=Math.max(10,...vals,...prev), W=1000, H=200, x=i=>40+i*(W-60)/(vals.length-1), y=v=>20+(1-v/mx)*(H-40);
  const line=a=>a.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const rev=demo?48250:0, n=demo?113:0, conv=demo?'6.8%':'0%', avg=demo?427:0, items=demo?131:0;
  const ticks=[mx,Math.round(mx/2),0];
  const dates=['Oct 26','Oct 29','Nov 1','Nov 4','Nov 7','Nov 10','Nov 13','Nov 16','Nov 19','Nov 22'];
  return `<div class="dash"><div class="dash-top"><b>Performance</b>${on?'<span class="dash-live"><i></i>Live</span>':''}<span class="sp"></span><span class="dash-demo">Demo data <button class="mini-toggle ${demo?'on':''}" data-a="demostats" role="switch" aria-checked="${demo}" aria-label="Demo data"></button></span><span class="dash-per">Last 30 days ⌄</span></div>
    <div class="dash-tiles">
      <div class="dash-t"><span>Upsell Revenue</span><b>${money(rev)}</b><small>From ${n} completed upsells</small></div>
      <div class="dash-t"><span>Upsell Conversion</span><b>${conv}</b><small>${demo?'Of buyers who saw an offer':'&nbsp;'}</small></div>
      <div class="dash-t"><span>Avg Revenue Per Upsell</span><b>${money(avg)}</b><small>Items Added : <b>${items}</b></small></div>
    </div>
    <div class="dash-c"><b>Upsell Revenue Over Time</b>
      <div class="dash-ch"><div class="dash-y">${ticks.map(t=>`<span>${demo?money(t):t}</span>`).join('')}</div>
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="dash-svg" aria-label="Upsell revenue over the last 30 days">
          ${[0,.5,1].map(f=>`<line x1="40" x2="${W}" y1="${20+f*(H-40)}" y2="${20+f*(H-40)}" stroke="#ececec" vector-effect="non-scaling-stroke"/>`).join('')}
          <path d="${line(prev)}" fill="none" stroke="#7fb8ff" stroke-width="2" stroke-dasharray="3 5" vector-effect="non-scaling-stroke"/>
          <path d="${line(vals)}" fill="none" stroke="#2e8b3e" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
        </svg></div>
      <div class="dash-x">${dates.map(d=>`<span>${d}</span>`).join('')}</div>
      <div class="dash-leg"><span><i class="l1"></i>Upsell Revenue</span><span><i class="l2"></i>Previous period</span></div></div></div>`;
}
/* ---------- Upsell offers board (Kaching-style table) ---------- */
const DEMO_STRATS=[
  {id:'d1',name:'Faris Black add-on',goal:'auto',ex:0,placement:'pp',alsoTy:false,offerType:'one',source:'together',discOn:true,disc:15,trig:'any'},
  {id:'d2',name:'Calico White add-on',goal:'auto',ex:1,placement:'ty',alsoTy:false,offerType:'one',source:'together',discOn:true,disc:15,trig:'any'},
  {id:'d3',name:'Socks subscription',goal:'sub',placement:'pp',alsoTy:false,offerType:'sub',source:'together',discOn:true,disc:20,trig:'any'},
  {id:'d4',name:'Classic upsell',goal:'classic',placement:'pp',alsoTy:true,offerType:'one',source:'best',discOn:true,disc:15,trig:'products',trigItems:['b3p','hyd']},
  {id:'d5',name:'Free shipping nudge',goal:'fs',placement:'ty',alsoTy:false,offerType:'one',discOn:false,disc:0,fsMin:5000,trig:'any'},
  {id:'d6',name:'AOV boost during editing',goal:'aov',placement:'ty',alsoTy:false,offerType:'one',source:'together',discOn:true,disc:10,trig:'any'},
].map(x=>Object.assign({demo:true},x));
const allStrats=()=>{const d=S.demoStats?DEMO_STRATS.map(x=>Object.assign({},x,{on:!(S.demoOff||[]).includes(x.id)})):[];return [...d,...(S.strats||[])]};
function offersBoard(){
  const L=allStrats(), tab=S.stTab||'all', q=(S.stQ||'').toLowerCase(), grp=S.groupBy||'none';
  const rows=[];
  L.forEach(x=>{
    if(x.placement==='pp') rows.push({x,page:'pp'});
    if(x.placement==='ty'||x.alsoTy) rows.push({x,page:'ty'});
  });
  let vis=rows.filter(r=>tab==='all'||(tab==='active'?r.x.on:!r.x.on)).filter(r=>!q||r.x.name.toLowerCase().includes(q));
  const pill=pg=>pg==='pp'?'<span class="ob-pg pp">Post purchase</span>':'<span class="ob-pg ty">Thank you</span>';
  const prodOf=x=>{const k=x.goal==='fs'?'gift':x.source==='single'&&x.product?x.product:x.source==='best'?'liq':x.ex!=null&&x.goal==='auto'?({b3p:'wax',liq:'gift',hyd:'wax'}[ORDERS[x.ex].item]):'wax';return P[k]||P.wax};
  const subOf=x=>x.goal==='fs'?`Free shipping over ${money(+x.fsMin||5000)}`:x.offerType==='sub'?`Subscription · ${x.disc||20}% off`:x.discOn?`${x.disc}% off`:'Full price';
  const trigOf=x=>{const it=x.trigItems||[], cs=x.trigCols||[], more=n=>n>1?` +${n-1}`:'';
    if(x.goal==='auto'&&x.ex!=null) return short(P[ORDERS[x.ex].item].name);
    if(x.trig==='products') return it.length?short(P[it[0]].name)+more(it.length):'Specific products';
    if(x.trig==='collection') return cs.length?'Collection: '+(COLS.find(c=>c.k===cs[0])||{n:''}).n+more(cs.length):'Collections';
    if(x.trig==='except') return it.length?'All except '+short(P[it[0]].name)+more(it.length):'All products';
    return (x.cg||[]).length?'All products + conditions':'All customers'};
  const m=(r,i)=>{const demo=S.demoStats&&r.x.on;const imp=demo?[412,298,265,190,174,151][i%6]:0;return {imp,cr:demo?((imp?[7.3,6.1,5.8,4.9,8.2,3.4][i%6]:0)+'%'):'—'}};
  const row=(r,i)=>{const x=r.x, p=prodOf(x), mm=m(r,i), conn=x.demo||(r.page==='pp'?S.pp==='ok':S.ty==='ok');
    return `<div class="ob-tr"><span class="ob-c"><span class="ob-cb"></span></span>
      <span class="ob-n"><i class="ob-dot ${x.on?(conn?'on':'warn'):''}" title="${x.on?(conn?'Active':'On, but checkout not enabled'):'Off'}"></i><button class="ob-nm" data-a="edit" data-v="${x.id}" title="${esc(x.name)}">${esc(x.name)}</button><button class="ob-eye" data-a="edit" data-v="${x.id}" aria-label="Preview ${esc(x.name)}">${EYE}</button></span>
      <span>${pill(r.page)}</span>
      <span class="ob-tg" title="${esc(trigOf(x))}">${esc(trigOf(x))}</span>
      <span class="ob-op"><span class="ob-th">${p.art}</span><span><b>${esc(p.name)}</b><small>${esc(subOf(x))}</small></span></span>
      <span class="ob-num">${mm.imp}</span><span class="ob-num">${mm.cr}</span>
      <span class="ob-act"><button class="mini-toggle ${x.on?'on':''}" data-a="stoggle" data-v="${x.id}" aria-label="Turn ${esc(x.name)} on or off"></button>
        <span class="ob-mw"><button class="ob-more" data-a="rowmenu" data-v="${x.id}|${r.page}" aria-label="More actions">⋮</button>${S.rowMenu===x.id+'|'+r.page?`<span class="ob-menu"><button data-a="edit" data-v="${x.id}">Edit</button><button data-a="stoggle" data-v="${x.id}">${x.on?'Turn off':'Turn on'}</button><button class="del" data-a="sdel" data-v="${x.id}">Delete</button></span>`:''}</span></span></div>`};
  const head=`<div class="ob-tr ob-th-r"><span class="ob-c"><span class="ob-cb"></span></span><span>Name</span><span>Page</span><span>Trigger</span><span>Offered product</span><span class="ob-num"><u>Impressions</u></span><span class="ob-num"><u>CR</u></span><span>Actions</span></div>`;
  let body='';
  if(!vis.length) body=`<div class="ob-empty">${L.length?'No offers match.':'No upsell offers yet. <button class="link" data-a="scratch">Create your first one</button>'}</div>`;
  else if(grp==='page') body=[['pp','Post purchase'],['ty','Thank you']].map(([pg,t])=>{const g=vis.filter(r=>r.page===pg);return g.length?`<div class="ob-grp">${t} <span>${g.length}</span></div>`+g.map(row).join(''):''}).join('');
  else body=vis.map(row).join('');
  const cnt=t=>rows.filter(r=>t==='all'||(t==='active'?r.x.on:!r.x.on)).length;
  return `<div class="obd"><div class="ob-hd"><h2>Upsell offers</h2><span class="sp"></span><button class="btn" data-a="priority">⚙ Priority</button><button class="btn btn-dark" data-a="scratch">⊕ Create upsell offer</button></div>
    <div class="ob-box"><div class="ob-bar"><div class="ob-tabs">${[['all','All offers'],['active','Active'],['inactive','Inactive']].map(([k,t])=>`<button class="${tab===k?'on':''}" data-a="sttab" data-v="${k}">${t}${cnt(k)?` <span>${cnt(k)}</span>`:''}</button>`).join('')}</div><span class="sp"></span>
      <label class="ob-search">🔍<input data-in="stQ" placeholder="Search offers" value="${esc(S.stQ||'')}"></label>
      <button class="btn ob-gb" data-a="groupby">☰ Group by: ${grp==='page'?'Page':'None'} ⌄</button>
      <button class="btn ob-gb" data-a="metrics">(2) Performance metrics ⌄</button></div>
      <div class="ob-tbl">${head}${body}</div></div></div>`;
}
function list(){
  const L=S.strats||[];
  const anyOn=L.some(x=>x.on), onPP=L.some(x=>x.on&&x.placement==='pp'), onTY=L.some(x=>x.on&&(x.placement==='ty'||x.alsoTy));
  const issue=(onPP&&S.pp!=='ok')||(onTY&&S.ty!=='ok');
  const needPP=onPP&&S.pp!=='ok';
  const row=(x)=>{
    const page=x.placement==='pp'?'pp':'ty', conn=page==='pp'?S.pp==='ok':S.ty==='ok';
    const st=!x.on?['draft','Off']:conn?['on','Active']:['warn','Not showing'];
    const prod=x.goal==='fs'?'Free shipping nudge':x.offerType==='sub'?'Subscription':(x.source==='best'?'Your best seller':x.source==='single'&&x.product?P[x.product].name:'Bought together');
    const pages=x.placement==='pp'&&x.alsoTy?'Post-purchase + thank-you':x.placement==='pp'?'Post-purchase':'Thank-you';
    return `<div class="row srow"><span class="nm"><span class="t1">${esc(x.name)} <span class="tp">${esc(GOALS[x.goal]?.t||'Product')}</span>${x.isNew?' <span class="tp new">New</span>':''}</span><span class="t2">${x.allCustomers===false?'With conditions':'All customers'} · ${esc(prod)}${x.discOn?` · ${x.disc}% off`:''} · ${pages}</span></span>
      <span class="srev"><b>${S.demoStats&&x.on?money(Math.round(48250/Math.max(1,L.filter(y=>y.on).length))):'₹0'}</b><span>30-day revenue</span></span><span class="badge ${st[0]}">${st[1]}</span>
      <button class="mini-toggle ${x.on?'on':''}" data-a="stoggle" data-v="${x.id}" aria-label="Turn ${esc(x.name)} on or off"></button><button class="btn" data-a="edit" data-v="${x.id}">Edit</button><button class="btn dotb" data-a="sdel" data-v="${x.id}" aria-label="Delete ${esc(x.name)}" title="Delete">···</button></div>`};
  const pp=L.filter(x=>x.placement==='pp'), ty=L.filter(x=>x.placement==='ty'||x.alsoTy&&false);
  const sec=(t,s,items)=>`<div class="section-h"><b>${t}</b><span>· ${s}</span></div><div class="table">${items.length?items.map(row).join(''):'<div class="row"><span class="meta">No strategies yet.</span></div>'}</div>`;
  const warn='<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M10 3l8 14H2z"/><path d="M10 8v4" stroke-linecap="round"/><circle cx="10" cy="14.6" r=".9" fill="currentColor" stroke="none"/></svg>';
  const fixD=needPP?'Make sure to select "CP: Order Editing &amp; Upsell" in the Shopify checkout settings under the "Post-purchase page" section. This is required to show ClickPost post-purchase offers to your customers.':'Make sure to add the ClickPost block to the "Thank you" page in the Shopify checkout editor. This is required to show ClickPost offers on the thank-you page.';
  const last=L[L.length-1];
  return `
  <div class="langrow"><button class="btn lang">English ⌄</button></div>
  <div class="head"><div class="t"><h1>Upsell strategies</h1><p class="sub">Create targeted upsell campaigns for post-purchase and thank-you pages. Each strategy has its own trigger, offers, and content.</p></div>
  <button class="btn btn-dark" data-a="scratch">Create strategy</button></div>
  ${issue&&!S.attnHidden?`<div class="an"><div class="an-h">${warn}<b>Action needed</b><button class="an-x" data-a="hideattn" aria-label="Dismiss">✕</button></div>
      <div class="an-b"><p>${fixD}</p>${S.fixOpen?`<div class="afix">${connectBody()}</div>`:''}
      <div class="an-a">${S.ty==='chk'||S.pp==='chk'?'<span class="st chk"><span class="spin"></span>Checking…</span>':`<button class="btn" data-a="${needPP?'fixopen':'openty'}">${needPP?(S.fixOpen?'Hide steps':'Enable setting'):'Add block'}</button><button class="btn" data-a="${needPP?'recheck':'refreshty'}">Refresh</button>`}</div></div></div>`
   :S.successOpen&&anyOn&&last?`<div class="success"><span class="ck">✓</span><div class="bd"><h3>You're live</h3><p>“${esc(last.name)}” is published${S.goal==='auto'?' along with your other best-seller offers':''}. Buyers see it from the next order. Test it with card <span class="mono">4242 4242 4242 4242</span> in test mode.</p></div><button class="link" data-a="closesuccess" aria-label="Dismiss">✕</button></div>`:''}
  ${dashboard()}
  ${offersBoard()}`;
}

/* ---------- Modals & checks ---------- */
function productPicker(){
  const L=layer();
  L.innerHTML=`<div class="modal-bg" data-close="1"><div class="modal" role="dialog" aria-label="Select product"><div class="mh"><span>Select product</span><button class="link" data-close="1">✕</button></div>
    <div class="mb">${Object.keys(P).map(k=>`<button class="prow" data-id="${k}"><span class="radio ${S.product===k?'on':''}"></span><span class="av" style="background:#f4f4f4;padding:4px">${P[k].art}</span><span>${esc(P[k].name)}</span><b>${money(P[k].price)}</b></button>`).join('')}</div>
    <div class="mf"><button class="btn" data-close="1">Cancel</button></div></div></div>`;
  L.onclick=e=>{const t=e.target.closest('[data-close],[data-id]');if(!t)return;
    if(t.dataset.close&&(t===e.target||t.tagName==='BUTTON')){L.innerHTML='';return}
    if(t.dataset.id){L.innerHTML='';set({product:t.dataset.id,source:'single',title:'',desc:'',ppStep:0,ppAdded:null})}};
}
function check(key,ms){
  set({[key]:'chk'});
  timers.push(setTimeout(()=>{set({[key]:'ok'});toast(key==='pp'?'Post-purchase page connected':'Thank-you block added')},ms||1400));
}
function openEditor(base,extra){clearT();Object.assign(S,base,{view:'editor',step:1,visited:1,pvTab:'preview',pvMode:'pp'},extra||{});render();scrollTo(0,0)}
const SNAP_KEYS=['name','goal','placement','alsoTy','trig','trigItems','trigCols','cg','flow','schedFrom','schedTo','conds','allCustomers','schedule','offerType','source','product','discOn','disc','chain','follow','tyCount','subFreq','fsMin','fsPick','widgetOn','secs','tySecs','ds','brand','cta','skip','title','desc','tpl','ex'];
const snap=()=>JSON.parse(JSON.stringify(Object.fromEntries(SNAP_KEYS.map(k=>[k,S[k]]))));
function saveStrategies(){
  const list=(S.strats||[]).slice(), base=snap();
  const add=(o)=>{const i=list.findIndex(x=>x.id===o.id); if(i>=0) list[i]=o; else list.push(o)};
  if(S.goal==='auto'&&!S.editId){ORDERS.forEach((o,i)=>add(Object.assign({},base,{ex:i,id:'auto-'+i,name:P[o.item].name.replace('Gully Number 001 - ','')+' add-on',on:true,isNew:true})))}
  else add(Object.assign({},base,{id:S.editId||('s'+Date.now()),on:true,isNew:!S.editId}));
  S.strats=list; S.editId=null;
}
function goLive(){
  if(!productReady()){toast('Choose a product first');return}
  saveStrategies();
  set({live:true,created:true,strategyOn:true,view:'list',successOpen:true,fixOpen:false});scrollTo(0,0);
}

/* ---------- Events ---------- */
/* drag the handle between form and preview to resize the columns */
root.addEventListener('pointerdown',e=>{const h=e.target.closest('.ed-rz');if(!h)return;e.preventDefault();
  const g=h.parentElement, x0=e.clientX, z=parseFloat(getComputedStyle(document.getElementById('app-v1')).zoom)||1, w0=S.pvW||Math.round(g.querySelector('.ed-r').getBoundingClientRect().width/z);
  h.classList.add('drag'); h.setPointerCapture(e.pointerId);
  const mv=ev=>{S.pvW=Math.max(340,Math.min(1000,Math.round(w0-(ev.clientX-x0)/z))); g.style.setProperty('--pvw',S.pvW+'px')};
  const up=()=>{h.classList.remove('drag'); h.removeEventListener('pointermove',mv); h.removeEventListener('pointerup',up); save()};
  h.addEventListener('pointermove',mv); h.addEventListener('pointerup',up)});
root.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('.ed-rz');if(!h||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();
  S.pvW=Math.max(340,Math.min(1000,(S.pvW||Math.round(h.parentElement.querySelector('.ed-r').offsetWidth))+(e.key==='ArrowLeft'?20:-20))); h.parentElement.style.setProperty('--pvw',S.pvW+'px'); save()});
root.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');
  if(S.rowMenu&&(!b||!['rowmenu','edit','stoggle','sdel'].includes(b.dataset.a))){S.rowMenu=null;if(!b){render();return}}
  if(!b)return;
  handle(b.dataset.a,b.dataset.v,b,e);
});
const LAP_IC='<svg width="20" height="18" viewBox="0 0 20 18"><rect x="3" y="3" width="14" height="9" rx="1.5" fill="none" stroke="#303030" stroke-width="1.7"/><path d="M1 15h18" stroke="#303030" stroke-width="1.7" stroke-linecap="round"/></svg>';
const PHN_IC='<svg width="14" height="20" viewBox="0 0 14 20"><rect x="2" y="1.5" width="10" height="17" rx="2" fill="none" stroke="#303030" stroke-width="1.7"/><path d="M6 15h2" stroke="#303030" stroke-width="1.7"/></svg>';
/* bigger preview in a popup; stays interactive */
function pvModal(){
  const L=layer(), t=document.createElement('div'); t.innerHTML=previewPanel();
  const b=t.querySelector('.pvc-b'); b.querySelectorAll('.pv-max').forEach(x=>x.remove());
  const mob=S.device!=='desktop';
  L.innerHTML=`<div class="modal-bg" data-pm="close"><div class="modal pv-modal ${mob?'m':'d'}" role="dialog" aria-label="Preview"><div class="mh"><span>Preview</span><span class="sp"></span>
    <div class="dev"><button class="${!mob?'on':''}" data-pm="desktop" aria-label="Laptop preview">${LAP_IC}</button><button class="${mob?'on':''}" data-pm="mobile" aria-label="Phone preview">${PHN_IC}</button></div>
    <button class="link pv-x" data-pm="close" aria-label="Close">✕</button></div><div class="pv-modal-b">${b.outerHTML}</div></div></div>`;
  L.onclick=e=>{const a=e.target.closest('[data-a]'); if(a&&L.contains(a)){handle(a.dataset.a,a.dataset.v,a,e); pvModal(); return}
    const el=e.target.closest('[data-pm]'); if(!el) return; const p=el.dataset.pm;
    if(p==='close'){if(el===e.target||el.tagName==='BUTTON'){L.innerHTML='';render()} return}
    S.device=p; render(); pvModal()};
}
function handle(a,v,b,e){
  b=b||{dataset:{}}; e=e||{target:{closest:()=>null},stopPropagation(){}};
  // developer handoff: only Content & design works; leaving it is blocked
  if(window.CP_LOCK&&(['tolist','draft','publish','prev','next','golive','golivestep','finish'].includes(a)||(a==='step'&&String(v)!=='4'))) return;
  switch(a){
    case 'quick': if(S.created){set({view:'editor'});break} startGoal('auto'); break;
    case 'scratch': case 'goals': goalModal(); break;
    case 'startauto': startGoal('auto'); break;
    case 'fnext': {const st=flowSteps(); if(st[S.fi][0]==='product'&&S.source==='single'&&!S.product){toast('Select a product first');break} go(S.fi+1); break;}
    case 'fback': {const st=flowSteps(); if(S.fi===0){set({view:S.created?'list':'welcome'});goalModalIfManual();break} go(st[S.fi-1][0]==='build'?S.fi-2:S.fi-1); break;}
    case 'fexit': clearT(); set({view:S.created?'list':'welcome'}); toast('Setup closed. Nothing was published.'); scrollTo(0,0); break;
    case 'fgo': go(flowSteps().findIndex(s=>s[0]===v)); break;
    case 'fulledit': set({view:'editor',step:3,visited:4}); scrollTo(0,0); break;
    case 'nodisc': set({discOn:false,customDisc:false}); break;
    case 'nofollow': set({follow:'none',pvMode:'pp'}); break;
    case 'aud': set({allCustomers:v==='all',conds:v==='all'?[]:S.conds}); break;
    case 'edit': {const x=allStrats().find(y=>y.id===v); if(x){Object.assign(S,JSON.parse(JSON.stringify(x)),{editId:x.id,view:'editor',step:1,seen:[],ppStep:0,ppAdded:null,tyAdded:[],addOpen:false,pvPage:x.placement,dPage:'pp'}); render()} else set({view:'editor',step:1}); scrollTo(0,0); break;}
    case 'sdel': if(/^d\d$/.test(v)){toast('Demo offers can’t be deleted. Turn Demo data off to hide them.');S.rowMenu=null;render();break} if(confirm('Delete this strategy?')){S.strats=(S.strats||[]).filter(y=>y.id!==v); S.rowMenu=null; render()} break;
    case 'rowmenu': set({rowMenu:S.rowMenu===v?null:v}); break;
    case 'sttab': set({stTab:v,rowMenu:null}); break;
    case 'groupby': set({groupBy:S.groupBy==='page'?'none':'page'}); break;
    case 'priority': toast('Priority: drag offers to set which shows first when several match'); break;
    case 'metrics': toast('Choose columns: Impressions, CR, Revenue, AOV lift'); break;
    case 'tolist': set({view:'list'}); scrollTo(0,0); break;
    case 'step': {const n=+v; if(n===4) closeDesign(); S.seen=[...new Set([...(S.seen||[]),S.step])]; set({view:'editor',step:n,visited:Math.max(S.visited,n)}); scrollTo(0,0); break;}
    case 'demo4': if(!S.product){S.source='single';S.product='gift'} closeDesign(); S.seen=[1,2,3]; set({view:'editor',step:4,visited:4}); scrollTo(0,0); break;
    case 'next': if(window.CP_LOCK&&S.step<4){handle('demo4');break} if(S.step+1===4) closeDesign(); S.seen=[...new Set([...(S.seen||[]),S.step])]; set({step:S.step+1,visited:Math.max(S.visited,S.step+1)}); scrollTo(0,0); break;
    case 'prev': S.seen=[...new Set([...(S.seen||[]),S.step])]; set({step:S.step-1}); scrollTo(0,0); break;
    case 'hidebanner': set({bannerOpen:false}); break;
    case 'golivestep': set({view:'list',fixOpen:true}); scrollTo(0,0); break;
    case 'bothpages': {const b=S.placement==='pp'&&S.alsoTy; set(b?{alsoTy:false}:{placement:'pp',alsoTy:true,pvPage:'pp'}); break;}
    case 'place': set({placement:v,alsoTy:v==='pp'?S.alsoTy:false,pvPage:v,ppStep:0,ppAdded:null}); break;
    case 'alsoty': set({alsoTy:!S.alsoTy}); break;
    case 'allc': set({allCustomers:!S.allCustomers,conds:S.allCustomers?S.conds:[]}); break;
    case 'cond': {const k=b.dataset.k; const conds=S.conds.includes(k)?S.conds.filter(x=>x!==k):[...S.conds,k]; set({conds,allCustomers:S.trig==='any'&&conds.length===0,moreOpen:true}); break;}
    case 'sched': set({schedule:!S.schedule}); break;
    case 'otype': set({offerType:v,pvMode:'pp'}); break;
    case 'src': if(e.target.closest('[data-a="pick"]'))break; set({source:v,title:'',desc:''}); if(v==='single'&&!S.product) productPicker(); break;
    case 'pick': e.stopPropagation(); productPicker(); break;
    case 'discon': set({discOn:!S.discOn}); break;
    case 'disc': set({disc:+v,discOn:true,customDisc:false}); break;
    case 'customdisc': set({customDisc:true,discOn:true}); setTimeout(()=>{const i=root.querySelector('#v1cd');if(i)i.focus()},0); break;
    case 'follow': set({follow:v,pvMode:v==='none'?'pp':'follow'}); break;
    case 'resetcopy': set({title:'',desc:''}); break;
    case 'pvtab': set({pvTab:v}); break;
    case 'pvmode': set({ppStep:0,ppAdded:null,pvMode:v}); break;
    case 'dev': set({device:v}); break;
    case 'ex': set({ppStep:0,ppAdded:null,ex:+v}); break;
    case 'openpp': toast('Opens Shopify checkout settings in a new tab'); set({showWhere:true}); break;
    case 'shoppick': set({shopPick:true}); break;
    case 'qrow': {const i=+v,cur=S.qOpen==null?S.ex:S.qOpen; set(cur===i?{qOpen:-1}:{qOpen:i,ex:i,ppStep:0,ppAdded:null}); break;}
    case 'apopen': try{window.open('https://admin.shopify.com/settings/checkout','_blank','noopener')}catch(err){} set({apOut:true}); break;
    case 'apcheck': S.shopPick=true; if(S.goal==='auto')S.ty='ok'; check('pp',1200); break;
    case 'hideattn': set({attnHidden:true}); break;
    case 'refreshty': set({ty:'chk'}); timers.push(setTimeout(()=>{set({ty:'need'});toast('Thank-you block not found yet. Add it in the checkout editor, then refresh.')},900)); break;
    case 'connopen': set({connOpen:v}); break;
    case 'tohome': window.CPnav('home'); break;
    case 'pvthumb': S.pvImg=v; render(); break;
    case 'ppaccept': if(S.view==='editor'&&S.step===4) break; {const L=lvl(nodeOf()), nx='u'+(L+1); if(L<3&&ofl()[nx]) set({ppNode:nx,ppStep:L}); else set({ppAdded:v}); break;}
    case 'ppdecline': if(S.view==='editor'&&S.step===4) break; {const L=lvl(nodeOf()), nx='d'+(L+1); if(L<3&&ofl()[nx]) set({ppNode:nx,ppStep:L}); else set({ppNode:'ty',ppStep:9}); break;}
    case 'pvmax': pvModal(); break;
    case 'fsave': set({fOpen:null}); toast('Offer saved'); break;
    case 'fsel': set({fSel:v,fOpen:v,ppNode:v,ppStep:v==='o1'?0:lvl(v)-1,ppAdded:null}); break;
    case 'fadd': {ofl()[v]={product:null,type:'one',discOn:true,disc:v[0]==='d'?20:10}; set({fSel:v,fOpen:v,ppNode:v,ppStep:lvl(v)-1,ppAdded:null}); break;}
    case 'fdel': {const f=ofl(); f[v]=null; set({fSel:'o1',fOpen:S.fOpen===v?null:S.fOpen,ppStep:0,ppAdded:null}); break;}
    case 'fpick': {const k=v; if(k==='o1'){productPicker();break} const f=ofl()[k]; pickModal('products',f.product?[f.product]:[],arr=>{f.product=arr[arr.length-1]||null; Object.assign(S,{ppNode:k,ppStep:lvl(k)-1,ppAdded:null,device:S.device}); render()},true); break;}
    case 'ftype': {const k=S.fSel||'o1'; if(k==='o1') set({offerType:v,disc:v==='sub'&&!S.discOn?20:S.disc,discOn:v==='sub'?true:S.discOn}); else {ofl()[k].type=v; render()} break;}
    case 'fdisc': {const k=S.fSel||'o1'; if(k==='o1') set({discOn:!S.discOn}); else {const f=ofl()[k]; f.discOn=!f.discOn; render()} break;}
    case 'fpct': {const k=S.fSel||'o1'; if(k==='o1') set({discOn:true,disc:+v,customDisc:false}); else {ofl()[k].disc=+v; render()} break;}
    case 'ppreset': set({ppStep:0,ppAdded:null,tyAdded:[]}); break;
    case 'sxtog': {const s=secs()[+v]; s.open=!s.open; render(); break;}
    case 'settog': set({setOpen:S.setOpen===false}); break;
    case 'sxhide': {const s=secs()[+v]; s.hidden=!s.hidden; render(); break;}
    case 'sxdel': {const L=secs(); L.splice(+v,1); render(); break;}
    case 'imgpick': {const [i,k]=v.split('|'); fileModal(+i,k); break;}
    case 'sxset': {const [i,k]=v.split('|'); const s=secs()[+i]; s[k]=!s[k]; render(); break;}
    case 'sxval': {const [i,k,val]=v.split('|'); const s=secs()[+i]; s[k]=val==='toggle'?(s[k]==='banner'?'photo':'banner'):val; render(); break;}
    case 'sxnum': {const [i,k,dl]=v.split('|'); const s=secs()[+i]; s[k]=Math.max(9,Math.min(32,s[k]+(+dl))); render(); break;}
    case 'sxalign': {const [i,k]=v.split('|'); const s=secs()[+i]; s[k]={left:'center',center:'right',right:'left'}[s[k]]||'center'; render(); break;}
    case 'sxgrp': {const [i,g]=v.split('|'); const s=secs()[+i]; s.g=s.g===g?'':g; render(); break;}
    case 'sxaddopen': set({addOpen:true}); break;
    case 'sxnew': {const L=secs(); L.forEach(x=>x.open=false); const n=Object.assign(SEC_DEF[v](),{open:true});
      const at=v==='image'?L.findIndex(x=>x.type==='text'||x.type==='product'||x.type==='typrods'):-1;   // banner goes above the main offer (its heading + product)
      if(at>=0) L.splice(at,0,n); else L.push(n); S.addOpen=false; render(); break;}
    case 'dpage': set({dPage:v,pvPage:v,addOpen:false,ppStep:0,ppAdded:null}); break;
    case 'sxtpl': {const t=+v; S.tpl=t; const tp=secs().find(x=>x.type==='typrods'); if(tp) tp.layout=t===4?'list':t===2?'grid':'carousel'; const pr=secs().find(x=>x.type==='product'); if(pr){pr.layout={1:'two',2:'compact',3:'one',5:'one'}[t]; pr.pbOn=t===1||t===5; pr.pbPos='above'; pr.iOn=true;} render(); break;}
    case 'branding': toast('Opens Shopify → Settings → Checkout → Branding'); break;
    case 'pvpage': set({pvPage:v,ppStep:0,ppAdded:null}); break;
    case 'chain': {const n=+v; const c=S.chain>=n?n-1:n; set({chain:c,follow:c>1?'diff':'none',ppStep:0,ppAdded:null}); break;}
    case 'tycount': set({tyCount:+v}); break;
    case 'subfreq': set({subFreq:v}); break;
    case 'fspick': set({fsPick:v}); break;
    case 'tyadd': set({tyAdded:S.tyAdded.includes(v)?S.tyAdded.filter(x=>x!==v):[...S.tyAdded,v]}); break;
    case 'trig': set({trig:v,allCustomers:v==='any'&&!cg().length}); break;
    case 'trigpick': pickModal(S.trig==='collection'?'collections':'products',trigSel(),arr=>{if(S.trig==='collection') S.trigCols=arr; else S.trigItems=arr; render()}); break;
    case 'trigrm': if(S.trig==='collection') S.trigCols=(S.trigCols||[]).filter(x=>x!==v); else S.trigItems=(S.trigItems||[]).filter(x=>x!==v); render(); break;
    case 'cgadd': condModal(v); break;
    case 'cgdel': {const [gi,ci]=v.split('|').map(Number); const G=cg(); G[gi].splice(ci,1); if(!G[gi].length) G.splice(gi,1); S.allCustomers=S.trig==='any'&&!G.length; render(); break;}
    case 'cgpick': {const [gi,ci]=v.split('|').map(Number); const c=cg()[gi][ci]; pickModal('products',c.items||[],arr=>{c.items=arr; render()}); break;}
    case 'cginfo': set({cgInfoX:true}); break;
    case 'trvtab': set({trigPv:v}); break;
    case 'trigall': {const all=S.trig==='any'&&!S.conds.length; set(all?{trig:'products',allCustomers:false}:{trig:'any',conds:[],allCustomers:true,moreOpen:false}); break;}
    case 'more': set({moreOpen:!S.moreOpen}); break;
    case 'ds': if(b.dataset.k!=='price') detachLook(); S.ds[b.dataset.k]=v; render(); break;
    case 'dsb': S.ds[b.dataset.k]=!S.ds[b.dataset.k]; render(); break;
    case 'storelook': S.useStoreLook=!useLook(); render(); break;
    case 'dsacc': detachLook(); S.accent=v; render(); break;
    case 'dscol': detachLook(); set({brand:v,brandCustom:true}); break;
    case 'pickplace': set({ppStep:0,ppAdded:null,placement:v,alsoTy:v==='pp',pvMode:v}); break;
    case 'fixopen': set({fixOpen:!S.fixOpen}); break;
    case 'where': set({showWhere:!S.showWhere}); break;
    case 'shopsave': if(S.shopPick){check('pp')}else{toast('Pick CP: Order Editing & Upsell first')} break;
    case 'recheck': if(S.shopPick){check('pp',900)}else{set({pp:'chk'});timers.push(setTimeout(()=>{set({pp:'need'});toast('Not connected yet: '+OTHER_APP+' is still selected in Shopify')},900))} break;
    case 'openty': toast('Checkout editor opened with the ClickPost block placed. Merchant presses Save.'); check('ty',1800); break;
    case 'publish': case 'headlive': case 'golive': if(S.view!=='editor'){goLive();break}
      startPublish(); break;
    case 'demostats': set({demoStats:!S.demoStats,view:S.view==='welcome'&&!S.demoStats?'list':S.view}); if(window.CPsyncDemo)window.CPsyncDemo(); break;
    case 'lastback': clearT(); set({view:'editor'}); scrollTo(0,0); break;
    case 'lastpp': toast('Opens Shopify checkout settings. We check automatically when you come back.'); S.shopPick=true; check('pp',1800); break;
    case 'finish': goLive(); break;
    case 'finishlater': goLive(); break;
    case 'draft': set({created:true,live:false,view:'list'}); toast('Saved as draft. Buyers see nothing yet.'); scrollTo(0,0); break;
    case 'guide': set({guideOpen:!S.guideOpen}); break;
    case 'closesuccess': set({successOpen:false}); break;
    case 'stoggle': {if(/^d\d$/.test(v)){const off=S.demoOff||[];S.demoOff=off.includes(v)?off.filter(y=>y!==v):[...off,v];S.rowMenu=null;render();break}
      const x=(S.strats||[]).find(y=>y.id===v); if(!x){if(!S.live){goLive()}break} x.on=!x.on; render(); toast(x.on?`${x.name} is on`:`${x.name} is off`); break;}
    case 'tpl': startGoal(v); render(); break;
    case 'call': toast('Opens booking page'); break;
  }
}
root.addEventListener('dragstart',e=>{const h=e.target.closest&&e.target.closest('.sx-drag[data-si]');if(!h)return;e.dataTransfer.setData('text/plain',h.dataset.si);e.dataTransfer.effectAllowed='move'});
root.addEventListener('dragover',e=>{const c=e.target.closest&&e.target.closest('.sx[data-si]');if(c){e.preventDefault();root.querySelectorAll('.sx.dropt').forEach(x=>x.classList.remove('dropt'));c.classList.add('dropt')}});
root.addEventListener('drop',e=>{const c=e.target.closest&&e.target.closest('.sx[data-si]');if(!c)return;e.preventDefault();const from=+e.dataTransfer.getData('text/plain'),to=+c.dataset.si;if(isNaN(from)||from===to){render();return}const L=secs().slice();const [m]=L.splice(from,1);L.splice(to,0,m);S.secs=L;render()});
root.addEventListener('input',e=>{
  if(e.target.dataset.fsrc!=null){S.source=e.target.value; if(S.source==='single'&&!S.product) S.product='wax'; S.title=''; S.desc=''; render(); return}
  if(e.target.dataset.ffreq!=null){S.subFreq=e.target.value; const pv=root.querySelector('#v1pv'); if(pv) pv.innerHTML=previewPanel(); save(); return}
  if(e.target.dataset.cg!=null){const [gi,ci]=e.target.dataset.cg.split('|').map(Number); const c=cg()[gi]&&cg()[gi][ci]; if(c){c[e.target.dataset.ck]=e.target.value; const pv=root.querySelector('#v1pv'); if(pv) pv.innerHTML=previewPanel(); save()} return}
  if(e.target.dataset.sx!=null){const i=+e.target.dataset.sx,kk=e.target.dataset.k,t=e.target.type;let val=e.target.value;if(t==='range'||t==='number')val=+val;
    secs()[i][kk]=val; root.querySelectorAll(`[data-sx="${i}"][data-k="${kk}"]`).forEach(x=>{if(x!==e.target&&(x.type==='range'||x.type==='number'))x.value=val});
    if(kk.endsWith('color')){const sp=e.target.parentElement.querySelector('span');if(sp)sp.style.borderBottomColor=val}
    const pv=root.querySelector('#v1pv'); if(pv) pv.innerHTML=previewPanel(); save(); return}
  const k=e.target.dataset.in;if(!k)return;
  if(k==='disc'){S.disc=Math.min(90,Math.max(1,parseInt(e.target.value,10)||1))}
  else if(k==='accent'){detachLook(); S.accent=e.target.value; render(); return}
  else if(k==='brand'){
    if(useLook()){detachLook(); S.brand=e.target.value; S.brandCustom=true; render(); return}
    S.brand=e.target.value; S.brandCustom=true;
    root.querySelectorAll('.bsw,.ph2-cta,.ty-add').forEach(x=>x.style.background=S.brand);
    const h=root.querySelector('.bhex'); if(h) h.textContent=S.brand.toUpperCase()+' · your colour';
    const bb=root.querySelector('.bbadge'); if(bb){bb.textContent='Custom';bb.classList.add('ok')}
    const l=root.querySelector('.bs-lead'); if(l) l.textContent='Your offers will use this colour. You can change it anytime.';
    return;
  }
  if(k==='disc'){S.discOn=true; if(S.view==='flow'){const r=root.querySelector('.bs-r'); if(r&&r.querySelector('.ph2')) r.innerHTML=qPhone(); return}}
  else if(k==='stQ'){S.stQ=e.target.value; render(); const si=root.querySelector('[data-in="stQ"]'); if(si){si.focus(); si.setSelectionRange(si.value.length,si.value.length)} return}
  else if(k==='tyCount'){S.tyCount=+e.target.value}
  else if(k==='fsMin'){S.fsMin=Math.max(1,parseFloat(e.target.value)||1)}
  else S[k]=e.target.value;
  const pv=root.querySelector('#v1pv'); if(pv) pv.innerHTML=S.view==='flow'?flowPreview():previewPanel();
  if(k==='name'){const h=root.querySelector('.ed-head h1'); if(h) h.textContent=S.name||'Untitled strategy'}
});

/* Home: "Turn on your placements" card. ReConvert's numbered guide + annotated Shopify screen,
   Kaching's per-page status that checks itself. Sits at the top of the app Home. */
function connCard(){
  const ppOk=S.pp==='ok', tyOk=S.ty==='ok', n=(ppOk?1:0)+(tyOk?1:0);
  const both=Math.round((MIX.card+MIX.wallet)/MIX.total*100);
  const st=k=>S[k]==='ok'?'<span class="cc-st ok">● On</span>':S[k]==='chk'?'<span class="cc-st chk"><span class="spin"></span>Checking…</span>':'<span class="cc-st need">Needs setup</span>';
  if(n===2) return `<div class="cc cc-done"><span class="cc-dot"></span><b>Both placements are on</b><span class="m">Post-purchase page and thank-you block · reaching ~${both}% of orders</span></div>`;
  const open=S.connOpen||(ppOk?'ty':'pp');
  const icCard='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="14" height="10" rx="2"/><path d="M3 9h14"/></svg>';
  const icRcpt='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h10v14l-2-1.5L11 17l-1-1.5L9 17l-2-1.5L5 17z"/><path d="M8 7h4M8 10h4"/></svg>';
  const head=(k,ic,t,sub)=>`<button class="cc-row ${open===k?'open':''}" data-a="connopen" data-v="${k}"><span class="cc-ic">${ic}</span><span class="cc-t"><b>${t}</b><span>${sub}</span></span>${st(k)}<span class="cc-chev">${open===k?'⌃':'⌄'}</span></button>`;
  return `<div class="cc">
    <div class="cc-h"><div><b>Turn on your placements</b><span>Offers only show on pages that are turned on. ${n} of 2 on.</span></div><span class="cc-pbar"><i style="width:${n*50}%"></i></span></div>
    ${head('pp',icCard,'Post-purchase page','Right after payment · card buyers')}
    ${open==='pp'&&!ppOk?`<div class="cc-body">
      <ol class="cc-steps">
        <li><span>1</span><div><button class="btn btn-dark" data-a="openpp">Open checkout settings ↗</button></div></li>
        <li><span>2</span><div>Scroll to <b>Post-purchase page</b> and select <b>CP: Order Editing &amp; Upsell</b>. Shopify allows one app here; this replaces ${OTHER_APP}.</div></li>
        <li><span>3</span><div>Click <b>Save</b>. We check automatically when you come back.${S.pp==='chk'?'':' <button class="link" data-a="recheck">Check now</button>'}</div></li>
      </ol>
      <div class="cc-shot"><div class="cc-shot-lbl">Try it here</div>${shopMock()}</div>
    </div>`:''}
    ${head('ty',icRcpt,'Thank-you page block','Wallet, PayPal and instalment buyers')}
    ${open==='ty'&&!tyOk?`<div class="cc-body one">
      <ol class="cc-steps">
        <li><span>1</span><div><button class="btn btn-dark" data-a="openty">Add block for me ↗</button></div></li>
        <li><span>2</span><div>We open the checkout editor with the ClickPost block already placed on the thank-you page. Click <b>Save</b>.</div></li>
      </ol>
    </div>`:''}
    <div class="cc-tip">Turning on both reaches ~${both}% of orders. The thank-you page catches the buyers the post-purchase page can’t.</div>
  </div>`;
}
function render(){
  if(S.view==='list'&&!S.created&&!S.demoStats) S.view='welcome';
  root.classList.toggle('wzmode',S.view==='flow'||S.view==='welcome'||S.view==='last');
  root.classList.toggle('listmode',S.view==='list'); root.classList.toggle('edmode',S.view==='editor');
  if(window.CPhome&&!document.getElementById('app-home').hidden) window.CPhome.render();
  root.innerHTML=S.view==='last'?lastScreen():S.view==='editor'?editor():S.view==='flow'?flow():S.view==='welcome'?welcome():list();
  save();
}
window.CPv1={reset(){clearT();try{sessionStorage.removeItem('cp-v1')}catch(e){}S=Object.assign(fresh(),{noBanner:true,mig2:true},Object.fromEntries([3,4,5,6,7,8,9,10,11,12,13,14].map(n=>['mig'+n,true])));layer().innerHTML='';render();},
  start(mode){if(mode==='manual'){S.view=S.created?'list':'welcome';render();goalModal()}else if(S.created){S.view='list';render()}else startGoal('auto')},
  connCard, act(a,v){const fake={dataset:{a,v}};handle(a,v,null)},
  demo(on){S.demoStats=on==null?!S.demoStats:!!on; if(S.demoStats&&(S.view==='welcome'||S.view==='flow'))S.view='list'; if(!S.demoStats&&S.view==='list'&&!S.created)S.view='welcome'; render(); return S.demoStats},
  isDemo(){return !!S.demoStats},
  status(){return {demo:!!S.demoStats,created:S.created,live:S.live&&S.strategyOn&&canLive(),attention:S.live&&S.strategyOn&&!canLive(),pct:reach().pct,offer:P[offered()]?.name||''}}};
render();
})();
