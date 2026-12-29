/* ==========================================================================
   Sulochana Gothwal Law Chambers LLP — Hallmark "Ink" Variation Interactions
   Live catalogue filtering, state tags, modals, archive, accordion, BCI gate
   ========================================================================== */

(function () {
  'use strict';

  const BCI_KEY = 'sglc_ink_bci_accepted_v1';

  /* ---------- Practice Index Catalogue (strictly from client PDFs) ---------- */
  const PRACTICES = [
    {
      id: 'slp', cat: 'appellate', name: 'Supreme Court & SLPs', forum: 'SCI', state: 'Active', active: true,
      scope: 'Special Leave Petitions, civil & criminal appeals, and transfer petitions before the Supreme Court of India.',
      points: [
        'Special Leave Petitions (SLPs) from High Courts across India',
        'Civil and criminal appellate representation in New Delhi',
        'Transfer petitions and matters of national legal importance',
        'Briefing led by SCBA member Adv. Vikas Gothwal and Adv. Akash Gothwal'
      ]
    },
    {
      id: 'constitutional', cat: 'appellate', name: 'Constitutional & Writ Petitions', forum: 'SCI / HC', state: 'Active', active: true,
      scope: 'Article 32, 226 & 227 writs addressing statutory action, public interest, and fundamental rights.',
      points: [
        'Article 32 Writ Petitions before the Supreme Court of India',
        'Article 226 & 227 Writ Petitions before High Courts',
        'Public interest litigation and administrative law challenges',
        'Fundamental rights and constitutional interpretation'
      ]
    },
    {
      id: 'banking-drt', cat: 'banking', name: 'Banking Law, DRT & DRAT', forum: 'DRT / DRAT', state: 'Active', active: true,
      scope: 'Representation in debt recovery applications, banking disputes, and appellate proceedings nationwide.',
      points: [
        'Original applications and appeals before DRT and DRAT',
        'Advisory and litigation for banks and financial institutions',
        'Secured asset enforcement and regulatory proceedings',
        'Recognized by Axis Bank state-level leadership in Rajasthan'
      ]
    },
    {
      id: 'sarfaesi', cat: 'banking', name: 'SARFAESI Act & Recovery', forum: 'DRT / HC', state: 'Active', active: true,
      scope: 'Section 13(2), 13(4) and Section 17 proceedings, auction challenges, and borrower/creditor remedies.',
      points: [
        'SARFAESI notice responses and Section 17 applications',
        'Secured asset possession and auction proceedings',
        'Writ challenges involving secured credit enforcement',
        'Coordination with institutional officers and local counsel'
      ]
    },
    {
      id: 'criminal', cat: 'criminal', name: 'Criminal Defense & Bail', forum: 'SCI / HC / TR', state: 'Active', active: true,
      scope: 'Serious criminal trials, regular & anticipatory bail, appeals, and matters under BNS, BNSS & BSA.',
      points: [
        'Regular and anticipatory bail petitions across forums',
        'Criminal appeals, revisions, and high-stakes trials',
        'Representation informed by BNS, BNSS, and BSA statutes',
        'Grounded in Adv. Vikas Gothwal’s book "Police Investigation"'
      ]
    },
    {
      id: 'quashing', cat: 'criminal', name: 'Quashing & Preventive Laws', forum: 'HC / SCI', state: 'Active', active: true,
      scope: 'FIR quashing petitions, preventive detention safeguards, and trial-to-appellate defence strategy.',
      points: [
        'FIR and criminal proceeding quashing petitions',
        'Preventive law and statutory liberty safeguards',
        'Procedural review and coordinated appellate strategy',
        'Cross-state High Court representation through associate network'
      ]
    },
    {
      id: 'civil-property', cat: 'criminal', name: 'Civil & Property Litigation', forum: 'HC / CIVIL', state: 'Active', active: true,
      scope: 'Land title suits, partition, injunctions, recovery, and appellate civil disputes across states.',
      points: [
        'Title, partition, possession, and injunction suits',
        'Civil appeals and revision petitions before High Courts',
        'Specific performance and documentary scrutiny',
        'Coordinated trial and appellate litigation strategy'
      ]
    },
    {
      id: 'corporate-nclt', cat: 'banking', name: 'Corporate, Commercial & NCLT', forum: 'NCLT / HC', state: 'Active', active: true,
      scope: 'Corporate governance disputes, commercial litigation, and insolvency matters before the NCLT.',
      points: [
        'National Company Law Tribunal (NCLT) proceedings',
        'Shareholder, director, and corporate dispute resolution',
        'High-value commercial litigation coordination',
        'Informed by practical finance and infrastructure leadership'
      ]
    },
    {
      id: 'arbitration', cat: 'banking', name: 'Arbitration & Dispute Resolution', forum: 'ARB / HC', state: 'Active', active: true,
      scope: 'Domestic arbitral proceedings, Section 9/11/34/37 petitions, and contractual dispute management.',
      points: [
        'Representation before arbitral tribunals',
        'Interim relief and award enforcement/challenge petitions',
        'Commercial, infrastructure, and contract disputes',
        'Structured settlement advisory'
      ]
    },
    {
      id: 'service-cat', cat: 'appellate', name: 'Service Matters & CAT', forum: 'CAT / HC', state: 'Advisory', active: false,
      scope: 'Public employment, seniority, disciplinary, and pension disputes before CAT, High Courts & SCI.',
      points: [
        'Central Administrative Tribunal (CAT) applications',
        'Writ challenges in promotion and disciplinary matters',
        'Service rules advisory for personnel and institutions',
        'Drafting and appellate briefing before higher courts'
      ]
    },
    {
      id: 'dev-auth', cat: 'authorities', name: 'Development Authorities', forum: 'DDA / JDA', state: 'Active', active: true,
      scope: 'Representation before DDA, JDA, HUDA, MHADA, BDA, land acquisition and town planning bodies.',
      points: [
        'Matters before DDA, JDA, HUDA, MHADA, and BDA',
        'Land acquisition and town planning litigation',
        'Allotment, lease, regularization, and notice proceedings',
        'Writ challenges against urban authority orders'
      ]
    },
    {
      id: 'rera', cat: 'authorities', name: 'Real Estate, RERA & Revenue', forum: 'RERA / REV', state: 'Active', active: true,
      scope: 'RERA complaints and appeals, Revenue Board proceedings, and infrastructure project disputes.',
      points: [
        'RERA regulatory filings, defences, and appeals',
        'Revenue Board and land record proceedings',
        'Builder-buyer and real estate compliance advisory',
        'Integrated title examination and civil support'
      ]
    },
    {
      id: 'defence-aft', cat: 'authorities', name: 'Defence Law & AFT', forum: 'AFT / DEF', state: 'Active', active: true,
      scope: 'Armed Forces Tribunal matters, defence legal support, and BNS/BNSS/BSA training lectures.',
      points: [
        'Armed Forces Tribunal (AFT) and service proceedings',
        'Lectures for Indian Army (322 Inf Bde) & CRPF RTC Jodhpur',
        'Recognised by BRO / GREF Centre Pune & Signal Regiment',
        'Representation in defence-related legal matters'
      ]
    },
    {
      id: 'nri', cat: 'authorities', name: 'NRI Property Management', forum: 'PAN-INDIA', state: 'Advisory', active: false,
      scope: 'End-to-end documentation, title protection, and court representation for NRI property holdings.',
      points: [
        'Indian property protection and compliance oversight',
        'Partition, tenancy, and title clearance litigation',
        'Power of attorney and record verification',
        'Single-point coordination across Indian states'
      ]
    },
    {
      id: 'contracts', cat: 'banking', name: 'Contract Law & Advisory', forum: 'ADVISORY', state: 'Advisory', active: false,
      scope: 'Drafting, review, legal opinions, and pre-litigation dispute management for commercial contracts.',
      points: [
        'Commercial agreement drafting and statutory review',
        'Institutional legal opinions and risk assessment',
        'Legal notices and pre-litigation resolution',
        'Ongoing support for banking and corporate teams'
      ]
    }
  ];

  /* ---------- Press & Official Records ---------- */
  const RECORDS = {
    'army-lecture': {
      tag: '2026-07-14 · Dainik Bhaskar',
      title: 'Address on New Criminal Laws at 322 Infantry Brigade HQ',
      img: '../assets/images/dainik-bhaskar-2026.jpg',
      body: 'As reported in Dainik Bhaskar (Sikar Bhaskar) on 14 July 2026, Supreme Court Advocate Vikas Gothwal briefed officers and personnel of HQ 322 Infantry Brigade (Tanot Brigade), Jaipur, on India’s new criminal justice legislation.',
      points: [
        'Covered Bharatiya Nyaya Sanhita (BNS), BNSS, and BSA framework',
        'Honoured with official Certificate of Appreciation and brigade memento',
        'Traditional brigade cap felicitation by senior Army officers'
      ]
    },
    'army-cert': {
      tag: '2026-07-08 · Indian Army',
      title: 'Certificate of Appreciation — HQ 322 Infantry Brigade',
      img: '../assets/images/army-certificate.jpg',
      body: 'Formal Certificate of Appreciation issued by HQ 322 Infantry Brigade (South Western Command) to Advocate Vikas Gothwal, Supreme Court of India, acknowledging dedicated legal support to the Armed Forces.',
      points: [
        'Issued under South Western Command, Indian Army',
        'Dated 08 July 2026',
        'Accompanied by special Tanot Brigade khukri memento'
      ]
    },
    'crpf-session': {
      tag: '2025-11-03 · RTC CRPF Jodhpur',
      title: 'Legal Training Session for 1,316 CRPF Recruits',
      img: '../assets/images/crpf-news-clipping.jpg',
      body: 'Press coverage documenting a structured training session at the Recruit Training Centre (RTC), Central Reserve Police Force, Jodhpur, benefiting 1,316 newly inducted recruits.',
      points: [
        'Focused briefing on BNS, BNSS, BSA, and constitutional safeguards',
        'Commendation Certificate presented by Commandant Shri Sunil Kumar Savita',
        'Ceremonial shawl and golden memento presentation'
      ]
    },
    'axis-recognition': {
      tag: 'Banking Law · Regional Press',
      title: 'Axis Bank State-Level Banking Law Recognition',
      img: '../assets/images/axis-bank-news-2.jpg',
      body: 'Regional press reports (Sach Media and Dainik Aas-Paas) documenting the honour presented to Advocates Vikas Gothwal and Akash Gothwal by Axis Bank state-level officials in Rajasthan.',
      points: [
        'Acknowledged contribution to banking and financial law',
        'Presented jointly to both Designated Partners',
        'Reflects DRT, DRAT, and SARFAESI litigation focus'
      ]
    }
  };

  /* ---------- Full Archive (23 images from parent assets/images) ---------- */
  const ARCHIVE = [
    { src: '../assets/images/chamber-interior.jpg', cat: 'chambers', tag: 'Head office', title: 'Executive Chamber Interior', cap: 'Sulochana Tower, Mansarovar, Jaipur.' },
    { src: '../assets/images/chamber-plaque.jpg', cat: 'chambers', tag: 'Verified', title: 'Official Chamber Plaque', cap: 'Sulochana Gothwal Law Chambers LLP (LLPIN: ACQ-9915).', contain: true },
    { src: '../assets/images/meghalaya-high-court.jpg', cat: 'chambers', tag: 'Court', title: 'High Court of Meghalaya, Shillong', cap: 'Adv. Vikas Gothwal marking Pan-India High Court presence.' },
    { src: '../assets/images/army-certificate.jpg', cat: 'defence', tag: 'Indian Army', title: 'Indian Army Certificate of Appreciation', cap: 'HQ 322 Infantry Brigade (South Western Command), 08 July 2026.', contain: true },
    { src: '../assets/images/army-khukri-honour.jpg', cat: 'defence', tag: 'Indian Army', title: 'Tanot Brigade Khukri Memento', cap: 'Presented on behalf of Col. R. S. Shekhawat & 322 Infantry Brigade.', contain: true },
    { src: '../assets/images/army-cap-honour.jpg', cat: 'defence', tag: 'Indian Army', title: 'Brigade Cap Honour', cap: 'Senior officers of 322 Infantry Brigade honouring Adv. Vikas Gothwal.' },
    { src: '../assets/images/army-stage-honour.jpg', cat: 'defence', tag: 'Indian Army', title: '322 Infantry Brigade Stage Honour', cap: 'Memento presentation after briefing on new criminal codes.' },
    { src: '../assets/images/crpf-certificate.jpg', cat: 'defence', tag: 'CRPF', title: 'CRPF Jodhpur Commendation Certificate', cap: 'Issued 03 November 2025 by Commandant Shri Sunil Kumar Savita.', contain: true },
    { src: '../assets/images/bro-memento.jpg', cat: 'defence', tag: 'BRO Pune', title: 'BRO / GREF Centre Pune Memento', cap: 'Presented by Lt. Col. Kapil Dev for defence-related legal matters.', contain: true },
    { src: '../assets/images/crpf-shawl-honour.jpg', cat: 'defence', tag: 'CRPF', title: 'RTC CRPF Jodhpur Shawl Honour', cap: 'Ceremonial shawl presented by senior CRPF officer.' },
    { src: '../assets/images/crpf-stage-honour.jpg', cat: 'defence', tag: 'CRPF', title: 'RTC CRPF Jodhpur Stage Felicitation', cap: 'Golden memento presentation with senior CRPF officers.' },
    { src: '../assets/images/signal-regiment-honour.jpg', cat: 'defence', tag: 'Army Signals', title: 'South Western Command Signal Regiment', cap: 'Memento presented by the Sapta Shakti Signals unit.' },
    { src: '../assets/images/governor-book-meeting.jpg', cat: 'press', tag: 'Book', title: 'Presentation of "Police Investigation"', cap: 'Presenting self-authored legal book to then Hon’ble Governor of Rajasthan Shri Kalraj Mishra.' },
    { src: '../assets/images/gajendra-singh-shekhawat.jpg', cat: 'press', tag: 'Courtesy', title: 'With Union Minister Shri Gajendra Singh Shekhawat', cap: 'Courtesy meeting in New Delhi / Rajasthan.' },
    { src: '../assets/images/sudhanshu-trivedi.jpg', cat: 'press', tag: 'Courtesy', title: 'With Rajya Sabha MP Dr. Sudhanshu Trivedi', cap: 'Interaction on legal and national policy matters.' },
    { src: '../assets/images/meghalaya-deputy-speaker.jpg', cat: 'press', tag: 'Courtesy', title: 'Meghalaya Deputy Speaker Meeting', cap: 'With Hon’ble Deputy Speaker Shri Limison D. Sangma.' },
    { src: '../assets/images/meghalaya-mla-meeting.jpg', cat: 'press', tag: 'Courtesy', title: 'Meghalaya MLA Courtesy Visit', cap: 'With Hon’ble MLA Shri Nujorki Sungoh.' },
    { src: '../assets/images/suvidanand-meeting.jpg', cat: 'press', tag: 'Courtesy', title: 'With Former MLA Shri Suvidanand Ji', cap: 'Cordial interaction with senior public representative.' },
    { src: '../assets/images/axis-bank-news-1.jpg', cat: 'press', tag: 'Press', title: 'Axis Bank Honour — Sach Media', cap: 'Press report covering banking law recognition.', contain: true },
    { src: '../assets/images/axis-bank-news-2.jpg', cat: 'press', tag: 'Press', title: 'Axis Bank Honour — Dainik Aas-Paas', cap: 'Coverage of banking & financial law contribution.', contain: true },
    { src: '../assets/images/crpf-news-clipping.jpg', cat: 'press', tag: 'Press', title: 'CRPF Jodhpur Training Report', cap: 'Feature covering session for 1,316 CRPF recruits.', contain: true },
    { src: '../assets/images/dainik-bhaskar-2026.jpg', cat: 'press', tag: 'Press', title: 'Dainik Bhaskar (14 July 2026)', cap: 'Sikar Bhaskar coverage of BNS/BNSS/BSA lecture.', contain: true },
    { src: '../assets/images/kailashanand-giri-news.jpg', cat: 'press', tag: 'Press', title: 'Haridwar Visit — Dainik Bhaskar', cap: 'Press coverage of Adv. Akash Gothwal with Acharya Kailashanand Giri Ji.', contain: true }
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
    const open = document.querySelector('.backdrop.open, .drawer.open, .declined-overlay.open');
    document.body.classList.toggle('modal-open', Boolean(open));
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    syncLock();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    syncLock();
  }

  /* ---------- 1. BCI Rule 36 Disclaimer Gate ---------- */
  const agreeBtn = document.getElementById('disclaimer-agree-btn');
  const declineBtn = document.getElementById('disclaimer-decline-btn');
  const reopenBtn = document.getElementById('reopen-disclaimer-btn');
  const declinedOverlay = document.getElementById('declined-overlay');

  let accepted = false;
  try { accepted = sessionStorage.getItem(BCI_KEY) === 'true'; } catch (e) {}
  if (!accepted) openModal('disclaimer-modal');

  agreeBtn.addEventListener('click', () => {
    try { sessionStorage.setItem(BCI_KEY, 'true'); } catch (e) {}
    closeModal('disclaimer-modal');
    declinedOverlay.classList.remove('open');
    syncLock();
  });

  declineBtn.addEventListener('click', () => {
    closeModal('disclaimer-modal');
    declinedOverlay.classList.add('open');
    syncLock();
  });

  reopenBtn.addEventListener('click', () => {
    declinedOverlay.classList.remove('open');
    openModal('disclaimer-modal');
  });

  ['hero-disclaimer-btn', 'faq-disclaimer-btn', 'footer-disclaimer-btn'].forEach((id) => {
    const btn = document.getElementById(id);
    btn && btn.addEventListener('click', () => openModal('disclaimer-modal'));
  });

  /* ---------- 2. Placeholder # Links & Mobile Drawer ---------- */
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (link.classList.contains('brand')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const txt = link.textContent.trim().replace(/\s+/g, ' ');
      if (txt && txt !== 'All pages') {
        showToast(`"${txt}" is mapped as a planned page in this Ink demo.`);
      }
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

  /* ---------- 3. Live-Filtered Practice Catalogue ---------- */
  const listEl = document.getElementById('catalogue-list');
  const countEl = document.getElementById('catalogue-count');
  const searchEl = document.getElementById('practice-search');
  const catButtons = document.querySelectorAll('#practice-filters .filter-pill');
  let activeCat = 'all';

  function renderPractices() {
    const q = (searchEl.value || '').trim().toLowerCase();
    const matches = PRACTICES.filter((p) => {
      const catOk = activeCat === 'all' || p.cat === activeCat;
      const qOk = !q || `${p.name} ${p.scope} ${p.forum}`.toLowerCase().includes(q);
      return catOk && qOk;
    });

    listEl.innerHTML = '';
    countEl.textContent = matches.length === PRACTICES.length
      ? `Showing all ${PRACTICES.length} practice areas`
      : `Showing ${matches.length} of ${PRACTICES.length} practice areas`;

    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'catalogue-empty';
      empty.textContent = 'No practice areas match that filter. Clear search or switch to All.';
      listEl.appendChild(empty);
      return;
    }

    matches.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'catalogue-row';
      btn.setAttribute('role', 'listitem');

      const name = document.createElement('span');
      name.className = 'catalogue-name';
      name.textContent = p.name;

      const scope = document.createElement('span');
      scope.className = 'catalogue-scope';
      scope.textContent = p.scope;

      const forum = document.createElement('span');
      forum.className = 'catalogue-forum';
      forum.textContent = p.forum;

      const stateWrap = document.createElement('span');
      stateWrap.className = 'catalogue-state';
      const tag = document.createElement('span');
      tag.className = 'tag ' + (p.active ? 'tag--in' : 'tag--out');
      tag.textContent = p.state;
      stateWrap.appendChild(tag);

      btn.append(name, scope, forum, stateWrap);
      btn.addEventListener('click', () => openInfo({
        tag: `${p.state} · ${p.forum}`,
        active: p.active,
        title: p.name,
        body: p.scope,
        points: p.points
      }));
      listEl.appendChild(btn);
    });
  }

  searchEl.addEventListener('input', renderPractices);
  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      catButtons.forEach((b) => {
        const isOn = b === btn;
        b.classList.toggle('active', isOn);
        b.setAttribute('aria-selected', String(isOn));
      });
      renderPractices();
    });
  });
  renderPractices();

  /* ---------- 4. Partner Profile Disclosure Toggles ---------- */
  document.querySelectorAll('.partner-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = document.getElementById(btn.dataset.target);
      if (!card) return;
      const expanded = card.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      btn.textContent = expanded ? 'Hide details' : 'Full profile';
    });
  });

  /* ---------- 5. Info Dialog (Practice & Records) ---------- */
  const infoTag = document.getElementById('info-tag');
  const infoTitle = document.getElementById('info-title');
  const infoBody = document.getElementById('info-body');
  const infoPoints = document.getElementById('info-points');
  const infoImgWrap = document.getElementById('info-img-wrap');
  const infoImg = document.getElementById('info-img');

  function openInfo(data) {
    infoTag.textContent = data.tag || '';
    infoTag.className = 'tag ' + (data.active === false ? 'tag--out' : 'tag--in');
    infoTitle.textContent = data.title || '';
    infoBody.textContent = data.body || '';
    infoPoints.innerHTML = '';
    (data.points || []).forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      infoPoints.appendChild(li);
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
      if (r) openInfo({ tag: r.tag, active: true, title: r.title, img: r.img, body: r.body, points: r.points });
    });
  });

  /* ---------- 6. Lightbox & Archive Modal ---------- */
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

  document.querySelectorAll('[data-lb-src]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.lbSrc, btn.dataset.lbTitle, btn.dataset.lbCap));
  });

  const archiveGrid = document.getElementById('archive-grid');
  const archiveTabs = document.querySelectorAll('#archive-filters .filter-pill');

  function renderArchive(filter) {
    archiveGrid.innerHTML = '';
    const rows = filter === 'all' ? ARCHIVE : ARCHIVE.filter((a) => a.cat === filter);
    rows.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'archive-card';

      const frame = document.createElement('div');
      frame.className = 'photo' + (item.contain ? ' photo--contain' : '');
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      frame.appendChild(img);

      const meta = document.createElement('div');
      meta.className = 'photo-meta';
      const cap = document.createElement('p');
      cap.className = 'photo-caption';
      cap.textContent = item.title;
      const tag = document.createElement('span');
      tag.className = 'tag tag--out';
      tag.textContent = item.tag;
      meta.append(cap, tag);

      btn.append(frame, meta);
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

  /* ---------- 7. FAQ Accordion ---------- */
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('.faq-plus').textContent = open ? '−' : '+';
    });
  });

  /* ---------- 8. Bulletin Form ---------- */
  const bForm = document.getElementById('bulletin-form');
  const bInput = document.getElementById('bulletin-email');
  const bMsg = document.getElementById('bulletin-msg');
  bForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (bInput.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      bMsg.textContent = 'Enter a valid email address.';
      return;
    }
    bMsg.textContent = 'Recorded for demo preview.';
    bInput.value = '';
  });

  /* ---------- 9. Close Handlers ---------- */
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
