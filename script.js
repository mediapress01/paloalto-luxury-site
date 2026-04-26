const siteData = {
  nav: [
    { label: 'House', href: '#house' },
    { label: 'Stay', href: '#stay' },
    { label: 'Experiences', href: '#experiences' },
    { label: 'Journeys', href: '#journeys' },
    { label: 'Spirit', href: '#spirit' },
    { label: 'Reserve', href: '#reserve' }
  ],
  funnel: [
    {
      id: 'discover',
      label: 'Discover',
      sections: ['top', 'house'],
      ctaLabel: 'See suites',
      ctaTarget: '#stay'
    },
    {
      id: 'stay',
      label: 'Choose stay',
      sections: ['stay'],
      ctaLabel: 'Shape your trip',
      ctaTarget: '#journeys'
    },
    {
      id: 'shape',
      label: 'Personalize',
      sections: ['experiences', 'journeys', 'arrival', 'spirit'],
      ctaLabel: 'Check availability',
      ctaTarget: '#reserve'
    },
    {
      id: 'book',
      label: 'Reserve',
      sections: ['reserve'],
      ctaLabel: 'Reserve now',
      ctaTarget: '#reserve'
    }
  ],
  heroBenefits: [
    'Best available rate',
    'Breakfast by the horizon',
    'Firepit ritual',
    'Flexible arrival planning'
  ],
  essence: [
    'Precision inside wilderness',
    'Warm vs cool tension',
    'Nature vs structure',
    'Vastness, stillness, welcome'
  ],
  proofs: [
    {
      label: 'Architecture-led',
      copy: 'Suites and rooms framed around distance, light, and negative space.'
    },
    {
      label: 'Dining after dusk',
      copy: 'A slower hospitality rhythm built around firelight, shadow, and conversation.'
    },
    {
      label: 'Tailored arrival',
      copy: 'Direct booking pathways that feel clear, quiet, and concierge-ready.'
    },
    {
      label: 'Desert atmosphere',
      copy: 'A palette of bone, sandstone, terracotta, sky, and charcoal.'
    }
  ],
  marquee: [
    'Built into the horizon',
    'Warm, not overwhelming',
    'Minimal, not empty',
    'Real, not precious',
    'Precision inside wilderness',
    'Architecture interrupts nature',
    'Let space create luxury'
  ],
  stays: [
    {
      id: 'signature',
      label: 'Signature suites',
      featured: {
        eyebrow: 'Lead inventory',
        title: 'Horizon Suite',
        copy:
          'The top-tier stay should read as a private observatory: generous living space, a horizon-facing terrace, and a slower pace designed around morning light and evening fire.',
        tags: ['Private terrace', 'Separate salon', 'Sunset aperitivo'],
        nightImage: 'assets/hero-night.webp',
        sunriseImage: 'assets/hero-day.webp',
        position: '72% center',
        alt: 'Desert architecture hero image used to represent the Horizon Suite'
      },
      cards: [
        {
          title: 'Mesa Suite',
          copy: 'A calmer, more intimate suite for shorter stays and longer mornings.',
          image: 'assets/room.webp',
          alt: 'Moody guest room interior with desert view',
          tags: ['King bed', 'Deep bath']
        },
        {
          title: 'Arrival Salon',
          copy: 'A residential-style lounge with room to land, host, and slow down.',
          image: 'assets/lounge.webp',
          alt: 'Warm lounge interior overlooking the desert',
          tags: ['Lounge area', 'Private host service']
        },
        {
          title: 'Fire Circle Terrace',
          copy: 'A signature outdoor setting for nightcaps, tasting menus, or private rituals.',
          image: 'assets/firepit.webp',
          alt: 'Outdoor firepit terrace at dusk',
          tags: ['Outdoor hearth', 'Private dining']
        }
      ]
    },
    {
      id: 'rooms',
      label: 'Guest rooms',
      featured: {
        eyebrow: 'Quiet entry point',
        title: 'Desert Room',
        copy:
          'Even the more compact rooms should still feel held by the same atmosphere: warm materials, still views, and a sense of distance rather than decoration.',
        tags: ['Window seating', 'Stone tones', 'Two-night sweet spot'],
        nightImage: 'assets/room.webp',
        sunriseImage: 'assets/room.webp',
        position: 'center center',
        alt: 'Guest room with bed and horizon-facing window'
      },
      cards: [
        {
          title: 'Canyon Room',
          copy: 'A slightly wider footprint with a softer lounge moment at the window.',
          image: 'assets/photo-landscape.webp',
          alt: 'Landscape card with pale moon over red desert mesas',
          tags: ['Landscape view', 'Quiet rate']
        },
        {
          title: 'Studio Room',
          copy: 'For guests who want the aesthetic language without moving into suite scale.',
          image: 'assets/photo-interior.webp',
          alt: 'Architectural close crop of Palo Alto building',
          tags: ['Compact luxury', 'Fast arrival']
        },
        {
          title: 'Longer-Stay Room',
          copy: 'A calmer, more residential rhythm for work-led or extended stays.',
          image: 'assets/brand-apps.webp',
          alt: 'Palo Alto brand applications arranged as hospitality objects',
          tags: ['Residential feel', 'Ideal for 4+ nights']
        }
      ]
    },
    {
      id: 'buyout',
      label: 'Private buyout',
      featured: {
        eyebrow: 'Full-house arrival',
        title: 'Palo Alto, held entirely',
        copy:
          'For launches, celebrations, private retreats, or a fully orchestrated house stay, the site should make the buyout path feel as legible as the standard reservation flow.',
        tags: ['House-scale hosting', 'Private dining', 'Dedicated planning'],
        nightImage: 'assets/hero-night.webp',
        sunriseImage: 'assets/hero-day.webp',
        position: '76% center',
        alt: 'Palo Alto hero board used to represent private buyout'
      },
      cards: [
        {
          title: 'Dining Atelier',
          copy: 'Private menus, after-dark service, and slower table formats.',
          image: 'assets/bar.webp',
          alt: 'Amber-lit bar interior',
          tags: ['Chef-led', 'After dark']
        },
        {
          title: 'Mobile-first RSVP',
          copy: 'A cleaner inquiry pathway for group coordinators and private hosts.',
          image: 'assets/digital-mobile.webp',
          alt: 'Mobile booking concept for Palo Alto',
          tags: ['Event-ready', 'Guest capture']
        },
        {
          title: 'House Collateral',
          copy: 'From keycards to menus, the buyout experience should feel coherently branded.',
          image: 'assets/brand-apps.webp',
          alt: 'Printed Palo Alto hospitality collateral',
          tags: ['Branded touchpoints', 'Full-world feel']
        }
      ]
    }
  ],
  experiences: [
    {
      eyebrow: 'Arrival lounge',
      title: 'Land softly, not theatrically.',
      copy:
        'A generous arrival space sets the tone for the whole stay: warm light, horizon views, and enough quiet to decompress before anything begins.',
      image: 'assets/lounge.webp',
      alt: 'Palo Alto lounge interior with wide desert view',
      tags: ['Arrival ritual', 'Private check-in']
    },
    {
      eyebrow: 'Dining after dusk',
      title: 'A slower table by fire and shadow.',
      copy:
        'Menus, music, and lighting should feel composed rather than busy—luxury carried through restraint instead of noise.',
      image: 'assets/bar.webp',
      alt: 'Palo Alto bar photographed in amber evening light',
      tags: ['Tasting menu', 'Cocktail hour']
    },
    {
      eyebrow: 'Blue hour',
      title: 'Portraiture, bathing, and stillness.',
      copy:
        'An experience layer gives the site emotional range: fashion, wellness, slow rituals, and imagery that feels cinematic rather than generic.',
      image: 'assets/photo-model.webp',
      alt: 'Figure in blue fabric sitting on red desert rock',
      tags: ['Wellness', 'Editorial moments']
    },
    {
      eyebrow: 'Fire circle',
      title: 'End the day around heat, stone, and distance.',
      copy:
        'Evening programming can be simple and deeply memorable when the environment carries enough atmosphere on its own.',
      image: 'assets/firepit.webp',
      alt: 'Outdoor firepit on terrace at dusk',
      tags: ['Night ritual', 'Private gathering']
    }
  ],
  principles: [
    {
      icon: 'step',
      title: 'Architecture interrupts nature',
      copy: 'Let structure be the punctuation. The interface should frame the landscape, not compete with it.'
    },
    {
      icon: 'circle',
      title: 'Use sky to balance earth',
      copy: 'Cool tones above. Warm tones below. The rhythm of the page should hold that contrast.'
    },
    {
      icon: 'arch',
      title: 'Let space create luxury',
      copy: 'Distance, light, and negative space are as valuable as any decorative layer.'
    },
    {
      icon: 'wave',
      title: 'Keep hospitality warm & restrained',
      copy: 'Thoughtful details over excess. Every section should feel confident without becoming loud.'
    }
  ],
  journeys: [
    {
      id: '2n',
      label: '2 nights',
      title: 'The first horizon',
      copy:
        'Built for short, high-intent stays: enough time to settle, dine, and carry a sense of place home with you.',
      tags: ['Ideal for first stay', 'Minimal friction'],
      timeline: [
        'Arrival lounge check-in and sunset aperitivo.',
        'Dinner after dusk with a slower tasting format.',
        'Morning breakfast by the horizon and architecture walk.'
      ],
      cta: 'Reserve the two-night stay'
    },
    {
      id: '3n',
      label: '3 nights',
      title: 'The signature rhythm',
      copy:
        'The strongest conversion product for a luxury desert stay: one night to land, one to explore, one to leave well.',
      tags: ['Best balance', 'Core recommendation'],
      timeline: [
        'Arrival lounge, room set-up, and firepit welcome.',
        'A full day of dining, bathing, or private itinerary time.',
        'Slow breakfast, a final horizon hour, and late departure.'
      ],
      cta: 'Reserve the signature rhythm'
    },
    {
      id: '5n',
      label: '5 nights',
      title: 'The slower residency',
      copy:
        'For guests who want the brand world to become their pace: more distance, more quiet, and room for custom planning.',
      tags: ['Longer-stay ready', 'Concierge-led'],
      timeline: [
        'Private arrival planning and room preferences set in advance.',
        'Alternating days of dining, desert time, and slower interior retreat.',
        'Optional buyout-style hosting, event, or extended wellness layers.'
      ],
      cta: 'Enquire about the longer stay'
    }
  ],
  palette: [
    { name: 'Bone', hex: '#F5F2EC' },
    { name: 'Sandstone', hex: '#DCC7AE' },
    { name: 'Terracotta', hex: '#A4472A' },
    { name: 'Sky', hex: '#B9C9D6' },
    { name: 'Charcoal', hex: '#2B2B2B' }
  ],
  tone: [
    'Warm, not overwhelming.',
    'Confident, not loud.',
    'Minimal, not empty.',
    'Real, not precious.'
  ],
  footer: [
    {
      title: 'Stay',
      items: [
        { label: 'Signature suites', href: '#stay' },
        { label: 'Guest rooms', href: '#stay' },
        { label: 'Private buyout', href: '#reserve' }
      ]
    },
    {
      title: 'Discover',
      items: [
        { label: 'Experiences', href: '#experiences' },
        { label: 'Journeys', href: '#journeys' },
        { label: 'Spirit of the place', href: '#spirit' }
      ]
    },
    {
      title: 'Contact',
      items: [
        { label: 'reservations@paloalto.com', href: 'mailto:reservations@paloalto.com' },
        { label: 'Request a stay', href: '#reserve' },
        { label: 'Australia', href: '#top' }
      ]
    }
  ],
  modeAssets: {
    night: {
      hero: {
        src: 'assets/hero-night.webp',
        alt: 'Palo Alto brand poster showing architecture carved into desert rock at dusk'
      },
      intro: {
        src: 'assets/hero-day.webp',
        alt: 'Palo Alto sunrise poster with logo and desert architecture'
      },
      board: {
        src: 'assets/brand-dark.webp',
        alt: 'Palo Alto dark brand world board with typography, palette, and hospitality applications'
      },
      cta: {
        src: 'assets/hero-night.webp',
        alt: 'Palo Alto night poster used as final call to action background'
      }
    },
    sunrise: {
      hero: {
        src: 'assets/hero-day.webp',
        alt: 'Palo Alto sunrise poster showing brand wordmark and desert architecture'
      },
      intro: {
        src: 'assets/brand-light.webp',
        alt: 'Palo Alto light brand guide board with marks, palette, and identity directions'
      },
      board: {
        src: 'assets/brand-light.webp',
        alt: 'Palo Alto light brand guide board with marks, palette, and identity directions'
      },
      cta: {
        src: 'assets/hero-day.webp',
        alt: 'Palo Alto sunrise poster used as final call to action background'
      }
    }
  }
};

const dom = {
  body: document.body,
  desktopNav: document.getElementById('desktopNav'),
  mobileNav: document.getElementById('mobileNav'),
  heroBenefits: document.getElementById('heroBenefits'),
  essenceList: document.getElementById('essenceList'),
  proofGrid: document.getElementById('proofGrid'),
  marqueeTrack: document.getElementById('marqueeTrack'),
  stayTabs: document.getElementById('stayTabs'),
  stayPanel: document.getElementById('stayPanel'),
  experienceTrack: document.getElementById('experienceTrack'),
  principlesGrid: document.getElementById('principlesGrid'),
  journeyButtons: document.getElementById('journeyButtons'),
  journeyPanel: document.getElementById('journeyPanel'),
  paletteGrid: document.getElementById('paletteGrid'),
  toneList: document.getElementById('toneList'),
  footerColumns: document.getElementById('footerColumns'),
  heroPoster: document.getElementById('heroPoster'),
  introBoard: document.getElementById('introBoard'),
  brandBoard: document.getElementById('brandBoard'),
  ctaBackground: document.getElementById('ctaBackground'),
  siteHeader: document.getElementById('siteHeader'),
  sectionRail: document.getElementById('sectionRail'),
  funnelSteps: document.getElementById('funnelSteps'),
  funnelCta: document.getElementById('funnelCta'),
  quickBookingForm: document.getElementById('quickBookingForm'),
  quickArrival: document.getElementById('quickArrival'),
  quickDeparture: document.getElementById('quickDeparture'),
  quickGuests: document.getElementById('quickGuests'),
  quickStayStyle: document.getElementById('quickStayStyle'),
  reserveModal: document.getElementById('reserveModal'),
  modalBackdrop: document.getElementById('modalBackdrop'),
  modalClose: document.getElementById('modalClose'),
  modalSummary: document.getElementById('modalSummary'),
  modalArrival: document.getElementById('modalArrival'),
  modalDeparture: document.getElementById('modalDeparture'),
  modalGuests: document.getElementById('modalGuests'),
  modalStayStyle: document.getElementById('modalStayStyle'),
  reserveForm: document.getElementById('reserveForm'),
  toast: document.getElementById('toast'),
  menuToggle: document.getElementById('menuToggle'),
  drawerClose: document.getElementById('drawerClose'),
  mobileDrawer: document.getElementById('mobileDrawer'),
  experiencePrev: document.getElementById('experiencePrev'),
  experienceNext: document.getElementById('experienceNext')
};

let activeStay = siteData.stays[0].id;
let activeJourney = siteData.journeys[1].id;
let activeMode = localStorage.getItem('paloalto-mode') || 'night';
let activeFunnel = siteData.funnel[0].id;

function renderNav() {
  const navMarkup = siteData.nav
    .map((item) => `<a href="${item.href}">${item.label}</a>`)
    .join('');
  dom.desktopNav.innerHTML = navMarkup;
  dom.mobileNav.innerHTML = navMarkup;
}

function renderHeroBenefits() {
  dom.heroBenefits.innerHTML = siteData.heroBenefits.map((benefit) => `<span>${benefit}</span>`).join('');
}

function renderEssence() {
  dom.essenceList.innerHTML = siteData.essence.map((item) => `<li>${item}</li>`).join('');
}

function renderProofs() {
  dom.proofGrid.innerHTML = siteData.proofs
    .map(
      (item) => `
        <article class="proof-card" data-reveal>
          <strong>${item.label}</strong>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderMarquee() {
  const items = [...siteData.marquee, ...siteData.marquee];
  dom.marqueeTrack.innerHTML = items.map((item) => `<span>${item}</span>`).join('');
}

function renderStayTabs() {
  dom.stayTabs.innerHTML = siteData.stays
    .map(
      (item) => `
        <button
          type="button"
          role="tab"
          aria-selected="${item.id === activeStay}"
          class="${item.id === activeStay ? 'is-active' : ''}"
          data-stay-tab="${item.id}"
        >
          ${item.label}
        </button>
      `
    )
    .join('');

  dom.stayTabs.querySelectorAll('[data-stay-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      activeStay = button.dataset.stayTab;
      renderStayTabs();
      renderStayPanel();
    });
  });
}

function renderStayPanel() {
  const stay = siteData.stays.find((item) => item.id === activeStay);
  if (!stay) return;

  const featuredImage = activeMode === 'sunrise' ? stay.featured.sunriseImage : stay.featured.nightImage;
  dom.stayPanel.innerHTML = `
    <article class="stay-featured" data-reveal>
      <div class="stay-featured__media">
        <img src="${featuredImage}" alt="${stay.featured.alt}" style="object-position: ${stay.featured.position};" />
        <div class="stay-featured__shade"></div>
      </div>

      <div class="stay-featured__content">
        <p class="eyebrow">${stay.featured.eyebrow}</p>
        <h3>${stay.featured.title}</h3>
        <p>${stay.featured.copy}</p>

        <div class="stay-featured__tags">
          ${stay.featured.tags.map((tag) => `<span>${tag}</span>`).join('')}
        </div>

        <div class="hero-actions">
          <button class="button button--solid js-open-reserve" type="button">Reserve this stay</button>
          <a class="button button--ghost" href="#journeys">See journey ideas</a>
        </div>
      </div>
    </article>

    <div class="stay-grid">
      ${stay.cards
        .map(
          (card) => `
            <article class="stay-card" data-reveal>
              <div class="stay-card__media">
                <img src="${card.image}" alt="${card.alt}" />
              </div>
              <div class="stay-card__body">
                <h4>${card.title}</h4>
                <p>${card.copy}</p>
                <div class="stay-featured__tags">
                  ${card.tags.map((tag) => `<span>${tag}</span>`).join('')}
                </div>
              </div>
            </article>
          `
        )
        .join('')}
    </div>
  `;

  bindReserveButtons();
  observeReveals();
}

function renderExperiences() {
  dom.experienceTrack.innerHTML = siteData.experiences
    .map(
      (item) => `
        <article class="experience-card" data-reveal>
          <div class="experience-card__media">
            <img src="${item.image}" alt="${item.alt}" />
            <div class="experience-card__shade"></div>
          </div>
          <div class="experience-card__body">
            <p class="eyebrow">${item.eyebrow}</p>
            <h3>${item.title}</h3>
            <p>${item.copy}</p>
            <div class="experience-card__tags">
              ${item.tags.map((tag) => `<span>${tag}</span>`).join('')}
            </div>
          </div>
        </article>
      `
    )
    .join('');
}

function renderPrinciples() {
  dom.principlesGrid.innerHTML = siteData.principles
    .map(
      (item) => `
        <article class="principle-card" data-reveal>
          <span class="icon-glyph icon-glyph--${item.icon}" aria-hidden="true"></span>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderJourneys() {
  dom.journeyButtons.innerHTML = siteData.journeys
    .map(
      (item) => `
        <button
          type="button"
          role="tab"
          aria-selected="${item.id === activeJourney}"
          class="${item.id === activeJourney ? 'is-active' : ''}"
          data-journey-tab="${item.id}"
        >
          ${item.label}
        </button>
      `
    )
    .join('');

  dom.journeyButtons.querySelectorAll('[data-journey-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      activeJourney = button.dataset.journeyTab;
      renderJourneys();
    });
  });

  const journey = siteData.journeys.find((item) => item.id === activeJourney);
  if (!journey) return;

  dom.journeyPanel.innerHTML = `
    <div class="journey-panel__top">
      <p class="eyebrow">${journey.label}</p>
      <h3>${journey.title}</h3>
      <p>${journey.copy}</p>

      <div class="journey-panel__tags">
        ${journey.tags.map((tag) => `<span>${tag}</span>`).join('')}
      </div>

      <button class="button button--solid js-open-reserve" type="button">${journey.cta}</button>
    </div>

    <ul class="journey-panel__timeline">
      ${journey.timeline.map((step) => `<li>${step}</li>`).join('')}
    </ul>
  `;

  bindReserveButtons();
}

function renderPalette() {
  dom.paletteGrid.innerHTML = siteData.palette
    .map(
      (item) => `
        <div class="palette-swatch">
          <div class="palette-swatch__tile" style="background:${item.hex};"></div>
          <div>
            <strong>${item.name}</strong>
            <span>${item.hex}</span>
          </div>
        </div>
      `
    )
    .join('');
}

function renderTone() {
  dom.toneList.innerHTML = siteData.tone.map((item) => `<li>${item}</li>`).join('');
}

function renderFooter() {
  dom.footerColumns.innerHTML = siteData.footer
    .map(
      (column) => `
        <div class="footer-column">
          <strong>${column.title}</strong>
          ${column.items
            .map((item) =>
              item.href
                ? `<a href="${item.href}">${item.label}</a>`
                : `<span>${item.label}</span>`
            )
            .join('')}
        </div>
      `
    )
    .join('');
}

function setMode(mode) {
  activeMode = mode;
  dom.body.dataset.mode = mode;
  localStorage.setItem('paloalto-mode', mode);

  document.querySelectorAll('[data-mode-target]').forEach((button) => {
    const isActive = button.dataset.modeTarget === mode;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  const assets = siteData.modeAssets[mode];
  dom.heroPoster.src = assets.hero.src;
  dom.heroPoster.alt = assets.hero.alt;
  dom.introBoard.src = assets.intro.src;
  dom.introBoard.alt = assets.intro.alt;
  dom.brandBoard.src = assets.board.src;
  dom.brandBoard.alt = assets.board.alt;
  dom.ctaBackground.src = assets.cta.src;
  dom.ctaBackground.alt = assets.cta.alt;

  renderStayPanel();
}

function bindModeSwitches() {
  document.querySelectorAll('[data-mode-target]').forEach((button) => {
    button.addEventListener('click', () => setMode(button.dataset.modeTarget));
  });
}

function buildSectionRail() {
  const sections = Array.from(document.querySelectorAll('.section-anchor'));
  dom.sectionRail.innerHTML = sections
    .map(
      (section) =>
        `<a href="#${section.id}" data-label="${section.dataset.sectionLabel || section.id}" aria-label="${section.dataset.sectionLabel || section.id}"></a>`
    )
    .join('');

  const railLinks = Array.from(dom.sectionRail.querySelectorAll('a'));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = sections.findIndex((section) => section.id === entry.target.id);
        railLinks.forEach((link, linkIndex) => {
          link.classList.toggle('is-active', linkIndex === index);
        });
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));
}

function buildFunnel() {
  dom.funnelSteps.innerHTML = siteData.funnel
    .map((step) => `<button type="button" class="funnel-step" data-funnel-step="${step.id}">${step.label}</button>`)
    .join('');

  dom.funnelSteps.querySelectorAll('[data-funnel-step]').forEach((button) => {
    button.addEventListener('click', () => {
      const step = siteData.funnel.find((item) => item.id === button.dataset.funnelStep);
      if (!step) return;
      const firstSection = step.sections[0];
      document.getElementById(firstSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const sectionStepMap = new Map();
  siteData.funnel.forEach((step) => {
    step.sections.forEach((sectionId) => sectionStepMap.set(sectionId, step.id));
  });

  const sections = Array.from(document.querySelectorAll('.section-anchor'));
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;

      const nextFunnel = sectionStepMap.get(visible.target.id);
      if (!nextFunnel || nextFunnel === activeFunnel) return;
      activeFunnel = nextFunnel;
      updateFunnelState();
    },
    { threshold: [0.35, 0.55, 0.75] }
  );

  sections.forEach((section) => observer.observe(section));
  updateFunnelState();

  dom.funnelCta.addEventListener('click', (event) => {
    const stepIndex = siteData.funnel.findIndex((step) => step.id === activeFunnel);
    const step = siteData.funnel[stepIndex];
    if (!step) return;

    if (step.id === 'book') {
      event.preventDefault();
      openModal('You are one step away. Confirm dates and guest details to complete your Hilton Ibiza reservation.');
      return;
    }

    const target = document.querySelector(step.ctaTarget);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function updateFunnelState() {
  const currentIndex = siteData.funnel.findIndex((step) => step.id === activeFunnel);
  const step = siteData.funnel[currentIndex];
  if (!step) return;

  dom.funnelSteps.querySelectorAll('[data-funnel-step]').forEach((button, index) => {
    button.classList.toggle('is-active', index === currentIndex);
    button.classList.toggle('is-complete', index < currentIndex);
  });

  dom.funnelCta.textContent = step.ctaLabel;
  dom.funnelCta.setAttribute('href', step.ctaTarget);
}

function observeReveals() {
  const revealItems = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => {
    if (!item.classList.contains('is-visible')) {
      revealObserver.observe(item);
    }
  });
}

function initHeader() {
  const onScroll = () => {
    dom.siteHeader.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function setDefaultDates() {
  const today = new Date();
  const arrival = new Date(today);
  arrival.setDate(arrival.getDate() + 14);
  const departure = new Date(arrival);
  departure.setDate(departure.getDate() + 3);

  const toInput = (value) => value.toISOString().split('T')[0];

  [dom.quickArrival, dom.modalArrival].forEach((input) => {
    input.min = toInput(today);
    input.value = toInput(arrival);
  });

  [dom.quickDeparture, dom.modalDeparture].forEach((input) => {
    input.min = toInput(arrival);
    input.value = toInput(departure);
  });

  dom.quickArrival.addEventListener('change', () => {
    dom.quickDeparture.min = dom.quickArrival.value;
    if (dom.quickDeparture.value < dom.quickArrival.value) {
      dom.quickDeparture.value = dom.quickArrival.value;
    }
  });

  dom.modalArrival.addEventListener('change', () => {
    dom.modalDeparture.min = dom.modalArrival.value;
    if (dom.modalDeparture.value < dom.modalArrival.value) {
      dom.modalDeparture.value = dom.modalArrival.value;
    }
  });
}

function openModal(summary) {
  dom.reserveModal.hidden = false;
  document.body.style.overflow = 'hidden';

  if (summary) {
    dom.modalSummary.textContent = summary;
  }
}

function closeModal() {
  dom.reserveModal.hidden = true;
  document.body.style.overflow = '';
}

function bindReserveButtons() {
  document.querySelectorAll('.js-open-reserve').forEach((button) => {
    if (button.dataset.bound) return;
    button.dataset.bound = 'true';

    button.addEventListener('click', () => {
      const summary = 'Share your preferred dates and a few details. In a live build, this would hand off to your reservation engine or CRM.';
      openModal(summary);
    });
  });
}

function initQuickBooking() {
  dom.quickBookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    dom.modalArrival.value = dom.quickArrival.value;
    dom.modalDeparture.value = dom.quickDeparture.value;
    dom.modalGuests.value = dom.quickGuests.value;
    dom.modalStayStyle.value = dom.quickStayStyle.value;

    const summary = `Requesting ${dom.quickStayStyle.value.toLowerCase()} for ${dom.quickGuests.value.toLowerCase()}, arriving ${formatDate(
      dom.quickArrival.value
    )} and departing ${formatDate(dom.quickDeparture.value)}.`;
    openModal(summary);
  });
}

function initModal() {
  dom.modalBackdrop.addEventListener('click', closeModal);
  dom.modalClose.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      closeDrawer();
    }
  });

  dom.reserveForm.addEventListener('submit', (event) => {
    event.preventDefault();
    closeModal();
    showToast('Reservation request sent. In a live build this would connect to your CRM or booking engine.');
    dom.reserveForm.reset();
    setDefaultDates();
  });
}

function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add('is-visible');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    dom.toast.classList.remove('is-visible');
  }, 3600);
}

function initDrawer() {
  dom.menuToggle.addEventListener('click', () => {
    const expanded = dom.menuToggle.getAttribute('aria-expanded') === 'true';
    if (expanded) {
      closeDrawer();
      return;
    }
    dom.mobileDrawer.classList.add('is-open');
    dom.mobileDrawer.setAttribute('aria-hidden', 'false');
    dom.menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });

  dom.drawerClose.addEventListener('click', closeDrawer);

  dom.mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

function closeDrawer() {
  dom.mobileDrawer.classList.remove('is-open');
  dom.mobileDrawer.setAttribute('aria-hidden', 'true');
  dom.menuToggle.setAttribute('aria-expanded', 'false');
  if (dom.reserveModal.hidden) {
    document.body.style.overflow = '';
  }
}

function initExperienceCarousel() {
  const amount = () => Math.min(dom.experienceTrack.clientWidth * 0.86, 420);

  dom.experiencePrev.addEventListener('click', () => {
    dom.experienceTrack.scrollBy({ left: -amount(), behavior: 'smooth' });
  });

  dom.experienceNext.addEventListener('click', () => {
    dom.experienceTrack.scrollBy({ left: amount(), behavior: 'smooth' });
  });
}

function formatDate(value) {
  if (!value) return 'your selected date';
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric'
  });
}

function init() {
  renderNav();
  renderHeroBenefits();
  renderEssence();
  renderProofs();
  renderMarquee();
  renderStayTabs();
  renderStayPanel();
  renderExperiences();
  renderPrinciples();
  renderJourneys();
  renderPalette();
  renderTone();
  renderFooter();
  bindModeSwitches();
  bindReserveButtons();
  buildSectionRail();
  buildFunnel();
  observeReveals();
  initHeader();
  setDefaultDates();
  initQuickBooking();
  initModal();
  initDrawer();
  initExperienceCarousel();
  setMode(activeMode);
}

init();
