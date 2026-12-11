/* 📍 ร้านอยู่ไหน: ปุ่ม + การ์ดที่ตั้งร้าน (ใช้ได้ทุกหน้าลูกค้า · ไม่ต้องใช้ API key) */
(function(){
  const css=`.sibtn{display:inline-flex;align-items:center;gap:4px;margin-top:4px;padding:3px 10px;border-radius:99px;border:1px solid rgba(20,184,166,.55);background:rgba(20,184,166,.12);color:#0f766e;font:600 12.5px "IBM Plex Sans Thai",system-ui,sans-serif;cursor:pointer;white-space:nowrap;text-decoration:none;line-height:1.5}
.sibtn.wt{background:rgba(255,255,255,.92);color:#0f766e;border-color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.sibtn.dk{color:#5eead4;background:rgba(20,184,166,.16)}
.si-ov{position:fixed;inset:0;z-index:300;background:rgba(5,8,12,.6);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center;animation:siIn .2s ease}
@keyframes siIn{from{opacity:0}}
.si{width:100%;max-width:520px;max-height:92vh;overflow:auto;background:#0f1720;color:#eef6ff;border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));font-family:"IBM Plex Sans Thai",system-ui,sans-serif;box-shadow:0 -10px 40px rgba(0,0,0,.5);border-top:2px solid #2dd4bf}
@media (min-width:700px){.si-ov{align-items:center}.si{border-radius:22px;border:1px solid rgba(45,212,191,.5)}}
.si h3{margin:0 0 2px;font:700 19px Kanit,"IBM Plex Sans Thai",sans-serif}.si .s{color:#9fb3c8;font-size:13px}
.si .mp{margin:12px 0;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.12);background:#1b2633;aspect-ratio:16/10}.si .mp iframe{width:100%;height:100%;border:0;display:block}
.si .r{display:flex;gap:10px;align-items:flex-start;padding:7px 0;font-size:14.5px;border-top:1px dashed rgba(255,255,255,.12)}.si .r:first-of-type{border-top:0}.si .r i{font-style:normal;width:22px;text-align:center}
.si .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.si .bt a,.si .bt button{min-height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:6px;font:700 15px "IBM Plex Sans Thai",sans-serif;text-decoration:none;border:0;cursor:pointer}
.si .go{grid-column:1/-1;color:#fff;background:linear-gradient(135deg,#3b82f6,#14b8a6);box-shadow:0 6px 18px rgba(20,184,166,.4)}
.si .tel{color:#eef6ff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18)!important}.si .x{color:#9fb3c8;background:transparent;border:1px solid rgba(255,255,255,.15)!important}
.si .pv{display:block;text-align:center;margin-top:10px;font-size:12px;color:#9fb3c8}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let SHOP='noodle',D=null,P=null;
  function client(){try{const c=window.APP_CONFIG||{};return window.supabase.createClient(c.SUPABASE_URL,c.SUPABASE_KEY,{auth:{persistSession:false}})}catch(e){return null}}
  function load(){if(P)return P;const sb=client();P=sb?sb.rpc('public_shop_info',{p_shop:SHOP}).then(r=>{D=(r&&r.data)||null;return D},()=>null):Promise.resolve(null);return P}
  async function open(){const ov=document.createElement('div');ov.className='si-ov';ov.innerHTML='<div class="si" role="dialog" aria-modal="true"><p class="s">กำลังโหลด…</p></div>';
    ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-six]'))ov.remove()});document.body.appendChild(ov);
    const d=await load()||{};const ll=d.lat!=null&&d.lng!=null&&isFinite(+d.lat)&&isFinite(+d.lng)?(+d.lat)+','+(+d.lng):'';
    const nav=ll?'https://www.google.com/maps/dir/?api=1&destination='+ll:(d.map||(d.addr?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.addr):''));
    const emb=ll?'https://maps.google.com/maps?q='+ll+'&z=16&output=embed':(d.addr?'https://maps.google.com/maps?q='+encodeURIComponent(d.addr)+'&z=16&output=embed':'');
    const tel=String(d.phone||'').replace(/[^\d+]/g,'');
    ov.querySelector('.si').innerHTML=`<h3>📍 ${esc(d.name||'ร้านอยู่ไหน')}</h3><p class="s">แตะ "นำทาง" เพื่อเปิด Google Maps</p>
      ${emb?`<div class="mp"><iframe src="${esc(emb)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="แผนที่ร้าน"></iframe></div>`:'<p class="s" style="margin:12px 0">ร้านยังไม่ได้ปักหมุดที่ตั้ง</p>'}
      ${d.addr?`<div class="r"><i>🏠</i><span>${esc(d.addr)}</span></div>`:''}${d.hours?`<div class="r"><i>🕘</i><span>${esc(d.hours)}</span></div>`:''}${d.phone?`<div class="r"><i>📞</i><span>${esc(d.phone)}</span></div>`:''}
      <div class="bt">${nav?`<a class="go" href="${esc(nav)}" target="_blank" rel="noopener">🧭 นำทางด้วย Google Maps</a>`:''}${tel?`<a class="tel" href="tel:${esc(tel)}">📞 โทรหาร้าน</a>`:''}<button type="button" class="x" data-six ${tel?'':'style="grid-column:1/-1"'}>ปิด</button></div>
      <a class="pv" href="privacy.html?s=${SHOP==='noodle'?'nl':SHOP}">🔒 ประกาศความเป็นส่วนตัว</a>`}
  window.SI={shop:s=>{SHOP=s==='po'||s==='kn'?s:'noodle'},open,
    btn:(dark)=>`<button type="button" class="sibtn${dark==='wt'?' wt':dark?' dk':''}" data-si="1">📍 ร้านอยู่ไหน</button>`,
    mount(sel,dark){const el=typeof sel==='string'?document.querySelector(sel):sel;if(!el||el.querySelector('[data-si]'))return;el.insertAdjacentHTML('beforeend',' '+this.btn(dark))}};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-si]');if(b){e.preventDefault();open()}});
})();
