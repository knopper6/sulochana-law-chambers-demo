/* ==========================================================================
   Sulochana Gothwal Law Chambers LLP — Apple-Refined Variation 2 JS
   Scroll-aware frosted header, segmented bento filter, interactive courts
   switcher, executive profile sheets, archive & lightbox, BCI Rule 36 gate
   ========================================================================== */

(function () {
  'use strict';

  const BCI_KEY = 'sglc_editorial_bci_accepted_v2';

  /* ---------- 15 Practice Areas (strictly from client PDFs) ---------- */
  const PRACTICES = [
    {
      cat: 'appellate', hero: true, wide: true, deskBg: '../assets/images/apple-legal-desk.jpg',
      forum: 'Supreme Court · SCI', name: 'Supreme Court & SLPs',
      desc: 'Special Leave Petitions, civil & criminal appeals, and transfer petitions before the Hon’ble Supreme Court of India, New Delhi.',
      points: [
        'Special Leave Petitions (SLPs) from High Courts across India',
        'Civil and criminal appellate representation in New Delhi',
        'Transfer petitions & matters of national legal importance',
        'Coordinated drafting led by SCBA member Adv. Vikas Gothwal & Adv. Akash Gothwal'
      ]
    },
    {
      cat: 'banking', hero: true,
      forum: 'DRT · DRAT', name: 'Banking Law, DRT & DRAT',
      desc: 'Debt recovery applications, institutional banking disputes, and appellate representation nationwide.',
      points: [
        'Original applications and appeals before DRT and DRAT',
        'Banking and financial dispute advisory for institutions',
        'Secured asset enforcement and regulatory proceedings',
        'Recognized by Axis Bank state leadership in Rajasthan'
      ]
    },
    {
      cat: 'appellate', forum: 'SCI · HC', name: 'Constitutional & Writ Petitions',
      desc: 'Article 32, 226 & 227 writs addressing statutory action, public interest, and fundamental rights.',
      points: [
        'Article 32 Writ Petitions before the Supreme Court of India',
        'Article 226 & 227 Writ Petitions before state High Courts',
        'Public interest litigation & administrative law challenges',
        'Fundamental rights and constitutional interpretation'
      ]
    },
    {
      cat: 'banking', forum: 'DRT · HC', name: 'SARFAESI Act & Recovery',
      desc: 'Section 13(2), 13(4) and Section 17 proceedings, auction challenges, and secured credit remedies.',
      points: [
        'SARFAESI notice responses and Section 17 filings',
        'Secured asset possession and auction proceedings',
        'Writ challenges involving financial recovery actions',
        'Coordination with bank officers and regional counsel'
      ]
    },
    {
      cat: 'criminal', forum: 'BNS · BNSS · BSA', name: 'Criminal Defense & Bail',
      desc: 'Trial-to-appellate representation in serious criminal litigation, regular & anticipatory bail matters.',
      points: [
        'Regular and anticipatory bail petitions across courts',
        'Criminal appeals, revisions, and serious trial defence',
        'Representation under BNS, BNSS, and BSA statutes',
        'Grounded in Adv. Vikas Gothwal’s book "Police Investigation"'
      ]
    },
    {
      cat: 'criminal', forum: 'HC · SCI', name: 'Quashing & Preventive Laws',
      desc: 'FIR quashing petitions, preventive detention safeguards, and coordinated appellate defence strategy.',
      points: [
        'FIR and criminal proceedings quashing petitions',
        'Preventive law and statutory liberty safeguards',
        'Procedural scrutiny and trial-to-appellate strategy',
        'Pan-India High Court support via associate counsel'
      ]
    },
    {
      cat: 'criminal', forum: 'HC · Civil', name: 'Civil & Property Litigation',
      desc: 'Land title suits, partition, injunctions, specific performance, and civil appeals across states.',
      points: [
        'Title, partition, possession, and injunction disputes',
        'Civil appeals and revision petitions before High Courts',
        'Specific performance and documentary verification',
        'Long-horizon litigation planning'
      ]
    },
    {
      cat: 'banking', forum: 'NCLT · HC', name: 'Corporate, Commercial & NCLT',
      desc: 'Corporate governance disputes, commercial litigation, and proceedings before the NCLT.',
      points: [
        'National Company Law Tribunal (NCLT) advocacy',
        'Shareholder, director, and corporate dispute resolution',
        'High-value commercial litigation management',
        'Informed by finance and infrastructure board leadership'
      ]
    },
    {
      cat: 'banking', forum: 'Arbitration', name: 'Arbitration & Dispute Resolution',
      desc: 'Domestic arbitral proceedings, Section 9/11/34/37 petitions, and commercial award disputes.',
      points: [
        'Representation before arbitral tribunals',
        'Interim relief and award enforcement/challenge petitions',
        'Commercial, infrastructure, and contract disputes',
        'Structured settlement advisory'
      ]
    },
    {
      cat: 'appellate', forum: 'CAT · HC', name: 'Service Matters & CAT',
      desc: 'Seniority, promotion, disciplinary, and pension disputes before CAT, High Courts & SCI.',
      points: [
        'Central Administrative Tribunal (CAT) applications',
        'High Court writs in employment and service disputes',
        'Service rules advisory for personnel and bodies',
        'Drafting and appellate briefing across states'
      ]
    },
    {
      cat: 'authorities', forum: 'DDA · JDA · HUDA', name: 'Development Authorities',
      desc: 'Pan-India representation before DDA, JDA, HUDA, MHADA, BDA & town planning regulators.',
      points: [
        'Proceedings before DDA, JDA, HUDA, MHADA, and BDA',
        'Land acquisition and town planning litigation',
        'Allotment, lease, regularization, and notice responses',
        'Writ challenges involving urban authority decisions'
      ]
    },
    {
      cat: 'authorities', forum: 'RERA · Revenue', name: 'Real Estate, RERA & Revenue',
      desc: 'RERA complaints and appeals, Revenue Board proceedings, and infrastructure project disputes.',
      points: [
        'RERA regulatory filings, defences, and appeals',
        'Revenue Board and land record proceedings',
        'Builder-buyer and development compliance matters',
        'Title examination and regulatory advocacy'
      ]
    },
    {
      cat: 'authorities', hero: true, wide: true, forum: 'AFT · Defence', name: 'Defence Law & AFT',
      desc: 'Armed Forces Tribunal matters, defence legal support, and BNS/BNSS/BSA training lectures for Indian Army, CRPF & BRO personnel.',
      points: [
        'Armed Forces Tribunal (AFT) and service proceedings',
        'Training lectures for Indian Army & CRPF RTC Jodhpur',
        'Honoured by 322 Inf Bde, BRO Pune & Signal Regiment',
        'Representation in defence-related legal matters'
      ]
    },
    {
      cat: 'authorities', forum: 'Pan-India', name: 'NRI Property Management',
      desc: 'Title protection, documentation oversight, and court representation for NRI holdings in India.',
      points: [
        'Indian property protection and compliance oversight',
        'Partition, tenancy, and title clearance litigation',
        'Power of attorney and record verification',
        'Coordinated cross-state representation'
      ]
    },
    {
      cat: 'banking', wide: true, forum: 'Advisory', name: 'Contract Law & Legal Advisory',
      desc: 'Commercial agreement drafting, institutional opinions, pre-litigation dispute mitigation, and ongoing counsel for banking and corporate teams.',
      points: [
        'Commercial contract drafting and statutory review',
        'Institutional legal opinions and risk assessment',
        'Legal notices and pre-litigation resolution',
        'Ongoing support for banking and corporate teams'
      ]
    }
  ];

  /* ---------- Interactive Jurisdictions Switcher Data ---------- */
  const COURTS = [
    {
      code: 'SCI', seat: 'New Delhi · Apex Forum', name: 'Supreme Court of India',
      kicker: 'Apex Constitutional & Appellate Court',
      desc: 'Active representation led by Supreme Court Bar Association (SCBA) member Advocate Vikas Gothwal and Designated Partner Advocate Akash Gothwal in high-stakes national appeals.',
      img: '../assets/images/apple-hero-court.jpg',
      chips: ['Special Leave Petitions (SLPs)', 'Article 32 Writs', 'Transfer Petitions', 'Civil & Criminal Appeals']
    },
    {
      code: 'RHC', seat: 'Jaipur & Jodhpur Benches', name: 'Rajasthan High Court',
      kicker: 'Principal State High Court',
      desc: 'Primary seat anchored by our Jaipur head office at Sulochana Tower, handling writs, criminal defence, banking, corporate, civil, and service matters across both benches.',
      img: '../assets/images/chamber-interior.jpg',
      chips: ['Jaipur Bench', 'Jodhpur Principal Seat', 'Constitutional Writs', 'Bail & Quashing']
    },
    {
      code: 'MHC', seat: 'Shillong · North-East India', name: 'High Court of Meghalaya',
      kicker: 'North-Eastern Appellate Presence',
      desc: 'Direct regional presence illustrating the chamber’s Pan-India reach from western and northern states into North-East India.',
      img: '../assets/images/meghalaya-high-court.jpg',
      chips: ['Shillong Seat', 'Appellate Litigation', 'Regional Coordination', 'Writ Petitions']
    },
    {
      code: 'HC-IN', seat: 'Delhi, Bombay & Allahabad', name: 'Pan-India High Courts',
      kicker: 'Coordinated Nationwide Counsel',
      desc: 'Structured appellate and commercial representation spanning Delhi, Bombay, Allahabad, and additional state High Courts through our associate counsel network.',
      img: '../assets/images/apple-legal-desk.jpg',
      chips: ['Delhi High Court', 'Bombay High Court', 'Allahabad High Court', 'Associate Counsel Network']
    },
    {
      code: 'DRT', seat: 'All-India Banking Tribunals', name: 'DRT & DRAT',
      kicker: 'Banking & Financial Recovery',
      desc: 'Focused proceedings under banking laws, debt recovery applications, and SARFAESI Act enforcement representing institutional and individual interests.',
      img: '../assets/images/axis-bank-news-2.jpg', contain: true,
      chips: ['DRT Applications', 'DRAT Appeals', 'SARFAESI Act', 'Axis Bank Recognition']
    },
    {
      code: 'TRIB', seat: 'NCLT, CAT & AFT', name: 'Statutory & Defence Tribunals',
      kicker: 'Specialized Adjudication',
      desc: 'Representation across corporate insolvency, public service matters, and Armed Forces Tribunal proceedings backed by deep institutional familiarity.',
      img: '../assets/images/army-stage-honour.jpg',
      chips: ['NCLT Corporate', 'CAT Service Matters', 'Armed Forces Tribunal', 'BNS/BNSS/BSA Briefings']
    },
    {
      code: 'AUTH', seat: 'DDA, JDA, HUDA, MHADA, BDA', name: 'Development Authorities & RERA',
      kicker: 'Urban Land & Regulatory Boards',
      desc: 'End-to-end representation before urban development bodies, land acquisition authorities, town planning boards, Revenue Boards, and RERA.',
      img: '../assets/images/chamber-plaque.jpg', contain: true,
      chips: ['DDA / JDA / HUDA', 'MHADA / BDA', 'RERA Appeals', 'Revenue Board']
    }
  ];

  /* ---------- Press & Certificates ---------- */
  const RECORDS = {
    'army-lecture': {
      kicker: '14 July 2026 · Dainik Bhaskar (Sikar Bhaskar)',
      title: 'Address on New Criminal Laws at 322 Infantry Brigade HQ',
      img: '../assets/images/dainik-bhaskar-2026.jpg',
      body: 'As reported by Dainik Bhaskar (Sikar Bhaskar) on 14 July 2026, Supreme Court Advocate Vikas Gothwal briefed officers and personnel of HQ 322 Infantry Brigade (Tanot Brigade), Jaipur, on India’s new criminal justice codes.',
      points: [
        'Covered Bharatiya Nyaya Sanhita (BNS), BNSS, and BSA provisions',
        'Honoured with Certificate of Appreciation (08 July 2026) and brigade memento',
        'Included traditional brigade cap felicitation by senior officers'
      ]
    },
    'army-cert': {
      kicker: '08 July 2026 · HQ 322 Infantry Brigade',
      title: 'Certificate of Appreciation — Indian Army',
      img: '../assets/images/army-certificate.jpg',
      body: 'Formal Certificate of Appreciation issued under South Western Command, Indian Army, to Advocate Vikas Gothwal, Supreme Court of India, acknowledging dedicated legal support to the Armed Forces.',
      points: [
        'South Western Command — 322 Infantry Brigade (Tanot Brigade)',
        'Dated 08 July 2026',
        'Accompanied by special Tanot Brigade khukri memento'
      ]
    },
    'crpf-session': {
      kicker: '03 November 2025 · RTC CRPF Jodhpur',
      title: 'Legal Training Session for 1,316 CRPF Recruits',
      img: '../assets/images/crpf-news-clipping.jpg',
      body: 'Press coverage documenting a structured training session conducted at the Recruit Training Centre (RTC), Central Reserve Police Force, Jodhpur, benefiting 1,316 newly inducted recruits.',
      points: [
        'Briefing on BNS, BNSS, BSA, and constitutional safeguards',
        'Commendation Certificate presented by Commandant Shri Sunil Kumar Savita',
        'Ceremonial shawl and golden memento presentation'
      ]
    },
    'axis-recognition': {
      kicker: 'Banking Law · Regional Press',
      title: 'State-Level Recognition by Axis Bank Officials',
      img: '../assets/images/axis-bank-news-2.jpg',
      body: 'Regional newspapers (Sach Media and Dainik Aas-Paas) covered the honour presented to Advocates Vikas Gothwal and Akash Gothwal by Axis Bank state-level officials in Rajasthan.',
      points: [
        'Acknowledged service in banking, financial, and DRT/SARFAESI law',
        'Presented jointly to both Designated Partners',
        'Reflects institutional focus on financial and regulatory litigation'
      ]
    }
  };

  /* ---------- Full 23-Item Archive ---------- */
  const ARCHIVE = [
    { src: '../assets/images/chamber-interior.jpg', cat: 'chambers', label: 'Head Office', title: 'Executive Chamber Interior', cap: 'Sulochana Tower, Mansarovar, Jaipur.' },
    { src: '../assets/images/chamber-plaque.jpg', cat: 'chambers', label: 'Registration', title: 'Official Chamber Plaque', cap: 'Sulochana Gothwal Law Chambers LLP (LLPIN: ACQ-9915).', contain: true },
    { src: '../assets/images/meghalaya-high-court.jpg', cat: 'chambers', label: 'High Courts', title: 'High Court of Meghalaya, Shillong', cap: 'Adv. Vikas Gothwal representing Pan-India High Court presence.' },
    { src: '../assets/images/army-certificate.jpg', cat: 'defence', label: 'Indian Army', title: 'Indian Army Certificate of Appreciation', cap: 'HQ 322 Infantry Brigade (South Western Command), 08 July 2026.', contain: true },
    { src: '../assets/images/army-khukri-honour.jpg', cat: 'defence', label: 'Indian Army', title: 'Tanot Brigade Khukri Memento', cap: 'Presented on behalf of Col. R. S. Shekhawat & 322 Infantry Brigade.', contain: true },
    { src: '../assets/images/army-cap-honour.jpg', cat: 'defence', label: 'Indian Army', title: 'Brigade Cap Traditional Honour', cap: 'Senior officers of 322 Infantry Brigade honouring Adv. Vikas Gothwal.' },
    { src: '../assets/images/army-stage-honour.jpg', cat: 'defence', label: 'Indian Army', title: '322 Infantry Brigade Stage Honour', cap: 'Memento presentation following briefing on new criminal laws.' },
    { src: '../assets/images/crpf-certificate.jpg', cat: 'defence', label: 'CRPF', title: 'CRPF Jodhpur Commendation Certificate', cap: 'Issued 03 November 2025 by Commandant Shri Sunil Kumar Savita.', contain: true },
    { src: '../assets/images/bro-memento.jpg', cat: 'defence', label: 'BRO Pune', title: 'BRO / GREF Centre Pune Memento', cap: 'Presented by Lt. Col. Kapil Dev for defence-related legal proceedings.', contain: true },
    { src: '../assets/images/crpf-shawl-honour.jpg', cat: 'defence', label: 'CRPF', title: 'RTC CRPF Jodhpur Shawl Honour', cap: 'Ceremonial shawl presented by senior CRPF officer.' },
    { src: '../assets/images/crpf-stage-honour.jpg', cat: 'defence', label: 'CRPF', title: 'RTC CRPF Jodhpur Stage Felicitation', cap: 'Golden memento presentation with senior CRPF officers.' },
    { src: '../assets/images/signal-regiment-honour.jpg', cat: 'defence', label: 'Signals', title: 'South Western Command Signal Regiment', cap: 'Memento presented by the Sapta Shakti Signals unit.' },
    { src: '../assets/images/governor-book-meeting.jpg', cat: 'press', label: 'Dignitary', title: 'Presentation of "Police Investigation"', cap: 'Presenting self-authored legal book to then Hon’ble Governor of Rajasthan Shri Kalraj Mishra.' },
    { src: '../assets/images/gajendra-singh-shekhawat.jpg', cat: 'press', label: 'Courtesy', title: 'With Union Minister Shri Gajendra Singh Shekhawat', cap: 'Courtesy interaction with Hon’ble Union Minister.' },
    { src: '../assets/images/sudhanshu-trivedi.jpg', cat: 'press', label: 'Courtesy', title: 'With Rajya Sabha MP Dr. Sudhanshu Trivedi', cap: 'Discussion on legal and national policy subjects.' },
    { src: '../assets/images/meghalaya-deputy-speaker.jpg', cat: 'press', label: 'Courtesy', title: 'Meghalaya Deputy Speaker Meeting', cap: 'With Hon’ble Deputy Speaker Shri Limison D. Sangma.' },
    { src: '../assets/images/meghalaya-mla-meeting.jpg', cat: 'press', label: 'Courtesy', title: 'Meghalaya MLA Courtesy Visit', cap: 'With Hon’ble MLA Shri Nujorki Sungoh.' },
    { src: '../assets/images/suvidanand-meeting.jpg', cat: 'press', label: 'Courtesy', title: 'With Former MLA Shri Suvidanand Ji', cap: 'Cordial interaction with senior public representative.' },
    { src: '../assets/images/axis-bank-news-1.jpg', cat: 'press', label: 'Press', title: 'Axis Bank Honour — Sach Media', cap: 'Press report covering banking law recognition.', contain: true },
    { src: '../assets/images/axis-bank-news-2.jpg', cat: 'press', label: 'Press', title: 'Axis Bank Honour — Dainik Aas-Paas', cap: 'Coverage of banking & financial law contribution.', contain: true },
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
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  function syncLock() {
    const anyOpen = document.querySelector('.modal-backdrop.open, .drawer.open, .declined-screen.open');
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

  /* ---------- 2. Header Adaptive Contrast Over Dark Hero ---------- */
  const header = document.getElementById('site-header');
  const hero = document.getElementById('hero');
  function syncHeaderTheme() {
    const threshold = (hero ? hero.offsetHeight : 600) - 56;
    header.classList.toggle('over-hero', window.scrollY < threshold);
  }
  window.addEventListener('scroll', syncHeaderTheme, { passive: true });
  window.addEventListener('resize', syncHeaderTheme);
  syncHeaderTheme();

  /* ---------- 3. Placeholder # Links & Mobile Drawer ---------- */
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const txt = link.textContent.trim().replace(/\s+/g, ' ');
      if (txt && txt !== 'Pages') showToast(`"${txt}" is mapped as a planned page in this demo.`);
      closeDrawer();
    });
  });

  const drawer = document.getElementById('drawer');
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

  /* ---------- 4. Practice Bento Grid (Segmented + Search) ---------- */
  const bentoGrid = document.getElementById('bento-grid');
  const practiceSearch = document.getElementById('practice-search');
  const practiceTabs = document.querySelectorAll('#practice-tabs .seg-btn');
  let activeCat = 'all';

  function renderBento() {
    const q = (practiceSearch.value || '').trim().toLowerCase();
    const rows = PRACTICES.filter((p) => {
      const catOk = activeCat === 'all' || p.cat === activeCat;
      const qOk = !q || `${p.name} ${p.desc} ${p.forum}`.toLowerCase().includes(q);
      return catOk && qOk;
    });

    bentoGrid.innerHTML = '';
    if (!rows.length) {
      const empty = document.createElement('p');
      empty.className = 'bento-empty';
      empty.textContent = 'No practice areas match that query. Clear search or choose All.';
      bentoGrid.appendChild(empty);
      return;
    }

    rows.forEach((p) => {
      const showAll = activeCat === 'all' && !q;
      const isHero = p.hero && showAll;
      const isWide = p.wide && showAll;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'practice-card' + (isHero ? ' practice-card--hero' : '') + (isWide ? ' practice-card--wide' : '');

      if (isHero && p.deskBg) {
        const bg = document.createElement('img');
        bg.src = p.deskBg;
        bg.alt = '';
        bg.className = 'practice-card--desk-bg';
        card.appendChild(bg);
      }

      const inner = document.createElement('div');
      inner.className = 'practice-card-inner';

      const top = document.createElement('div');
      const forum = document.createElement('span');
      forum.className = 'practice-forum';
      forum.textContent = p.forum;

      const title = document.createElement('h3');
      title.className = 'practice-title';
      title.textContent = p.name;

      const desc = document.createElement('p');
      desc.className = 'practice-desc';
      desc.textContent = p.desc;

      top.append(forum, title, desc);

      const foot = document.createElement('div');
      foot.className = 'practice-foot';
      const label = document.createElement('span');
      label.className = 'practice-foot-label';
      label.textContent = 'Scope overview';
      const plus = document.createElement('span');
      plus.className = 'plus-circle';
      plus.setAttribute('aria-hidden', 'true');
      plus.textContent = '+';
      foot.append(label, plus);

      inner.append(top, foot);
      card.appendChild(inner);
      card.addEventListener('click', () => openInfo({
        kicker: p.forum,
        title: p.name,
        body: p.desc,
        points: p.points
      }));
      bentoGrid.appendChild(card);
    });
  }

  practiceSearch.addEventListener('input', renderBento);
  practiceTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      practiceTabs.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderBento();
    });
  });
  renderBento();

  /* ---------- 5. Executive Partner Toggles ---------- */
  document.querySelectorAll('.exec-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = document.getElementById(btn.dataset.target);
      if (!card) return;
      const expanded = card.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      btn.textContent = expanded ? 'Hide details −' : 'View full profile +';
    });
  });

  /* ---------- 6. Interactive Courts Switcher ---------- */
  const courtTabsEl = document.getElementById('court-tabs');
  const stageMedia = document.getElementById('stage-media');
  const stageImg = document.getElementById('stage-img');
  const stageKicker = document.getElementById('stage-kicker');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');
  const stageChips = document.getElementById('stage-chips');

  function showCourt(idx) {
    const c = COURTS[idx];
    if (!c) return;
    Array.from(courtTabsEl.children).forEach((el, i) => {
      const on = i === idx;
      el.classList.toggle('active', on);
      el.setAttribute('aria-selected', String(on));
    });
    stageMedia.classList.toggle('contain-mode', Boolean(c.contain));
    stageImg.src = c.img;
    stageImg.alt = c.name;
    stageKicker.textContent = c.kicker;
    stageTitle.textContent = c.name;
    stageDesc.textContent = c.desc;
    stageChips.innerHTML = '';
    c.chips.forEach((label) => {
      const chip = document.createElement('span');
      chip.className = 'court-chip';
      chip.textContent = label;
      stageChips.appendChild(chip);
    });
  }

  COURTS.forEach((c, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'court-tab' + (idx === 0 ? ' active' : '');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));

    const left = document.createElement('div');
    const name = document.createElement('span');
    name.className = 'court-tab-name';
    name.textContent = c.name;
    const seat = document.createElement('span');
    seat.className = 'court-tab-seat';
    seat.textContent = c.seat;
    left.append(name, seat);

    const code = document.createElement('span');
    code.className = 'court-tab-code tabular';
    code.textContent = c.code;

    btn.append(left, code);
    btn.addEventListener('click', () => showCourt(idx));
    courtTabsEl.appendChild(btn);
  });
  showCourt(0);

  /* ---------- 7. Info Modal (Practice & Press Records) ---------- */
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
    (data.points || []).forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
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

  /* ---------- 8. Lightbox & Archive Modal ---------- */
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbCap = document.getElementById('lb-cap');

  function openLightbox(src, title, cap) {
    lbImg.src = src;
    lbImg.alt = title || '';
    lbTitle.textContent = title || '';
    lbCap.textContent = cap || '';
    openModal('lightbox-modal');
  }

  document.querySelectorAll('[data-lb-src]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.dataset.lbSrc, el.dataset.lbTitle, el.dataset.lbCap));
  });

  const archiveGrid = document.getElementById('archive-grid');
  const archiveTabs = document.querySelectorAll('#archive-tabs .seg-btn');

  function renderArchive(filter) {
    archiveGrid.innerHTML = '';
    const rows = filter === 'all' ? ARCHIVE : ARCHIVE.filter((a) => a.cat === filter);
    rows.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'archive-card';

      const media = document.createElement('div');
      media.className = 'archive-media' + (item.contain ? ' contain-mode' : '');
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      media.appendChild(img);

      const meta = document.createElement('div');
      meta.className = 'archive-meta';
      const cat = document.createElement('p');
      cat.className = 'archive-cat';
      cat.textContent = item.label;
      const title = document.createElement('p');
      title.className = 'archive-title';
      title.textContent = item.title;
      meta.append(cat, title);

      btn.append(media, meta);
      btn.addEventListener('click', () => openLightbox(item.src, item.title, item.cap));
      archiveGrid.appendChild(btn);
    });
  }

  document.getElementById('open-archive-btn').addEventListener('click', () => {
    renderArchive('all');
    archiveTabs.forEach((b) => b.classList.toggle('active', b.dataset.archive === 'all'));
    openModal('archive-modal');
  });

  archiveTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      archiveTabs.forEach((b) => b.classList.remove('active'));
      tab.classList.add('active');
      renderArchive(tab.dataset.archive);
    });
  });

  /* ---------- 9. FAQ Accordion ---------- */
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- 10. Bulletin Form ---------- */
  const bForm = document.getElementById('bulletin-form');
  const bInput = document.getElementById('bulletin-email');
  const bMsg = document.getElementById('bulletin-msg');
  bForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (bInput.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      bMsg.textContent = 'Please enter a valid email address.';
      return;
    }
    bMsg.textContent = 'Recorded for demo preview.';
    bInput.value = '';
  });

  /* ---------- 11. Modal Close Handlers ---------- */
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });
  ['info-modal', 'archive-modal', 'lightbox-modal'].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener('click', (e) => { if (e.target === el) closeModal(id); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (document.getElementById('lightbox-modal').classList.contains('open')) closeModal('lightbox-modal');
    else if (document.getElementById('info-modal').classList.contains('open')) closeModal('info-modal');
    else if (document.getElementById('archive-modal').classList.contains('open')) closeModal('archive-modal');
    else if (drawer.classList.contains('open')) closeDrawer();
  });
})();
