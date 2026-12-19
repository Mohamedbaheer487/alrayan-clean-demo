/* Alrayan Clean (Maadi) - demo content. English opens first.
   Photos: Alrayan Clean's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google (some translated). No prices shown. */
const C = {
 key: 'lc', lang: 'en',
 name: { ar: 'الريان كلين', en: 'Alrayan Clean' }, sub: { ar: 'دراي كلين ومغسلة · المعادي', en: 'Dry cleaning & laundry · Maadi' },
 title: { ar: 'الريان كلين | دراي كلين ومغسلة في المعادي', en: 'Alrayan Clean | Dry cleaning and laundry, Maadi' },
 phone: '01010441047', phoneShow: '010 1044 1047', wa: '201010441047',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Alrayan+Clean+Dry+Clean+Maadi']],
 rating: '4.7', ratingTxt: { ar: '76 تقييمًا على جوجل', en: '76 Google reviews' },
 stats: [{ v: '4.7', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '11–12:30', ar: 'كل يوم', en: 'every day' }, { v: '6', ar: 'أنواع خدمة', en: 'kinds of care' }, { v: '1 min', ar: 'لحجز الاستلام', en: 'to book a pickup' }],
 marquee: { ar: ['دراي كلين', 'غسيل ومكوى', 'بدل', 'فساتين سواريه', 'سجاد', 'ستاير', 'بطاطين', 'المعادي'], en: ['Dry cleaning', 'Wash & iron', 'Suits', 'Evening dresses', 'Carpets', 'Curtains', 'Blankets', 'Maadi'] },
 hero: { v: ['steam', 'iron', 'stack'], cap: [{ ar: 'بخار', en: 'Steam' }, { ar: 'مكوى مظبوط', en: 'Crisp ironing' }, { ar: 'متطبق ونضيف', en: 'Folded and fresh' }] },
 cats: [{ id: 'wear', ar: 'الهدوم', en: 'Clothes' }, { id: 'home', ar: 'البيت', en: 'Home' }],
 services: [
  { id: 'dry', cat: 'wear', v: 'iron2', ar: 'دراي كلين', en: 'Dry cleaning', dAr: 'للبدل والجواكت والهدوم الحساسة اللي ماينفعش تتغسل في المية.', dEn: 'For suits, jackets and delicate clothes that cannot go in water.', meta: [{ ar: 'للهدوم الحساسة', en: 'For delicates' }], incAr: ['فحص البقع', 'تنظيف جاف', 'كي وتعليق'], incEn: ['Stain check', 'Dry cleaning', 'Pressed and hung'] },
  { id: 'wash', cat: 'wear', v: 'spin', ar: 'غسيل ومكوى', en: 'Wash & iron', dAr: 'غسيل ونشافة ومكوى لهدوم كل يوم، ترجعلك نضيفة ومتطبقة.', dEn: 'Wash, dry and iron for everyday clothes, back clean and folded.', meta: [{ ar: 'كل يوم', en: 'Everyday' }], incAr: ['غسيل', 'نشافة', 'مكوى وتطبيق'], incEn: ['Washing', 'Drying', 'Ironing and folding'] },
  { id: 'iron', cat: 'wear', v: 'iron', ar: 'مكوى بس', en: 'Ironing only', dAr: 'قمصان وبناطيل ومكوى بالبخار يخلي الهدوم زي الجديدة.', dEn: 'Shirts, trousers and steam pressing that makes clothes look new.', meta: [{ ar: 'بالبخار', en: 'Steam press' }], incAr: ['قمصان على شماعة', 'بناطيل بكسرة', 'تغليف'], incEn: ['Shirts on hangers', 'Creased trousers', 'Wrapped'] },
  { id: 'dress', cat: 'wear', v: 'steam', ar: 'فساتين سواريه وفرح', en: 'Evening & wedding dresses', dAr: 'عناية خاصة بالفساتين والتطريز والخرز، وتغليف يحافظ عليها.', dEn: 'Special care for gowns, embroidery and beading, with protective covers.', meta: [{ ar: 'عناية خاصة', en: 'Special care' }], incAr: ['تنظيف يدوي للتطريز', 'بخار', 'كفر حماية'], incEn: ['Hand care for beading', 'Steam', 'Protective cover'] },
  { id: 'carpet', cat: 'home', v: 'ind', ar: 'سجاد وموكيت', en: 'Carpets & rugs', dAr: 'غسيل سجاد عميق يرجّع الألوان ويشيل التراب والبقع.', dEn: 'Deep carpet washing that brings back the colours and lifts dust and stains.', meta: [{ ar: 'بالمتر', en: 'By the metre' }], incAr: ['نفض', 'غسيل عميق', 'تنشيف كامل'], incEn: ['Dusting', 'Deep wash', 'Full drying'] },
  { id: 'curtain', cat: 'home', v: 'fold', ar: 'ستاير وبطاطين ومفارش', en: 'Curtains, blankets & bedding', dAr: 'الحاجات الكبيرة اللي الغسالة ماتشيلهاش.', dEn: 'The big items your washing machine cannot handle.', meta: [{ ar: 'قطع كبيرة', en: 'Large items' }], incAr: ['ستاير', 'بطاطين', 'مفارش وألحفة'], incEn: ['Curtains', 'Blankets', 'Covers and duvets'] }
 ],
 works: [
  { v: 'steam', ar: 'البخار', en: 'Steam', sAr: 'من غير لمعة', sEn: 'No shine marks' },
  { v: 'iron', ar: 'المكوى', en: 'Pressing', sAr: 'كسرة مظبوطة', sEn: 'Sharp creases' },
  { v: 'machine', ar: 'الغسيل', en: 'Washing', sAr: 'نضافة عميقة', sEn: 'Deep clean' },
  { v: 'stack', ar: 'التطبيق', en: 'Folding', sAr: 'جاهز للدولاب', sEn: 'Closet ready' },
  { v: 'laund', ar: 'المحل', en: 'The shop', sAr: 'شغل كل يوم', sEn: 'Busy every day' },
  { v: 'ind', ar: 'السجاد', en: 'Carpets', sAr: 'ألوان راجعة', sEn: 'Colours back' }
 ],
 wall: [{ img: 'media/g9.jpg', ar: 'الريان كلين', en: 'Alrayan Clean' }, { img: 'media/g3.jpg', ar: 'المحل', en: 'The shop' }, { img: 'media/g4.jpg', ar: 'فساتين', en: 'Dresses' }, { img: 'media/g2.jpg' }, { img: 'media/g6.jpg' }, { img: 'media/g5.jpg', ar: 'سجاد', en: 'Carpets' }, { img: 'media/g1.jpg' }, { img: 'media/g7.jpg' }, { img: 'media/g8.jpg' }],
 why: [
  { ar: 'جودة وخدمة بعد البيع', en: 'Quality and aftercare', dAr: 'زباينا بيقولوا: أحسن جودة وخدمة بعد البيع، شكرًا إسلام والفريق.', dEn: 'Customers say: the best quality and aftercare, thanks to Islam and the team.' },
  { ar: 'محترمين ومحترفين', en: 'Decent and professional', dAr: 'تعامل محترم وشغل محترف من أول ما تدخل.', dEn: 'Respectful service and professional work from the moment you walk in.' },
  { ar: 'كل حاجة في مكان واحد', en: 'All in one place', dAr: 'من القميص لحد السجادة والستارة، كله عندنا.', dEn: 'From a shirt to a carpet or a curtain, all in one place.' },
  { ar: 'مواعيد طويلة', en: 'Long hours', dAr: 'مفتوحين كل يوم لحد نص الليل ونص.', dEn: 'Open every day until 12:30 at night.' }
 ],
 reviews: [
  { n: 'Shahenda Haggagy', native: true, en: 'Very nice experience, very decent and professional. I totally recommend them.', ar: 'تجربة حلوة جدًا، ناس محترمين ومحترفين جدًا. أنصح بيهم جدًا.' },
  { n: 'Amro Megahed', native: true, en: 'The best ever in Zahraa, quality and after service. Thanks to Islam and the team.', ar: 'الأحسن في الزهراء، جودة وخدمة بعد البيع. شكرًا إسلام والفريق.' },
  { n: 'Scar Face', native: true, en: 'Great service.', ar: 'خدمة ممتازة.' }
 ],
 visit: { addr: { ar: 'شارع محمود متولي، المعراج العلوي، المعادي (البساتين الشرقية)', en: 'Mahmoud Metwally St, El Me\'raj El Olwy, Maadi (El Basatin Sharkeya), Cairo' }, hours: { ar: 'كل يوم من 11 الصبح لـ 12:30 بالليل', en: 'Every day, 11 AM to 12:30 AM' }, map: 'https://www.google.com/maps/search/?api=1&query=29.9781255,31.3134228', q: '29.9781255,31.3134228' },
 form: {
  svcLabel: { ar: 'محتاج إيه؟', en: 'What do you need?' },
  fields: [
   { k: 'date', type: 'date', def: 0, ar: 'يوم الاستلام', en: 'Pickup / drop-off day' },
   { k: 'time', type: 'times', opts: ['11:00-14:00', '14:00-17:00', '17:00-20:00', '20:00-23:00'], ar: 'الوقت', en: 'Time slot' },
   { k: 'how', type: 'select', ar: 'الطريقة', en: 'How', opts: [{ v: 'pickup', ar: 'استلام من البيت', en: 'Pick up from my home' }, { v: 'drop', ar: 'هجيبها المحل', en: 'I\'ll bring it to the shop' }] },
   { k: 'area', ar: 'العنوان / المنطقة', en: 'Address / area', ph: { ar: 'مثلًا: زهراء المعادي، عمارة ...', en: 'e.g. Zahraa El Maadi, building ...' } }
  ]
 },
 T: {
  ar: {
   slogan: 'دراي كلين ومغسلة في المعادي', navFeat: 'سلة الغسيل', navBook: 'احجز استلام',
   heroKick: 'دراي كلين ومغسلة · المعادي', heroTitle: 'هدومك ترجع <em>زي الجديدة.</em>', heroSub: 'دراي كلين وغسيل ومكوى وفساتين وسجاد وستاير، من المعادي. حط هدومك في السلة وحدد الميعاد من موبايلك.',
   heroCta: 'املأ السلة', heroCta2: 'الخدمات',
   svKick: 'الخدمات', svTitle: 'عناية بكل <em>قطعة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'ورا الكاونتر', wkTitle: 'بخار ومكوى <em>وتفاصيل.</em>',
   glKick: 'من المحل', glTitle: 'صور حقيقية <em>من الريان كلين.</em>',
   whyKick: 'ليه الريان', whyTitle: 'محترمين، محترفين، <em>وقريبين منك.</em>',
   rvKick: 'آراء الزباين', rvTitle: '4.7 على <em>جوجل.</em>',
   bkKick: 'احجز', bkTitle: 'حدد الميعاد، <em>والباقي علينا.</em>', bkSub: 'ابعت الطلب ونأكدلك الاستلام والتسليم على واتساب.',
   st1: 'اختار الخدمة والميعاد', st2: 'نأكدلك على واتساب', st3: 'هدومك ترجع نضيفة',
   fNotesPh: 'عدد القطع، أو بقعة معينة محتاجة اهتمام',
   viKick: 'العنوان', viTitle: 'في <em>المعادي.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة الريان كلين على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Dry cleaning and laundry in Maadi', navFeat: 'Laundry basket', navBook: 'Book a pickup',
   heroKick: 'Dry cleaning & laundry · Maadi', heroTitle: 'Your clothes, back <em>like new.</em>', heroSub: 'Dry cleaning, wash and iron, dresses, carpets and curtains in Maadi. Put your items in the basket and pick a time on your phone.',
   heroCta: 'Fill the basket', heroCta2: 'Services',
   svKick: 'Services', svTitle: 'Care for <em>every piece.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'Behind the counter', wkTitle: 'Steam, press <em>and detail.</em>',
   glKick: 'From the shop', glTitle: 'Real photos <em>from Alrayan Clean.</em>',
   whyKick: 'Why Alrayan', whyTitle: 'Decent, professional, <em>and close by.</em>',
   rvKick: 'Reviews', rvTitle: '4.7 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'Pick a time, <em>we do the rest.</em>', bkSub: 'Send your request and we confirm pickup and return on WhatsApp.',
   st1: 'Pick the service and time', st2: 'We confirm on WhatsApp', st3: 'Clothes come back clean',
   fNotesPh: 'Number of pieces, or a stain that needs attention',
   viKick: 'Address', viTitle: 'In <em>Maadi.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Alrayan Clean\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'RC', start: 2000, money: true,
  item: { ar: 'طلب', en: 'order' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'New' }, { id: 'in', ar: 'اتستلم', en: 'Received' }, { id: 'clean', ar: 'بيتنضف', en: 'Cleaning' }, { id: 'ready', ar: 'جاهز', en: 'Ready' }, { id: 'done', ar: 'اتسلم للزبون', en: 'Returned' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'اتلغى', en: 'Cancelled' },
  kpi: ['new', 'clean', 'ready'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'قطع في المحل' : 'Pieces in the shop', I.filter(j => ['in', 'clean', 'ready'].includes(j.status)).reduce((a, j) => a + (+j.pcs || 0), 0)]],
  sources: ['website', 'whatsapp', 'walkin', 'facebook', 'google', 'repeat', 'referral'],
  fields: [
   { k: 'pcs', type: 'number', ar: 'عدد القطع', en: 'Pieces', card: true },
   { k: 'how', type: 'select', ar: 'الطريقة', en: 'How', card: true, opts: [{ v: 'pickup', ar: 'استلام من البيت', en: 'Home pickup' }, { v: 'drop', ar: 'في المحل', en: 'Drop-off' }] },
   { k: 'speed', type: 'select', ar: 'السرعة', en: 'Speed', opts: [{ v: 'normal', ar: 'عادي', en: 'Normal' }, { v: 'express', ar: 'مستعجل', en: 'Express' }] },
   { k: 'area', ar: 'العنوان', en: 'Address' },
   { k: 'tag', ar: 'رقم التيكيت', en: 'Tag no.' },
   { k: 'pref', grp: 'cust', ar: 'تفضيلات (نشا، شماعة...)', en: 'Preferences (starch, hangers...)' }
  ],
  blank: { how: 'drop', speed: 'normal', pcs: 1, source: 'walkin' },
  custCol: 'pref',
  line: (j, h) => h.svN(j) + ' · ' + (j.pcs || 0) + (h.lang === 'ar' ? ' قطعة' : ' pcs') + (j.speed === 'express' ? ' · ⚡' : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الاستلام', en: 'Confirm pickup', text: `أهلًا ${j.name}، المندوب هيعدي ${h.fmtD(j.date)} ${j.time || ''} يستلم الهدوم. رقم الطلب ${j.id}.` },
   { ar: 'جاهز', en: 'Ready', text: `أهلًا ${j.name}، طلبك ${j.id} (${j.pcs || ''} قطعة) جاهز. ${j.how === 'pickup' ? 'نبعتهولك إمتى؟' : 'تقدر تعدي تستلمه لحد 12:30 بالليل.'}` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm pickup', text: `Hi ${j.name}, our rider will collect your clothes ${h.fmtD(j.date)} ${j.time || ''}. Order no. ${j.id}.` },
   { ar: 'جاهز', en: 'Ready', text: `Hi ${j.name}, your order ${j.id} (${j.pcs || ''} pieces) is ready. ${j.how === 'pickup' ? 'When shall we deliver it?' : 'Pick it up any time until 12:30 AM.'}` }
  ],
  follow: { days: 14, ar: 'تذكير بالغسيل الجاي', en: 'Next wash reminder', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, it has been two weeks since your last order at Alrayan Clean. Shall we book a pickup this week?` : `أهلًا ${j.name}، عدّى أسبوعين على آخر طلب في الريان كلين. نحجزلك استلام الأسبوع ده؟` },
  print: { ar: 'تيكيت الطلب', en: 'Order tag' },
  T: {
   ar: { newItem: '+ طلب جديد', v_board: 'الطلبات', s_board: 'من الاستلام لحد ما ترجع', v_agenda: 'جدول المندوب', s_agenda: 'الاستلام والتسليم بالوقت', bySvc: 'الأكثر طلبًا', d_info: 'الطلب' },
   en: { newItem: '+ New order', v_board: 'Orders', s_board: 'From pickup to return', v_agenda: 'Rider plan', s_agenda: 'Pickups and returns by time', d_info: 'Order' }
  },
  seed: [
   { name: 'Shahd Hamed', phone: '01011223344', services: ['dress'], d: 0, time: '17:00-20:00', status: 'ready', pcs: 1, how: 'drop', speed: 'normal', tag: 'A-118', source: 'repeat', total: 450, paid: 450, notes: 'Beaded evening dress' },
   { name: 'Amr Mahmoud', phone: '01122334455', services: ['dry', 'iron'], d: 0, time: '14:00-17:00', status: 'clean', pcs: 9, how: 'pickup', speed: 'express', area: 'Zahraa El Maadi, Bldg 12', tag: 'A-121', source: 'whatsapp', total: 520, paid: 0, pref: 'Light starch, shirts on hangers' },
   { name: 'Nesma Fathy', phone: '01233445566', services: ['carpet'], d: -1, status: 'clean', pcs: 2, how: 'pickup', speed: 'normal', area: 'Maadi Degla', tag: 'C-044', source: 'facebook', total: 900, paid: 400, notes: '2 rugs, 6 m²' },
   { name: 'Islam Zaki', phone: '01544556677', services: ['wash'], d: 0, time: '20:00-23:00', status: 'new', pcs: 14, how: 'pickup', speed: 'normal', area: 'El Me\'raj', source: 'website' },
   { name: 'Hoda Salem', phone: '01066778899', services: ['curtain'], d: 1, time: '11:00-14:00', status: 'new', pcs: 6, how: 'pickup', speed: 'normal', area: 'Zahraa El Maadi', source: 'google' },
   { name: 'Karim Adel', phone: '01277889900', services: ['dry'], d: 0, status: 'in', pcs: 3, how: 'drop', speed: 'normal', tag: 'A-124', source: 'walkin', total: 330, paid: 330 },
   { name: 'Mai Ibrahim', phone: '01188990011', services: ['iron'], d: -15, status: 'done', pcs: 12, how: 'pickup', speed: 'normal', source: 'repeat', total: 240, paid: 240, pref: 'Fold, no hangers' },
   { name: 'Tarek Nour', phone: '01099001122', services: ['wash', 'iron'], d: -16, status: 'done', pcs: 18, how: 'drop', source: 'walkin', total: 420, paid: 420 },
   { name: 'Rasha Gamal', phone: '01200112233', services: ['dress'], d: -2, status: 'cancel', pcs: 1, how: 'drop', source: 'website' }
  ]
 }
};
