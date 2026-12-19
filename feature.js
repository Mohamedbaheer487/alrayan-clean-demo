/* Alrayan Clean - laundry basket: add items with + / -, choose care and speed, pick home pickup or drop-off and a time slot. The order lands in the shop's dashboard with a piece count. */
window.FEATURE = (() => {
 const IT = [
  { id: 'shirt', ic: 'M10 6l6-3 2 3h-4l-2 4 2 14H8l2-14-2-4H4l2-3z', ar: 'قميص / بلوزة', en: 'Shirt / blouse', svc: 'wash' },
  { id: 'trousers', ic: 'M7 3h10l1 20h-4l-2-12-2 12H6z', ar: 'بنطلون / جيبة', en: 'Trousers / skirt', svc: 'wash' },
  { id: 'suit', ic: 'M8 3l4 4 4-4 4 3-2 17H6L4 6zM12 7v16', ar: 'بدلة / جاكت', en: 'Suit / jacket', svc: 'dry' },
  { id: 'dress', ic: 'M9 3h6l-1 5 5 15H5l5-15z', ar: 'فستان', en: 'Dress', svc: 'dry' },
  { id: 'gown', ic: 'M10 3h4l-1 4 7 16H4l7-16z M8 14h8', ar: 'فستان سواريه / فرح', en: 'Evening / wedding gown', svc: 'dress' },
  { id: 'abaya', ic: 'M9 3h6l3 20H6zM12 3v20', ar: 'عباية / جلابية', en: 'Abaya / galabeya', svc: 'dry' },
  { id: 'blanket', ic: 'M3 6h18v12H3zM3 10h18M3 14h18', ar: 'بطانية / لحاف', en: 'Blanket / duvet', svc: 'curtain' },
  { id: 'curtain', ic: 'M3 3h18M5 3v18c3-2 4-8 4-18M19 3v18c-3-2-4-8-4-18', ar: 'ستارة', en: 'Curtain', svc: 'curtain' },
  { id: 'carpet', ic: 'M4 5h16v14H4zM7 8h10v8H7z', ar: 'سجادة', en: 'Carpet / rug', svc: 'carpet' }
 ];
 const CARE = [{ id: 'auto', ar: 'إحنا نختار المناسب', en: 'Best for each item' }, { id: 'iron', ar: 'مكوى بس', en: 'Ironing only' }];
 const st = { q: { shirt: 5, trousers: 2 }, care: 'auto', speed: 'normal', how: 'pickup', day: 0, slot: '17:00-20:00' };
 const L = {
  ar: { kick: 'سلة الغسيل', title: 'حط هدومك في السلة، <em>وإحنا نيجي ناخدها.</em>', sub: 'زوّد القطع واختار نوع الخدمة والميعاد. الطلب بيوصل المحل على طول ونأكدلك على واتساب.', care: 'الخدمة', speed: 'السرعة', normal: 'عادي', express: 'مستعجل', how: 'الاستلام', pickup: 'المندوب ياخدها من البيت', drop: 'هجيبها المحل', day: 'اليوم', slot: 'الوقت', area: 'العنوان', areaPh: 'المنطقة والعمارة', name: 'الاسم', phone: 'واتساب', basket: 'السلة', pcs: 'قطعة', empty: 'السلة فاضية، زوّد قطعة', send: 'احجز الاستلام', need: 'زوّد قطع واكتب اسمك ورقمك', ok: 'وصل طلبك! رقم الطلب', wa: 'ابعته على واتساب', days: ['النهارده', 'بكرة', 'بعد بكرة'], note: 'الأسعار والمواعيد بتتأكد على واتساب.' },
  en: { kick: 'Laundry basket', title: 'Fill the basket, <em>we come and collect it.</em>', sub: 'Add your items, choose the care and a time. The order goes straight to the shop and we confirm on WhatsApp.', care: 'Care', speed: 'Speed', normal: 'Normal', express: 'Express', how: 'Pickup', pickup: 'Collect from my home', drop: 'I\'ll bring it in', day: 'Day', slot: 'Time slot', area: 'Address', areaPh: 'Area and building', name: 'Name', phone: 'WhatsApp', basket: 'Basket', pcs: 'pieces', empty: 'The basket is empty. Add an item.', send: 'Book the pickup', need: 'Add items, your name and number', ok: 'Order received! Order no.', wa: 'Send on WhatsApp', days: ['Today', 'Tomorrow', 'Day after'], note: 'Prices and return times are confirmed on WhatsApp.' }
 };
 const total = () => Object.values(st.q).reduce((a, b) => a + b, 0);
 const ico = d => `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
 function draw(ctx) {
  const l = L[ctx.lang], t = total();
  ctx.$$('[data-qn]').forEach(e => { const v = st.q[e.dataset.qn] || 0; e.textContent = v; e.closest('.lb-it').classList.toggle('on', v > 0); });
  ctx.$('#lbCount').textContent = t;
  const sel = IT.filter(i => st.q[i.id]);
  ctx.$('#lbList').innerHTML = sel.length ? sel.map(i => `<li><span>${ctx.nm(i)}</span><b>× ${st.q[i.id]}</b></li>`).join('') : `<li class="mut">${l.empty}</li>`;
  ctx.$('#lbBag').style.setProperty('--fill', Math.min(1, t / 25));
  ctx.$('#lbArea').closest('label').hidden = st.how !== 'pickup';
 }
 return {
  render(ctx) {
   const l = L[ctx.lang], seg = (k, arr) => `<div class="lb-seg">${arr.map(([v, t]) => `<button type="button" data-${k}="${v}" class="${String(st[k]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
   return `<div class="feat lb-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="lb"><div class="lb-items">${IT.map(i => `<div class="lb-it"><i>${ico(i.ic)}</i><span>${ctx.nm(i)}</span><div class="lb-q"><button type="button" data-dec="${i.id}" aria-label="-">−</button><b data-qn="${i.id}">0</b><button type="button" data-inc="${i.id}" aria-label="+">+</button></div></div>`).join('')}</div>
   <div class="lb-side"><div class="lb-bag" id="lbBag"><div class="lb-top"><p class="kick">${l.basket}</p><p class="lb-n"><b id="lbCount">0</b> ${l.pcs}</p></div><ul id="lbList"></ul></div>
    <p class="lb-l">${l.care}</p>${seg('care', CARE.map(c => [c.id, ctx.nm(c)]))}
    <p class="lb-l">${l.speed}</p>${seg('speed', [['normal', l.normal], ['express', l.express]])}
    <p class="lb-l">${l.how}</p>${seg('how', [['pickup', l.pickup], ['drop', l.drop]])}
    <div class="lb-2"><label><span>${l.day}</span><select id="lbDay">${l.days.map((d, i) => `<option value="${i}">${d}</option>`).join('')}</select></label><label><span>${l.slot}</span><select id="lbSlot">${['11:00-14:00', '14:00-17:00', '17:00-20:00', '20:00-23:00'].map(s => `<option ${s === st.slot ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>
    <label><span>${l.area}</span><input id="lbArea" placeholder="${l.areaPh}"></label>
    <div class="lb-2"><label><span>${l.name}</span><input id="lbName" autocomplete="name"></label><label><span>${l.phone}</span><input id="lbPhone" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="lbSend">${l.send}</button><p class="mut lb-note">${l.note}</p><p class="err" id="lbErr" hidden>${l.need}</p><div class="lb-ok" id="lbOk" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-inc]').forEach(b => b.onclick = () => { st.q[b.dataset.inc] = (st.q[b.dataset.inc] || 0) + 1; draw(ctx); });
   ctx.$$('[data-dec]').forEach(b => b.onclick = () => { const k = b.dataset.dec; if (st.q[k]) { st.q[k]--; if (!st.q[k]) delete st.q[k]; } draw(ctx); });
   ['care', 'speed', 'how'].forEach(k => ctx.$$(`[data-${k}]`).forEach(b => b.onclick = () => { st[k] = b.getAttribute('data-' + k); ctx.$$(`[data-${k}]`).forEach(x => x.classList.toggle('on', x === b)); draw(ctx); }));
   $('#lbSend').onclick = () => {
    const l = L[ctx.lang], n = $('#lbName').value.trim(), ph = $('#lbPhone').value.replace(/\D/g, '');
    if (!total() || n.length < 2 || ph.length < 8) { $('#lbErr').hidden = false; return; }
    $('#lbErr').hidden = true;
    const sel = IT.filter(i => st.q[i.id]), items = sel.map(i => `${st.q[i.id]} ${i.en}`).join(', ');
    const svcs = st.care === 'iron' ? ['iron'] : [...new Set(sel.map(i => i.svc))];
    const it = ctx.DB.add({ name: n, phone: ph, services: svcs, date: ctx.DB.off(+$('#lbDay').value), time: $('#lbSlot').value, pcs: total(), how: st.how, speed: st.speed, area: $('#lbArea').value.trim(), status: 'new', source: 'website', notes: `Basket: ${items}` });
    $('#lbOk').hidden = false; $('#lbOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Alrayan Clean order ${it.id}\n${items}\n${st.care === 'iron' ? 'Ironing only' : 'Best care per item'} · ${st.speed}\n${st.how === 'pickup' ? 'Pickup: ' + (it.area || '-') : 'Drop-off at shop'} · ${it.date} ${it.time}\n${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
