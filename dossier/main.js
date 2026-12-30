/* ==========================================================================
   Sulochana Gothwal Law Chambers LLP — Dossier Edition (Variation 3) JS
   Handles 4-tab hero swap spine, scored 15-row practice ledger, partners
   diptych drawers, Pan-India corridor switcher, 23-item archive, lightbox,
   FAQ accordion, and verbatim BCI Rule 36 disclaimer gate.
   ========================================================================== */

(function () {
  'use strict';

  const BCI_KEY = 'sglc_dossier_bci_accepted_v1';

  /* ---------- 15 Practice Areas (strictly factual, from client PDFs) ---------- */
  const PRACTICES = [
    {
      no: '01', cat: 'appellate', forum: 'Supreme Court · SCI', name: 'Supreme Court & SLPs',
      desc: 'Special Leave Petitions, civil and criminal appeals, and transfer petitions before the Hon’ble Supreme Court of India, New Delhi.',
      points: [
        'Special Leave Petitions (SLPs) from High Courts across India',
        'Civil and criminal appellate representation in New Delhi',
        'Transfer petitions and matters of national legal importance',
        'Coordinated drafting led by SCBA member Adv. Vikas Gothwal and Adv. Akash Gothwal'
      ]
    },
    {
      no: '02', cat: 'appellate', forum: 'SCI · HC', name: 'Constitutional & Writ Petitions',
      desc: 'Article 32, 226 & 227 writs addressing statutory action, public interest, and fundamental rights.',
      points: [
        'Article 32 Writ Petitions before the Supreme Court of India',
        'Article 226 & 227 Writ Petitions before state High Courts',
        'Public interest litigation and administrative law challenges',
        'Fundamental rights and constitutional interpretation'
      ]
    },
    {
      no: '03', cat: 'banking', forum: 'DRT · DRAT', name: 'Banking Law, DRT & DRAT',
      desc: 'Debt recovery applications, institutional banking disputes, and appellate representation nationwide.',
      points: [
        'Original applications and appeals before DRT and DRAT',
        'Banking and financial dispute advisory for institutions',
        'Secured asset enforcement and regulatory proceedings',
        'Recognized by Axis Bank state leadership in Rajasthan'
      ]
    },
    {
      no: '04', cat: 'banking', forum: 'DRT · HC', name: 'SARFAESI Act & Recovery',
      desc: 'Section 13(2), 13(4) and Section 17 proceedings, auction challenges, and secured credit remedies.',
      points: [
        'SARFAESI notice responses and Section 17 filings',
        'Secured asset possession and auction proceedings',
        'Writ challenges involving financial recovery actions',
        'Coordination with bank officers and regional counsel'
      ]
    },
    {
      no: '05', cat: 'criminal', forum: 'BNS · BNSS · BSA', name: 'Criminal Defense & Bail',
      desc: 'Trial-to-appellate representation in serious criminal litigation, regular and anticipatory bail matters.',
      points: [
        'Regular and anticipatory bail petitions across courts',
        'Criminal appeals, revisions, and serious trial defence',
        'Representation under BNS, BNSS, and BSA statutes',
        'Grounded in Adv. Vikas Gothwal’s book "Police Investigation"'
      ]
    },
    {
      no: '06', cat: 'criminal', forum: 'HC · SCI', name: 'Quashing & Preventive Laws',
      desc: 'FIR quashing petitions, preventive detention safeguards, and coordinated appellate defence strategy.',
      points: [
        'FIR and criminal proceedings quashing petitions',
        'Preventive law and statutory liberty safeguards',
        'Procedural scrutiny and trial-to-appellate strategy',
        'Pan-India High Court support via associate counsel'
      ]
    },
    {
      no: '07', cat: 'criminal', forum: 'HC · Civil', name: 'Civil & Property Litigation',
      desc: 'Land title suits, partition, injunctions, specific performance, and civil appeals across states.',
      points: [
        'Title, partition, possession, and injunction disputes',
        'Civil appeals and revision petitions before High Courts',
        'Specific performance and documentary verification',
        'Long-horizon litigation planning'
      ]
    },
    {
      no: '08', cat: 'banking', forum: 'NCLT · HC', name: 'Corporate, Commercial & NCLT',
      desc: 'Corporate governance disputes, commercial litigation, and proceedings before the NCLT.',
      points: [
        'National Company Law Tribunal (NCLT) advocacy',
        'Shareholder, director, and corporate dispute resolution',
        'High-value commercial litigation management',
        'Informed by finance and infrastructure board leadership'
      ]
    },
    {
      no: '09', cat: 'banking', forum: 'Arbitration', name: 'Arbitration & Dispute Resolution',
      desc: 'Domestic arbitral proceedings, Section 9/11/34/37 petitions, and commercial award disputes.',
      points: [
        'Representation before arbitral tribunals',
        'Interim relief and award enforcement or challenge petitions',
        'Commercial, infrastructure, and contract disputes',
        'Structured settlement advisory'
      ]
    },
    {
      no: '10', cat: 'appellate', forum: 'CAT · HC', name: 'Service Matters & CAT',
      desc: 'Seniority, promotion, disciplinary, and pension disputes before CAT, High Courts and SCI.',
      points: [
        'Central Administrative Tribunal (CAT) applications',
        'High Court writs in employment and service disputes',
        'Service rules advisory for personnel and bodies',
        'Drafting and appellate briefing across states'
      ]
    },
    {
      no: '11', cat: 'authorities', forum: 'DDA · JDA · HUDA', name: 'Development Authorities',
      desc: 'Pan-India representation before DDA, JDA, HUDA, MHADA, BDA and town planning regulators.',
      points: [
        'Proceedings before DDA, JDA, HUDA, MHADA, and BDA',
        'Land acquisition and town planning litigation',
        'Allotment, lease, regularization, and notice responses',
        'Writ challenges involving urban authority decisions'
      ]
    },
    {
      no: '12', cat: 'authorities', forum: 'RERA · Revenue', name: 'Real Estate, RERA & Revenue',
      desc: 'RERA complaints and appeals, Revenue Board proceedings, and infrastructure project disputes.',
      points: [
        'RERA regulatory filings, defences, and appeals',
        'Revenue Board and land record proceedings',
        'Builder-buyer and development compliance matters',
        'Title examination and regulatory advocacy'
      ]
    },
    {
      no: '13', cat: 'authorities', forum: 'AFT · Defence', name: 'Defence Law & AFT',
      desc: 'Armed Forces Tribunal matters, defence legal support, and BNS/BNSS/BSA briefings for Indian Army, CRPF and BRO personnel.',
      points: [
        'Armed Forces Tribunal (AFT) and service proceedings',
        'Training lectures for Indian Army and CRPF RTC Jodhpur',
        'Honoured by 322 Inf Bde, BRO Pune and Signal Regiment',
        'Representation in defence-related legal matters'
      ]
    },
    {
      no: '14', cat: 'authorities', forum: 'Pan-India', name: 'NRI Property Management',
      desc: 'Title protection, documentation oversight, and court representation for NRI holdings in India.',
      points: [
        'Indian property protection and compliance oversight',
        'Partition, tenancy, and title clearance litigation',
        'Power of attorney and record verification',
        'Coordinated cross-state representation'
      ]
    },
    {
      no: '15', cat: 'banking', forum: 'Advisory', name: 'Contract Law & Legal Advisory',
      desc: 'Commercial agreement drafting, institutional opinions, pre-litigation dispute mitigation, and ongoing counsel for banking and corporate teams.',
      points: [
        'Commercial contract drafting and statutory review',
        'Institutional legal opinions and risk assessment',
        'Legal notices and pre-litigation resolution',
        'Ongoing support for banking and corporate teams'
      ]
    }
  ];

  /* ---------- Pan-India Corridor Data ---------- */
  const COURTS = [
    {
      code: 'SCI', short: 'Supreme Court', loc: 'New Delhi · Apex Forum', name: 'Supreme Court of India',
      desc: 'Active representation led by SCBA member Advocate Vikas Gothwal and Designated Partner Advocate Akash Gothwal in Special Leave Petitions, Article 32 writs, and transfer petitions.',
      img: '../assets/images/dossier-hero-fold.jpg', contain: false, pos: 'center 52%',
      tags: ['Special Leave Petitions', 'Article 32 Writs', 'Transfer Petitions', 'Appeals']
    },
    {
      code: 'RHC', short: 'Rajasthan HC', loc: 'Jaipur & Jodhpur Benches', name: 'Rajasthan High Court',
      desc: 'Primary seat anchored by our Jaipur head office at Sulochana Tower, handling writs, criminal defence, banking, corporate, civil, and service matters across both benches.',
      img: '../assets/images/chamber-interior.jpg', contain: false, pos: 'center center',
      tags: ['Jaipur Bench', 'Jodhpur Principal Seat', 'Constitutional Writs', 'Bail & Quashing']
    },
    {
      code: 'MHC', short: 'Meghalaya HC', loc: 'Shillong · North-East India', name: 'High Court of Meghalaya',
      desc: 'Direct regional presence reflecting the chamber’s Pan-India appellate reach from western and northern states into North-East India.',
      img: '../assets/images/meghalaya-high-court.jpg', contain: true,
      tags: ['Shillong Seat', 'Appellate Litigation', 'Regional Coordination', 'Writ Petitions']
    },
    {
      code: 'HC-IN', short: 'Delhi / Bom / All', loc: 'Pan-India High Courts', name: 'Delhi, Bombay & Allahabad High Courts',
      desc: 'Structured appellate and commercial representation across Delhi, Bombay, Allahabad, and additional state High Courts through associate counsel.',
      img: '../assets/images/apple-legal-desk.jpg', contain: false, pos: 'center center',
      tags: ['Delhi High Court', 'Bombay High Court', 'Allahabad High Court', 'Associate Network']
    },
    {
      code: 'DRT', short: 'DRT & DRAT', loc: 'All-India Banking Tribunals', name: 'DRT & DRAT',
      desc: 'Debt recovery applications, institutional banking disputes, and SARFAESI Act enforcement across regional Debt Recovery Tribunals.',
      img: '../assets/images/axis-bank-news-2.jpg', contain: true,
      tags: ['DRT Applications', 'DRAT Appeals', 'SARFAESI Act', 'Axis Bank Recognition']
    },
    {
      code: 'TRIB', short: 'NCLT / CAT / AFT', loc: 'Statutory & Defence Tribunals', name: 'NCLT, CAT & Armed Forces Tribunal',
      desc: 'Adjudication covering corporate insolvency, public service matters, and Armed Forces Tribunal proceedings backed by defence-law training engagements.',
      img: '../assets/images/army-stage-honour.jpg', contain: true,
      tags: ['NCLT Corporate', 'CAT Service Matters', 'Armed Forces Tribunal', 'BNS / BNSS / BSA']
    },
    {
      code: 'AUTH', short: 'DDA / JDA / RERA', loc: 'Urban Land & Regulators', name: 'Development Authorities & RERA',
      desc: 'End-to-end representation before DDA, JDA, HUDA, MHADA, BDA, land acquisition authorities, Revenue Boards, and RERA.',
      img: '../assets/images/chamber-plaque.jpg', contain: true,
      tags: ['DDA / JDA / HUDA', 'MHADA / BDA', 'RERA Appeals', 'Revenue Board']
    }
  ];

  /* ---------- Dated Press & Certificate Records ---------- */
  const RECORDS = {
    'army-lecture': {
      kicker: '14 July 2026 · Dainik Bhaskar (Sikar Bhaskar)',
      title: 'Address on New Criminal Laws at 322 Infantry Brigade HQ',
      img: '../assets/images/dainik-bhaskar-2026.jpg',
      body: 'As reported by Dainik Bhaskar (Sikar Bhaskar) on 14 July 2026, Supreme Court Advocate Vikas Gothwal briefed officers and personnel of HQ 322 Infantry Brigade (Tanot Brigade), Jaipur, on India’s new criminal justice codes.',
      points: [
        ['Statutes', 'Covered Bharatiya Nyaya Sanhita (BNS), BNSS, and BSA provisions'],
        ['Honour', 'Certificate of Appreciation (08 July 2026) and brigade memento'],
        ['Ceremony', 'Traditional brigade cap felicitation by senior officers']
      ]
    },
    'army-cert': {
      kicker: '08 July 2026 · HQ 322 Infantry Brigade',
      title: 'Certificate of Appreciation — Indian Army',
      img: '../assets/images/army-certificate.jpg',
      body: 'Formal Certificate of Appreciation issued under South Western Command, Indian Army, to Advocate Vikas Gothwal, Supreme Court of India, acknowledging legal support to the Armed Forces.',
      points: [
        ['Unit', 'South Western Command — 322 Infantry Brigade (Tanot Brigade)'],
        ['Date', '08 July 2026'],
        ['Memento', 'Accompanied by special Tanot Brigade khukri memento']
      ]
    },
    'crpf-session': {
      kicker: '03 November 2025 · RTC CRPF Jodhpur',
      title: 'Legal Training Session for 1,316 CRPF Recruits',
      img: '../assets/images/crpf-news-clipping.jpg',
      body: 'Press coverage documenting a structured training session conducted at the Recruit Training Centre (RTC), Central Reserve Police Force, Jodhpur, benefiting 1,316 newly inducted recruits.',
      points: [
        ['Topics', 'BNS, BNSS, BSA, and constitutional safeguards'],
        ['Awarded By', 'Commandant Shri Sunil Kumar Savita'],
        ['Felicitation', 'Ceremonial shawl and golden memento presentation']
      ]
    },
    'axis-recognition': {
      kicker: 'Banking Law · Regional Press',
      title: 'State-Level Recognition by Axis Bank Officials',
      img: '../assets/images/axis-bank-news-2.jpg',
      body: 'Regional newspapers (Sach Media and Dainik Aas-Paas) covered the honour presented to Advocates Vikas Gothwal and Akash Gothwal by Axis Bank state-level officials in Rajasthan.',
      points: [
        ['Focus', 'Service in banking, financial, and DRT/SARFAESI law'],
        ['Recipients', 'Presented jointly to both Designated Partners'],
        ['Press', 'Reported by Sach Media and Dainik Aas-Paas']
      ]
    }
  };

  /* ---------- Full 23-Item Visual Archive ---------- */
  const ARCHIVE = [
    { src: '../assets/images/chamber-interior.jpg', cat: 'chambers', label: 'Head Office', title: 'Executive Chamber Interior', cap: 'Sulochana Tower, Mansarovar, Jaipur.' },
    { src: '../assets/images/chamber-plaque.jpg', cat: 'chambers', label: 'Registration', title: 'Official Chamber Plaque', cap: 'Sulochana Gothwal Law Chambers LLP (LLPIN: ACQ-9915).', contain: true },
    { src: '../assets/images/meghalaya-high-court.jpg', cat: 'chambers', label: 'High Courts', title: 'High Court of Meghalaya, Shillong', cap: 'Adv. Vikas Gothwal representing Pan-India High Court presence.', contain: true },
    { src: '../assets/images/army-certificate.jpg', cat: 'defence', label: 'Indian Army', title: 'Indian Army Certificate of Appreciation', cap: 'HQ 322 Infantry Brigade (South Western Command), 08 July 2026.', contain: true },
    { src: '../assets/images/army-khukri-honour.jpg', cat: 'defence', label: 'Indian Army', title: 'Tanot Brigade Khukri Memento', cap: 'Presented on behalf of Col. R. S. Shekhawat & 322 Infantry Brigade.', contain: true },
    { src: '../assets/images/army-cap-honour.jpg', cat: 'defence', label: 'Indian Army', title: 'Brigade Cap Traditional Honour', cap: 'Senior officers of 322 Infantry Brigade honouring Adv. Vikas Gothwal.', pos: 'center 18%' },
    { src: '../assets/images/army-stage-honour.jpg', cat: 'defence', label: 'Indian Army', title: '322 Infantry Brigade Stage Honour', cap: 'Memento presentation following briefing on new criminal laws.', contain: true },
    { src: '../assets/images/crpf-certificate.jpg', cat: 'defence', label: 'CRPF', title: 'CRPF Jodhpur Commendation Certificate', cap: 'Issued 03 November 2025 by Commandant Shri Sunil Kumar Savita.', contain: true },
    { src: '../assets/images/bro-memento.jpg', cat: 'defence', label: 'BRO Pune', title: 'BRO / GREF Centre Pune Memento', cap: 'Presented by Lt. Col. Kapil Dev for defence-related legal proceedings.', contain: true },
    { src: '../assets/images/crpf-shawl-honour.jpg', cat: 'defence', label: 'CRPF', title: 'RTC CRPF Jodhpur Shawl Honour', cap: 'Ceremonial shawl presented by senior CRPF officer.', pos: 'center 18%' },
    { src: '../assets/images/crpf-stage-honour.jpg', cat: 'defence', label: 'CRPF', title: 'RTC CRPF Jodhpur Stage Felicitation', cap: 'Golden memento presentation with senior CRPF officers.', pos: 'center top' },
    { src: '../assets/images/signal-regiment-honour.jpg', cat: 'defence', label: 'Signals', title: 'South Western Command Signal Regiment', cap: 'Memento presented by the Sapta Shakti Signals unit.', contain: true },
    { src: '../assets/images/governor-book-meeting.jpg', cat: 'press', label: 'Dignitary', title: 'Presentation of "Police Investigation"', cap: 'Presenting self-authored legal book to then Hon’ble Governor of Rajasthan Shri Kalraj Mishra.', pos: 'center 15%' },
    { src: '../assets/images/gajendra-singh-shekhawat.jpg', cat: 'press', label: 'Courtesy', title: 'With Union Minister Shri Gajendra Singh Shekhawat', cap: 'Courtesy interaction with Hon’ble Union Minister.', pos: 'center top' },
    { src: '../assets/images/sudhanshu-trivedi.jpg', cat: 'press', label: 'Courtesy', title: 'With Rajya Sabha MP Dr. Sudhanshu Trivedi', cap: 'Discussion on legal and national policy subjects.', pos: 'center 48%' },
    { src: '../assets/images/meghalaya-deputy-speaker.jpg', cat: 'press', label: 'Courtesy', title: 'Meghalaya Deputy Speaker Meeting', cap: 'With Hon’ble Deputy Speaker Shri Limison D. Sangma.', contain: true },
    { src: '../assets/images/meghalaya-mla-meeting.jpg', cat: 'press', label: 'Courtesy', title: 'Meghalaya MLA Courtesy Visit', cap: 'With Hon’ble MLA Shri Nujorki Sungoh.', pos: 'center top' },
    { src: '../assets/images/suvidanand-meeting.jpg', cat: 'press', label: 'Courtesy', title: 'With Former MLA Shri Suvidanand Ji', cap: 'Cordial interaction with senior public representative.', pos: 'center top' },
    { src: '../assets/images/axis-bank-news-1.jpg', cat: 'press', label: 'Press', title: 'Axis Bank Honour — Sach Media', cap: 'Press report covering banking law recognition.', contain: true },
    { src: '../assets/images/axis-bank-news-2.jpg', cat: 'press', label: 'Press', title: 'Axis Bank Honour — Dainik Aas-Paas', cap: 'Coverage of banking and financial law contribution.', contain: true },
    { src: '../assets/images/crpf-news-clipping.jpg', cat: 'press', label: 'Press', title: 'CRPF Jodhpur Training Press Report', cap: 'Newspaper feature covering session for 1,316 CRPF recruits.', contain: true },
    { src: '../assets/images/dainik-bhaskar-2026.jpg', cat: 'press', label: 'Press', title: 'Dainik Bhaskar (14 July 2026)', cap: 'Sikar Bhaskar coverage of BNS/BNSS/BSA lecture.', contain: true },
    { src: '../assets/images/kailashanand-giri-news.jpg', cat: 'press', label: 'Press', title: 'Haridwar Visit — Dainik Bhaskar', cap: 'Press coverage of Adv. Akash Gothwal with Acharya Kailashanand Giri Ji.', contain: true }
  ];

  /* ---------- Utilities ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }

  function syncLock() {
    const anyOpen = document.querySelector('.modal-backdrop.open, .mobile-drawer.open, .declined-screen.open');
    document.body.classList.toggle('modal-open', Boolean(anyOpen));
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('open'); syncLock(); }
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('open'); syncLock(); }
  }

  /* ---------- 1. BCI Rule 36 Disclaimer Gate ---------- */
  const declinedScreen = document.getElementById('declined-screen');
  let accepted = false;
  try { accepted = sessionStorage.getItem(BCI_KEY) === 'true'; } catch (e) {}
  if (!accepted) openModal('disclaimer-modal');

  document.getElementById('disclaimer-agree-btn').addEventListener('click', () => {
    try { sessionStorage.setItem(BCI_KEY, 'true'); } catch (e) {}
    closeModal('disclaimer-modal');
    declinedScreen.classList.remove('open');
    syncLock();
  });

  document.getElementById('disclaimer-decline-btn').addEventListener('click', () => {
    closeModal('disclaimer-modal');
    declinedScreen.classList.add('open');
    syncLock();
  });

  document.getElementById('reopen-disclaimer-btn').addEventListener('click', () => {
    declinedScreen.classList.remove('open');
    openModal('disclaimer-modal');
  });

  document.getElementById('footer-disclaimer-btn').addEventListener('click', () => openModal('disclaimer-modal'));

  /* ---------- 2. Dropdown, Mobile Drawer & Placeholder # Links ---------- */
  const pagesBtn = document.getElementById('pages-menu-btn');
  const pagesMenu = document.getElementById('pages-menu');

  function closePagesMenu() {
    pagesMenu.classList.remove('open');
    pagesBtn.setAttribute('aria-expanded', 'false');
  }

  pagesBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = pagesMenu.classList.toggle('open');
    pagesBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!pagesMenu.contains(e.target) && e.target !== pagesBtn) closePagesMenu();
  });

  const drawer = document.getElementById('mobile-drawer');
  const drawerBack = document.getElementById('drawer-backdrop');
  const mobileToggle = document.getElementById('mobile-toggle');

  function openDrawer() {
    drawer.classList.add('open');
    drawerBack.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    mobileToggle.setAttribute('aria-expanded', 'true');
    syncLock();
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    drawerBack.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    mobileToggle.setAttribute('aria-expanded', 'false');
    syncLock();
  }

  mobileToggle.addEventListener('click', openDrawer);
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  drawerBack.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a[href^="#"]').forEach((a) => {
    if (a.getAttribute('href') !== '#') a.addEventListener('click', closeDrawer);
  });

  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const label = link.textContent.trim().replace(/\s+/g, ' ');
      if (label) showToast(`"${label}" is mapped as a planned sub-page in this demo.`);
      closePagesMenu();
      closeDrawer();
    });
  });

  /* ---------- 3. Hero Monolith 4-Tab Swap Spine ---------- */
  const spineTabs = Array.from(document.querySelectorAll('.spine-tab'));
  const foldPlates = Array.from(document.querySelectorAll('.fold-plate'));

  function activatePlate(key) {
    spineTabs.forEach((btn) => {
      const on = btn.dataset.plate === key;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    foldPlates.forEach((plate) => {
      const on = plate.id === `plate-${key}`;
      if (on) {
        plate.hidden = false;
        plate.classList.remove('active');
        void plate.offsetWidth; // trigger fresh paper-unfold animation
        plate.classList.add('active');
      } else {
        plate.hidden = true;
        plate.classList.remove('active');
      }
    });
  }

  spineTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => activatePlate(btn.dataset.plate));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = spineTabs[(idx + 1) % spineTabs.length];
        next.focus();
        activatePlate(next.dataset.plate);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = spineTabs[(idx - 1 + spineTabs.length) % spineTabs.length];
        prev.focus();
        activatePlate(prev.dataset.plate);
      }
    });
  });

  /* ---------- 4. Practice Ledger (15 Rows + Swapped Open Sheet) ---------- */
  const ledgerList = document.getElementById('ledger-list');
  const ledgerSearch = document.getElementById('ledger-search');
  const filterBtns = Array.from(document.querySelectorAll('#practice-filters .filter-btn'));
  const sheetIndex = document.getElementById('sheet-index');
  const sheetForum = document.getElementById('sheet-forum');
  const sheetTitle = document.getElementById('sheet-title');
  const sheetDesc = document.getElementById('sheet-desc');
  const sheetPoints = document.getElementById('sheet-points');

  let activeCat = 'all';
  let activeNo = '01';

  function updatePracticeSheet(p) {
    if (!p) return;
    sheetIndex.textContent = `NO. ${p.no}`;
    sheetForum.textContent = p.forum;
    sheetTitle.textContent = p.name;
    sheetDesc.textContent = p.desc;
    sheetPoints.innerHTML = '';
    p.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      sheetPoints.appendChild(li);
    });
  }

  function renderLedger() {
    const q = (ledgerSearch.value || '').trim().toLowerCase();
    const rows = PRACTICES.filter((p) => {
      const catOk = activeCat === 'all' || p.cat === activeCat;
      const qOk = !q || `${p.name} ${p.desc} ${p.forum}`.toLowerCase().includes(q);
      return catOk && qOk;
    });

    ledgerList.innerHTML = '';
    if (!rows.length) {
      const empty = document.createElement('p');
      empty.className = 'ledger-empty';
      empty.textContent = 'No docket lines match that query. Clear search or choose All.';
      ledgerList.appendChild(empty);
      return;
    }

    if (!rows.some((r) => r.no === activeNo)) activeNo = rows[0].no;

    rows.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ledger-row' + (p.no === activeNo ? ' active' : '');
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('aria-current', p.no === activeNo ? 'true' : 'false');

      const no = document.createElement('span');
      no.className = 'ledger-no';
      no.textContent = p.no;

      const name = document.createElement('span');
      name.className = 'ledger-name';
      name.textContent = p.name;

      const forum = document.createElement('span');
      forum.className = 'ledger-forum';
      forum.textContent = p.forum;

      const arrow = document.createElement('span');
      arrow.className = 'ledger-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';

      btn.append(no, name, forum, arrow);
      btn.addEventListener('click', () => {
        activeNo = p.no;
        Array.from(ledgerList.children).forEach((el) => {
          const isMe = el === btn;
          el.classList.toggle('active', isMe);
          el.setAttribute('aria-current', isMe ? 'true' : 'false');
        });
        updatePracticeSheet(p);
        // On narrow screens the sticky sheet is hidden, so open the clean modal directly.
        if (window.matchMedia('(max-width: 920px)').matches) {
          openInfo({
            kicker: `NO. ${p.no} · ${p.forum}`,
            title: p.name,
            body: p.desc,
            points: p.points.map((txt, i) => [`0${i + 1}`, txt])
          });
        }
      });
      ledgerList.appendChild(btn);
    });

    updatePracticeSheet(rows.find((r) => r.no === activeNo) || rows[0]);
  }

  ledgerSearch.addEventListener('input', renderLedger);
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderLedger();
    });
  });
  renderLedger();

  /* ---------- 5. Partner Diptych Drawers ---------- */
  document.querySelectorAll('.crease-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = document.getElementById(btn.dataset.target);
      if (!card) return;
      const expanded = card.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      btn.querySelector('span:first-child').textContent = expanded ? 'Fold record' : 'Unfold full record';
      btn.querySelector('.toggle-sym').textContent = expanded ? '−' : '+';
    });
  });

  /* ---------- 6. Pan-India Judicial Corridor ---------- */
  const corridorRail = document.getElementById('corridor-rail');
  const seatMedia = document.getElementById('seat-media');
  const seatImg = document.getElementById('seat-img');
  const seatCode = document.getElementById('seat-code');
  const seatLoc = document.getElementById('seat-loc');
  const seatTitle = document.getElementById('seat-title');
  const seatDesc = document.getElementById('seat-desc');
  const seatChips = document.getElementById('seat-chips');

  function showCourt(idx) {
    const c = COURTS[idx];
    if (!c) return;
    Array.from(corridorRail.children).forEach((el, i) => {
      const on = i === idx;
      el.classList.toggle('active', on);
      el.setAttribute('aria-selected', String(on));
    });
    seatMedia.classList.toggle('contain-mode', Boolean(c.contain));
    seatImg.src = c.img;
    seatImg.alt = c.name;
    seatImg.style.objectPosition = c.pos || 'center center';
    seatCode.textContent = c.code;
    seatLoc.textContent = c.loc;
    seatTitle.textContent = c.name;
    seatDesc.textContent = c.desc;
    seatChips.innerHTML = '';
    c.tags.forEach((t) => {
      const li = document.createElement('li');
      li.textContent = t;
      seatChips.appendChild(li);
    });
  }

  COURTS.forEach((c, idx) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'corridor-node' + (idx === 0 ? ' active' : '');
    node.setAttribute('role', 'tab');
    node.setAttribute('aria-selected', String(idx === 0));

    const code = document.createElement('span');
    code.className = 'node-code';
    code.textContent = c.code;

    const name = document.createElement('span');
    name.className = 'node-name';
    name.textContent = c.short;

    node.append(code, name);
    node.addEventListener('click', () => showCourt(idx));
    corridorRail.appendChild(node);
  });
  showCourt(0);

  /* ---------- 7. Record Info Modal ---------- */
  const infoKicker = document.getElementById('info-kicker');
  const infoTitle = document.getElementById('info-title');
  const infoBody = document.getElementById('info-body');
  const infoList = document.getElementById('info-list');
  const infoImgWrap = document.getElementById('info-img-wrap');
  const infoImg = document.getElementById('info-img');

  function openInfo(data) {
    infoKicker.textContent = data.kicker || '';
    infoTitle.textContent = data.title || '';
    infoBody.textContent = data.body || '';
    infoList.innerHTML = '';
    (data.points || []).forEach(([k, v]) => {
      const li = document.createElement('li');
      const sp = document.createElement('span');
      sp.textContent = k;
      li.appendChild(sp);
      li.appendChild(document.createTextNode(v));
      infoList.appendChild(li);
    });
    if (data.img) {
      infoImg.src = data.img;
      infoImg.alt = data.title || '';
      infoImgWrap.hidden = false;
    } else {
      infoImgWrap.hidden = true;
      infoImg.src = '';
    }
    openModal('info-modal');
  }

  document.querySelectorAll('[data-record]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = RECORDS[btn.dataset.record];
      if (r) openInfo(r);
    });
  });

  /* ---------- 8. Lightbox & 23-Item Archive ---------- */
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbCap = document.getElementById('lb-cap');
  let activeGalleryItems = ARCHIVE;
  let activeLbIndex = -1;

  function openLightbox(src, title, cap, idx) {
    lbImg.src = src;
    lbImg.alt = title || '';
    lbTitle.textContent = title || '';
    lbCap.textContent = cap || '';
    activeLbIndex = typeof idx === 'number' ? idx : -1;
    openModal('lightbox-modal');
  }

  document.querySelectorAll('[data-lb-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(btn.dataset.lbSrc, btn.dataset.lbTitle, btn.dataset.lbCap, -1);
    });
  });

  const archiveGrid = document.getElementById('archive-grid');
  const archiveBtns = Array.from(document.querySelectorAll('#archive-filters .filter-btn'));

  function renderArchive(filter) {
    activeGalleryItems = filter === 'all' ? ARCHIVE : ARCHIVE.filter((x) => x.cat === filter);
    archiveGrid.innerHTML = '';
    activeGalleryItems.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'archive-tile';

      const thumb = document.createElement('div');
      thumb.className = 'archive-thumb' + (item.contain ? ' contain-thumb' : '');
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      if (item.pos) img.style.objectPosition = item.pos;
      thumb.appendChild(img);

      const meta = document.createElement('div');
      meta.className = 'archive-meta';
      const tag = document.createElement('span');
      tag.textContent = item.label;
      const title = document.createElement('strong');
      title.textContent = item.title;
      meta.append(tag, title);

      btn.append(thumb, meta);
      btn.addEventListener('click', () => openLightbox(item.src, item.title, item.cap, idx));
      archiveGrid.appendChild(btn);
    });
  }

  document.getElementById('open-archive-btn').addEventListener('click', () => {
    renderArchive('all');
    openModal('archive-modal');
  });

  archiveBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      archiveBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderArchive(btn.dataset.filter);
    });
  });

  /* ---------- 9. Procedural FAQ Accordion ---------- */
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.faq-row');
      const isOpen = row.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.querySelector('.faq-sym').textContent = isOpen ? '−' : '+';
    });
  });

  /* ---------- 10. Modal Close, Backdrop & Keyboard ---------- */
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop && backdrop.id !== 'disclaimer-modal') {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePagesMenu();
      closeDrawer();
      if (document.getElementById('lightbox-modal').classList.contains('open')) {
        closeModal('lightbox-modal');
      } else if (document.getElementById('info-modal').classList.contains('open')) {
        closeModal('info-modal');
      } else if (document.getElementById('archive-modal').classList.contains('open')) {
        closeModal('archive-modal');
      }
    } else if (
      document.getElementById('lightbox-modal').classList.contains('open') &&
      activeLbIndex >= 0
    ) {
      if (e.key === 'ArrowRight') {
        activeLbIndex = (activeLbIndex + 1) % activeGalleryItems.length;
        const item = activeGalleryItems[activeLbIndex];
        openLightbox(item.src, item.title, item.cap, activeLbIndex);
      } else if (e.key === 'ArrowLeft') {
        activeLbIndex = (activeLbIndex - 1 + activeGalleryItems.length) % activeGalleryItems.length;
        const item = activeGalleryItems[activeLbIndex];
        openLightbox(item.src, item.title, item.cap, activeLbIndex);
      }
    }
  });

  /* ---------- 11. Bulletin Form (Client-side Validation Only) ---------- */
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (newsletterEmail.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      newsletterFeedback.textContent = 'Enter a valid email address.';
      return;
    }
    newsletterFeedback.textContent = 'Demo preview: address noted locally (not transmitted).';
    newsletterEmail.value = '';
  });
})();
