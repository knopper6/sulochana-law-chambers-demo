/* ==========================================================================
   Sulochana Gothwal Law Chambers LLP — Homepage Demo Interactions
   ========================================================================== */

(function () {
  'use strict';

  const BCI_KEY = 'sglc_bci_disclaimer_accepted_v1';

  /* ---------- Data: Practice Areas (strictly from client PDFs) ---------- */
  const PRACTICES = {
    'supreme-court': {
      kicker: 'Practice Area Preview',
      title: 'Supreme Court & Special Leave Petitions (SLPs)',
      text: 'Active appellate representation before the Hon’ble Supreme Court of India, New Delhi, led by Supreme Court Bar Association (SCBA) member Advocate Vikas Gothwal and Designated Partner Advocate Akash Gothwal.',
      points: [
        'Special Leave Petitions (SLPs) from High Courts across India',
        'Civil & Criminal Appellate representation',
        'Transfer Petitions & matters of national legal importance',
        'Coordinated drafting and Pan-India counsel briefing'
      ]
    },
    'constitutional': {
      kicker: 'Practice Area Preview',
      title: 'Constitutional & Writ Petitions',
      text: 'Representation in constitutional matters and writ jurisdictions before the Supreme Court of India and High Courts nationwide.',
      points: [
        'Article 32 Writ Petitions before the Supreme Court of India',
        'Article 226 & 227 Writ Petitions before High Courts',
        'Public interest and fundamental rights proceedings',
        'Challenges to arbitrary administrative or statutory action'
      ]
    },
    'banking-drt': {
      kicker: 'Practice Area Preview',
      title: 'Banking Law, DRT & DRAT',
      text: 'Representation across Debt Recovery Tribunals (DRTs) and Debt Recovery Appellate Tribunals (DRATs) involving banks, financial institutions, and corporate borrowers.',
      points: [
        'DRT and DRAT original applications and appeals',
        'Banking and financial dispute advisory',
        'Secured asset enforcement and statutory compliance',
        'Recognized by Axis Bank state leadership in Rajasthan'
      ]
    },
    'sarfaesi': {
      kicker: 'Practice Area Preview',
      title: 'SARFAESI Act & Recovery Proceedings',
      text: 'Comprehensive legal representation under the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act across tribunals and High Courts.',
      points: [
        'Section 13(2), 13(4), and Section 17 proceedings',
        'Auction, possession, and borrower/creditor remedies',
        'Writ challenges involving secured credit disputes',
        'Strategic coordination with banking officers and counsel'
      ]
    },
    'criminal-defense': {
      kicker: 'Practice Area Preview',
      title: 'Criminal Defense & Bail Matters',
      text: 'Trial-to-appellate representation in serious criminal litigation, bail applications, and criminal justice matters under the BNS, BNSS, and BSA framework.',
      points: [
        'Regular and anticipatory bail petitions across courts',
        'Criminal appeals, revisions, and serious trial defence',
        'Representation under BNS, BNSS, and BSA statutes',
        'Informed by Advocate Vikas Gothwal’s book "Police Investigation"'
      ]
    },
    'quashing-preventive': {
      kicker: 'Practice Area Preview',
      title: 'Quashing Petitions & Preventive Laws',
      text: 'Focused representation in preventive law proceedings and quashing petitions before High Courts and the Supreme Court.',
      points: [
        'FIR and proceedings quashing petitions before High Courts',
        'Preventive detention and statutory safeguard matters',
        'Procedural compliance and liberty protection strategy',
        'Integrated appellate and trial-level case research'
      ]
    },
    'civil-property': {
      kicker: 'Practice Area Preview',
      title: 'Civil & Property Litigation',
      text: 'Representation in complex civil suits, title disputes, land litigation, and property recovery matters across judicial forums.',
      points: [
        'Land, title, partition, and injunction disputes',
        'Civil appeals and revision petitions before High Courts',
        'Specific performance and possession suits',
        'Documentary scrutiny and strategic litigation planning'
      ]
    },
    'corporate-nclt': {
      kicker: 'Practice Area Preview',
      title: 'Corporate, Commercial & NCLT',
      text: 'Legal representation in corporate governance disputes, commercial litigation, and insolvency/company matters before the National Company Law Tribunal (NCLT).',
      points: [
        'NCLT proceedings and commercial tribunal advocacy',
        'High-stakes corporate and institutional disputes',
        'Director and shareholder advisory matters',
        'Backed by practical business leadership perspective'
      ]
    },
    'arbitration': {
      kicker: 'Practice Area Preview',
      title: 'Arbitration & Dispute Resolution',
      text: 'Representation in domestic arbitration proceedings, contractual dispute resolution, and enforcement or challenge of arbitral awards.',
      points: [
        'Arbitral proceedings and tribunal representation',
        'Section 9, 11, 34, and 37 petitions before courts',
        'Commercial, infrastructure, and contract disputes',
        'Settlement structuring and strategic advisory'
      ]
    },
    'service-cat': {
      kicker: 'Practice Area Preview',
      title: 'Service Matters & CAT',
      text: 'Representation for public servants, employees, and institutions in service law proceedings before the Central Administrative Tribunal (CAT), High Courts, and the Supreme Court.',
      points: [
        'CAT applications and High Court writ challenges',
        'Seniority, promotion, disciplinary, and pension disputes',
        'Employment and statutory body service rules advisory',
        'Appellate representation across Indian states'
      ]
    },
    'development-authorities': {
      kicker: 'Practice Area Preview',
      title: 'Development Authorities (DDA, JDA, HUDA, MHADA, BDA)',
      text: 'Pan-India representation before urban development authorities, town planning agencies, and statutory boards across metropolitan and state jurisdictions.',
      points: [
        'Proceedings before DDA, JDA, HUDA, MHADA, and BDA',
        'Land acquisition and town planning disputes',
        'Allotment, lease, regularization, and notice responses',
        'Writ challenges involving urban planning decisions'
      ]
    },
    'rera-real-estate': {
      kicker: 'Practice Area Preview',
      title: 'Real Estate, RERA & Revenue Board',
      text: 'Advisory and litigation across Real Estate Regulatory Authorities (RERA), Revenue Boards, and civil/appellate courts.',
      points: [
        'RERA complaints, appeals, and compliance matters',
        'Revenue Board and agrarian/urban land proceedings',
        'Builder-buyer and infrastructure development disputes',
        'Title examination and regulatory representation'
      ]
    },
    'defence-aft': {
      kicker: 'Practice Area Preview',
      title: 'Defence Law & Armed Forces Tribunal (AFT)',
      text: 'Dedicated legal representation and awareness lectures involving personnel of the Indian Army, CRPF, Border Roads Organisation (BRO), and Armed Forces Tribunal.',
      points: [
        'Armed Forces Tribunal (AFT) and service proceedings',
        'Legal awareness lectures on BNS, BNSS, and BSA',
        'Honoured by 322 Inf Bde, CRPF RTC Jodhpur & BRO Pune',
        'Representation in defence-linked legal matters'
      ]
    },
    'nri-property': {
      kicker: 'Practice Area Preview',
      title: 'NRI Property Management & Legal Support',
      text: 'Structured legal support for Non-Resident Indians managing property holdings, civil litigation, and regulatory matters across India.',
      points: [
        'Protection and management of Indian property assets',
        'Partition, title clearance, and tenancy disputes',
        'Power of attorney and documentation oversight',
        'Coordinated Pan-India court representation'
      ]
    },
    'contracts-advisory': {
      kicker: 'Practice Area Preview',
      title: 'Contract Law & Legal Advisory',
      text: 'Drafting, review, and litigation support across commercial contracts, institutional agreements, and statutory compliance frameworks.',
      points: [
        'Commercial contract drafting and breach litigation',
        'Institutional legal opinions and risk assessment',
        'Pre-litigation notices and dispute mitigation',
        'Coordination with finance, banking, and corporate teams'
      ]
    }
  };

  /* ---------- Data: Media Coverage & Lectures ---------- */
  const UPDATES = {
    'army-lecture': {
      kicker: '14 July 2026 | Dainik Bhaskar (Sikar Bhaskar)',
      title: 'Address on New Criminal Laws at 322 Infantry Brigade HQ',
      img: 'assets/images/dainik-bhaskar-2026.jpg',
      text: 'As reported by Dainik Bhaskar (Sikar Bhaskar) on 14 July 2026, Supreme Court Advocate Vikas Gothwal delivered an in-depth lecture on India’s new criminal justice legislation for officers and personnel of HQ 322 Infantry Brigade (Tanot Brigade), Jaipur.',
      points: [
        'Covered Bharatiya Nyaya Sanhita (BNS), BNSS, and BSA provisions',
        'Presented with official Certificate of Appreciation (08 July 2026) and brigade memento',
        'Included traditional brigade cap felicitation by senior officers'
      ]
    },
    'crpf-session': {
      kicker: '03 November 2025 | RTC CRPF Jodhpur',
      title: 'Legal Awareness Session for 1,316 CRPF Recruits',
      img: 'assets/images/crpf-news-clipping.jpg',
      text: 'Press coverage documenting a structured training session conducted at the Recruit Training Centre (RTC), Central Reserve Police Force (CRPF), Jodhpur, benefiting 1,316 newly inducted recruits.',
      points: [
        'Detailed briefing on BNS, BNSS, BSA, and constitutional safeguards',
        'Honoured with official Commendation Certificate by Commandant Shri Sunil Kumar Savita',
        'Presented with ceremonial shawl and memento on the RTC Jodhpur stage'
      ]
    },
    'axis-recognition': {
      kicker: 'Banking Law | Regional Press Coverage',
      title: 'Recognition by Axis Bank State-Level Officials',
      img: 'assets/images/axis-bank-news-2.jpg',
      text: 'Regional newspapers (Sach Media and Dainik Aas-Paas) covered the honour presented to Advocates Vikas Gothwal and Akash Gothwal by Axis Bank state-level officials in Rajasthan in acknowledgement of their work in banking law.',
      points: [
        'Acknowledged service in banking, financial, and DRT/SARFAESI law',
        'Presented jointly to Designated Partners of Sulochana Gothwal Law Chambers LLP',
        'Reflects institutional focus on financial and regulatory litigation'
      ]
    }
  };

  /* ---------- Data: Full Gallery Archive ---------- */
  const GALLERY_ARCHIVE = [
    { src: 'assets/images/chamber-interior.jpg', cat: 'chambers', label: 'Chambers & Courts', title: 'Executive Chamber Interior', caption: 'Corporate chamber and client meeting room at Sulochana Tower, Mansarovar, Jaipur.' },
    { src: 'assets/images/chamber-plaque.jpg', cat: 'chambers', label: 'Chambers & Courts', title: 'Official Chamber Plaque', caption: 'Sulochana Gothwal Law Chambers LLP (LLPIN: ACQ-9915), Advocates Supreme Court of India.', doc: true },
    { src: 'assets/images/meghalaya-high-court.jpg', cat: 'chambers', label: 'Chambers & Courts', title: 'High Court of Meghalaya, Shillong', caption: 'Adv. Vikas Gothwal marking Pan-India representation across North-Eastern High Courts.' },
    { src: 'assets/images/army-certificate.jpg', cat: 'defence', label: 'Defence & CRPF', title: 'Indian Army Certificate of Appreciation', caption: 'HQ 322 Infantry Brigade (South Western Command), dated 08 July 2026.', doc: true },
    { src: 'assets/images/army-khukri-honour.jpg', cat: 'defence', label: 'Defence & CRPF', title: 'Tanot Brigade Special Khukri Memento', caption: 'Memento presented on behalf of Col. R. S. Shekhawat and 322 Infantry Brigade.', doc: true },
    { src: 'assets/images/army-cap-honour.jpg', cat: 'defence', label: 'Defence & CRPF', title: 'Brigade Cap Traditional Honour', caption: 'Senior officers of 322 Infantry Brigade honouring Adv. Vikas Gothwal.' },
    { src: 'assets/images/army-stage-honour.jpg', cat: 'defence', label: 'Defence & CRPF', title: '322 Infantry Brigade Stage Honour', caption: 'Memento presentation following lecture on new criminal laws.' },
    { src: 'assets/images/crpf-certificate.jpg', cat: 'defence', label: 'Defence & CRPF', title: 'CRPF Jodhpur Commendation Certificate', caption: 'Issued 03 November 2025 by Commandant Shri Sunil Kumar Savita for BNS/BNSS/BSA lecture.', doc: true },
    { src: 'assets/images/bro-memento.jpg', cat: 'defence', label: 'Defence & CRPF', title: 'BRO / GREF Centre Pune Memento', caption: 'Presented by Lt. Col. Kapil Dev for representation in defence-related legal proceedings.', doc: true },
    { src: 'assets/images/crpf-shawl-honour.jpg', cat: 'defence', label: 'Defence & CRPF', title: 'RTC CRPF Jodhpur Shawl Honour', caption: 'Ceremonial shawl presented by senior CRPF officer at Jodhpur.' },
    { src: 'assets/images/crpf-stage-honour.jpg', cat: 'defence', label: 'Defence & CRPF', title: 'RTC CRPF Jodhpur Stage Felicitation', caption: 'Golden memento presentation with senior CRPF officers.' },
    { src: 'assets/images/signal-regiment-honour.jpg', cat: 'defence', label: 'Defence & CRPF', title: 'South Western Command Signal Regiment', caption: 'Memento presented by the Sapta Shakti Signals unit.' },
    { src: 'assets/images/governor-book-meeting.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'Presentation of "Police Investigation" Book', caption: 'Presenting self-authored legal book to then Hon’ble Governor of Rajasthan Shri Kalraj Mishra.' },
    { src: 'assets/images/gajendra-singh-shekhawat.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'Courtesy Meeting with Union Minister', caption: 'With Hon’ble Union Minister Shri Gajendra Singh Shekhawat.' },
    { src: 'assets/images/sudhanshu-trivedi.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'With Rajya Sabha MP Dr. Sudhanshu Trivedi', caption: 'Courtesy interaction on legal and national policy subjects.' },
    { src: 'assets/images/meghalaya-deputy-speaker.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'Meghalaya Deputy Speaker Meeting', caption: 'With Hon’ble Deputy Speaker of Meghalaya Legislative Assembly Shri Limison D. Sangma.' },
    { src: 'assets/images/meghalaya-mla-meeting.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'Meghalaya MLA Courtesy Visit', caption: 'With Hon’ble MLA of Meghalaya Shri Nujorki Sungoh.' },
    { src: 'assets/images/suvidanand-meeting.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'With Former MLA Shri Suvidanand Ji', caption: 'Cordial meeting with senior public representative Shri Suvidanand Ji Maharaj.' },
    { src: 'assets/images/axis-bank-news-1.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'Axis Bank Honour — Sach Media', caption: 'Press coverage of banking law recognition by Axis Bank state leadership.', doc: true },
    { src: 'assets/images/axis-bank-news-2.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'Axis Bank Honour — Dainik Aas-Paas', caption: 'Coverage highlighting banking and financial law contribution.', doc: true },
    { src: 'assets/images/crpf-news-clipping.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'CRPF Jodhpur Training Press Report', caption: 'Newspaper feature covering legal session for 1,316 CRPF recruits.', doc: true },
    { src: 'assets/images/dainik-bhaskar-2026.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'Dainik Bhaskar (14 July 2026)', caption: 'Sikar Bhaskar coverage of the BNS/BNSS/BSA lecture at 322 Infantry Brigade.', doc: true },
    { src: 'assets/images/kailashanand-giri-news.jpg', cat: 'press', label: 'Dignitaries & Press', title: 'Haridwar Visit — Dainik Bhaskar', caption: 'Press coverage of Adv. Akash Gothwal’s meeting with Acharya Kailashanand Giri Ji.', doc: true }
  ];

  /* ---------- Utilities ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3600);
  }

  function syncBodyLock() {
    const anyOpen = document.querySelector('.modal-backdrop.open, .mobile-drawer.open, .declined-screen.open');
    document.body.classList.toggle('modal-open', Boolean(anyOpen));
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    syncBodyLock();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    syncBodyLock();
  }

  /* ---------- 1. BCI Rule 36 Disclaimer Gate ---------- */
  const disclaimerModal = document.getElementById('disclaimer-modal');
  const declinedScreen = document.getElementById('declined-screen');
  const agreeBtn = document.getElementById('disclaimer-agree-btn');
  const declineBtn = document.getElementById('disclaimer-decline-btn');
  const reopenBtn = document.getElementById('reopen-disclaimer-btn');
  const footerDisclaimerBtn = document.getElementById('footer-disclaimer-btn');

  let bciAccepted = false;
  try {
    bciAccepted = sessionStorage.getItem(BCI_KEY) === 'true';
  } catch (e) {
    bciAccepted = false;
  }

  if (!bciAccepted) {
    openModal('disclaimer-modal');
    setTimeout(() => agreeBtn && agreeBtn.focus(), 80);
  }

  if (agreeBtn) {
    agreeBtn.addEventListener('click', () => {
      bciAccepted = true;
      try { sessionStorage.setItem(BCI_KEY, 'true'); } catch (e) {}
      closeModal('disclaimer-modal');
      if (declinedScreen) declinedScreen.classList.remove('open');
      syncBodyLock();
    });
  }

  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      closeModal('disclaimer-modal');
      if (declinedScreen) declinedScreen.classList.add('open');
      syncBodyLock();
    });
  }

  if (reopenBtn) {
    reopenBtn.addEventListener('click', () => {
      if (declinedScreen) declinedScreen.classList.remove('open');
      openModal('disclaimer-modal');
    });
  }

  if (footerDisclaimerBtn) {
    footerDisclaimerBtn.addEventListener('click', () => openModal('disclaimer-modal'));
  }

  /* ---------- 2. Sticky Header Shadow ---------- */
  const header = document.getElementById('site-header');
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---------- 3. Dropdown Accessibility & Mobile Drawer ---------- */
  const navDropdownItems = document.querySelectorAll('.nav-item.has-dropdown');
  navDropdownItems.forEach((item) => {
    const trigger = item.querySelector('.nav-link');
    item.addEventListener('mouseenter', () => trigger && trigger.setAttribute('aria-expanded', 'true'));
    item.addEventListener('mouseleave', () => {
      item.classList.remove('open');
      trigger && trigger.setAttribute('aria-expanded', 'false');
    });
  });

  // Gentle feedback for # placeholder sub-page links inside menu/footer
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (link.closest('.brand-mark') || link.textContent.trim().toLowerCase() === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        closeMobileDrawer();
        return;
      }
      const label = link.textContent.trim().replace(/\s+/g, ' ');
      if (label) {
        showToast(`"${label}" is mapped as a planned page in this homepage demo.`);
      }
      if (link.closest('.mobile-drawer')) closeMobileDrawer();
    });
  });

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const mobileClose = document.getElementById('mobile-drawer-close');

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('open');
    mobileBackdrop.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileToggle && mobileToggle.setAttribute('aria-expanded', 'true');
    syncBodyLock();
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileToggle && mobileToggle.setAttribute('aria-expanded', 'false');
    syncBodyLock();
  }

  mobileToggle && mobileToggle.addEventListener('click', openMobileDrawer);
  mobileClose && mobileClose.addEventListener('click', closeMobileDrawer);
  mobileBackdrop && mobileBackdrop.addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('.mobile-sub-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.mobile-nav-item');
      parent && parent.classList.toggle('expanded');
    });
  });

  /* ---------- 4. Partner Read More Toggles ---------- */
  document.querySelectorAll('.read-more-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = document.getElementById(btn.dataset.target);
      if (!card) return;
      const expanded = card.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      const label = btn.querySelector('.toggle-label');
      if (label) label.textContent = expanded ? 'Read Less' : 'Read More';
    });
  });

  /* ---------- 5. Pan-India Jurisdictions Carousel ---------- */
  const forumsTrack = document.getElementById('forums-track');
  const forumsPrev = document.getElementById('forums-prev');
  const forumsNext = document.getElementById('forums-next');
  let forumIndex = 0;

  function visibleForumCount() {
    if (window.innerWidth <= 560) return 2;
    if (window.innerWidth <= 1060) return 3;
    if (window.innerWidth <= 1200) return 4;
    return 5;
  }

  function updateForumsCarousel() {
    if (!forumsTrack) return;
    const total = forumsTrack.children.length;
    const vis = visibleForumCount();
    const maxIndex = Math.max(0, total - vis);
    if (forumIndex > maxIndex) forumIndex = 0;
    if (forumIndex < 0) forumIndex = maxIndex;
    const firstTile = forumsTrack.children[0];
    if (!firstTile) return;
    const gap = 18;
    const step = firstTile.getBoundingClientRect().width + gap;
    forumsTrack.style.transform = `translateX(${-forumIndex * step}px)`;
  }

  forumsPrev && forumsPrev.addEventListener('click', () => {
    forumIndex -= 1;
    updateForumsCarousel();
  });
  forumsNext && forumsNext.addEventListener('click', () => {
    forumIndex += 1;
    updateForumsCarousel();
  });
  window.addEventListener('resize', updateForumsCarousel);

  /* ---------- 6. Institutional Recognitions Slider ---------- */
  const recSlides = Array.from(document.querySelectorAll('.recognition-slide'));
  const recDots = Array.from(document.querySelectorAll('.rec-dot'));
  const recPrev = document.getElementById('rec-prev');
  const recNext = document.getElementById('rec-next');
  let recIndex = 0;

  function showRecSlide(idx) {
    if (!recSlides.length) return;
    recIndex = (idx + recSlides.length) % recSlides.length;
    recSlides.forEach((s, i) => s.classList.toggle('active', i === recIndex));
    recDots.forEach((d, i) => {
      d.classList.toggle('active', i === recIndex);
      d.setAttribute('aria-selected', String(i === recIndex));
    });
  }

  recPrev && recPrev.addEventListener('click', () => showRecSlide(recIndex - 1));
  recNext && recNext.addEventListener('click', () => showRecSlide(recIndex + 1));
  recDots.forEach((dot) => {
    dot.addEventListener('click', () => showRecSlide(Number(dot.dataset.goto)));
  });

  /* ---------- 7. FAQ Accordion ---------- */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('active');

      if (isOpen) {
        item.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0px';
      } else {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 8. Info Modal (Practice Areas & Media Previews) ---------- */
  const infoKicker = document.getElementById('info-modal-kicker');
  const infoTitle = document.getElementById('info-modal-title');
  const infoText = document.getElementById('info-modal-text');
  const infoList = document.getElementById('info-modal-list');
  const infoMedia = document.getElementById('info-modal-media');
  const infoImg = document.getElementById('info-modal-img');

  function openInfoModal(data) {
    if (!data) return;
    infoKicker.textContent = data.kicker || '';
    infoTitle.textContent = data.title || '';
    infoText.textContent = data.text || '';
    infoList.innerHTML = '';
    (data.points || []).forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      infoList.appendChild(li);
    });
    if (data.img) {
      infoImg.src = data.img;
      infoImg.alt = data.title;
      infoMedia.hidden = false;
    } else {
      infoMedia.hidden = true;
      infoImg.src = '';
    }
    openModal('info-modal');
  }

  document.querySelectorAll('.expertise-card').forEach((card) => {
    card.addEventListener('click', () => openInfoModal(PRACTICES[card.dataset.practice]));
  });

  document.querySelectorAll('[data-update]').forEach((btn) => {
    btn.addEventListener('click', () => openInfoModal(UPDATES[btn.dataset.update]));
  });

  /* ---------- 9. Lightbox & Full Gallery Modal ---------- */
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbText = document.getElementById('lightbox-text');

  function openLightbox(src, title, caption) {
    lbImg.src = src;
    lbImg.alt = title || 'Gallery photograph';
    lbTitle.textContent = title || '';
    lbText.textContent = caption || '';
    openModal('lightbox-modal');
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxTitle, el.dataset.lightboxCaption);
    });
  });

  const fullGalleryBtn = document.getElementById('open-full-gallery-btn');
  const fullGalleryGrid = document.getElementById('full-gallery-grid');
  const filterTabs = document.querySelectorAll('.filter-tab');

  function renderGalleryArchive(filter) {
    if (!fullGalleryGrid) return;
    fullGalleryGrid.innerHTML = '';
    const items = filter === 'all' ? GALLERY_ARCHIVE : GALLERY_ARCHIVE.filter((g) => g.cat === filter);
    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'full-gallery-card' + (item.doc ? ' doc-img' : '');

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;

      const meta = document.createElement('div');
      meta.className = 'full-gallery-meta';

      const cat = document.createElement('p');
      cat.className = 'full-gallery-cat';
      cat.textContent = item.label;

      const name = document.createElement('p');
      name.className = 'full-gallery-name';
      name.textContent = item.title;

      meta.appendChild(cat);
      meta.appendChild(name);
      btn.appendChild(img);
      btn.appendChild(meta);
      btn.addEventListener('click', () => openLightbox(item.src, item.title, item.caption));
      fullGalleryGrid.appendChild(btn);
    });
  }

  if (fullGalleryBtn) {
    fullGalleryBtn.addEventListener('click', () => {
      renderGalleryArchive('all');
      filterTabs.forEach((t) => t.classList.toggle('active', t.dataset.filter === 'all'));
      openModal('full-gallery-modal');
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderGalleryArchive(tab.dataset.filter);
    });
  });

  /* ---------- 10. Global Modal Close Handlers ---------- */
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  ['info-modal', 'full-gallery-modal', 'lightbox-modal'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', (e) => {
      if (e.target === el) closeModal(id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (document.getElementById('lightbox-modal').classList.contains('open')) {
      closeModal('lightbox-modal');
    } else if (document.getElementById('info-modal').classList.contains('open')) {
      closeModal('info-modal');
    } else if (document.getElementById('full-gallery-modal').classList.contains('open')) {
      closeModal('full-gallery-modal');
    } else if (mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeMobileDrawer();
    }
    // Intentionally does NOT dismiss #disclaimer-modal until user acknowledges or declines
  });

  /* ---------- 11. Newsletter Form (Demo Feedback) ---------- */
  const nlForm = document.getElementById('newsletter-form');
  const nlInput = document.getElementById('newsletter-email');
  const nlFeedback = document.getElementById('newsletter-feedback');

  if (nlForm) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (nlInput.value || '').trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        nlFeedback.textContent = 'Please enter a valid email address.';
        return;
      }
      nlFeedback.textContent = 'Recorded for demo preview. Live mail integration activates at launch.';
      nlInput.value = '';
    });
  }

  /* ---------- 12. Subtle Scroll Reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
