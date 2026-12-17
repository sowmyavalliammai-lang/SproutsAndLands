(() => {
  'use strict';

  /* ========================================================================
     DATA DEFINITIONS
     ======================================================================== */
  const PROMO_SCENES = [
    {
      src: 'assets/promo/frame-2.jpg',
      badge: 'Scene 1 of 4 · Giant Sprout Hills',
      caption: 'Explore rolling meadows together as tiny shoots grow into towering landmarks across the valley.'
    },
    {
      src: 'assets/promo/frame-1.jpg',
      badge: 'Scene 2 of 4 · Golden Hour Garden',
      caption: 'Water glowing seedlings, carry woven baskets of luminous bulbs, and tend raised garden beds by streamlight.'
    },
    {
      src: 'assets/promo/frame-3.jpg',
      badge: 'Scene 3 of 4 · Starry Lantern Oak',
      caption: 'Gather beneath the ancient oak tree as fireflies drift past warm lanterns and glowing twilight sprouts.'
    },
    {
      src: 'assets/promo/frame-4.jpg',
      badge: 'Scene 4 of 4 · Windmill Valley Road',
      caption: 'Pack your explorer bag and set out down sunlit dirt trails past cozy cottages and turning valley windmills.'
    }
  ];

  const CHARACTERS = {
    lily: {
      name: 'Lily',
      colorLabel: 'Pink Companion',
      tagClass: 'tag-lily',
      subtitle: 'The Gentle Seedling Nurturer',
      description:
        'With her pastel pink coat, hot-pink collar, and golden bell, Lily has a special touch for waking sleepy seedlings. Wherever she carries her watering can, tender green shoots unfurl toward the morning sun.',
      tool: 'Silver Watering Can',
      sprout: 'Blossom Dew Shoot',
      hour: 'Golden Hour Morning',
      quotes: [
        'A little water helps every sprout shine!',
        'Look! Two tiny leaves just opened!',
        'Let us check the raised beds by the brook.'
      ]
    },
    bob: {
      name: 'Bob',
      colorLabel: 'Light Blue Companion',
      tagClass: 'tag-bob',
      subtitle: 'The Cheerful Stream Harvester',
      description:
        'Sporting a crisp azure collar and bright golden bell, Bob loves gathering glowing blue bulbs in woven baskets and ferrying fresh water from mountain streams to new nursery plots.',
      tool: 'Woven Harvest Basket',
      sprout: 'Skywater Bulb',
      hour: 'Breezy Midday',
      quotes: [
        'Fresh water straight from the hillside stream!',
        'I saved room in my basket for extra bulbs!',
        'New plots are ready whenever you are!'
      ]
    },
    bat: {
      name: 'Bat',
      colorLabel: 'Black Companion',
      tagClass: 'tag-bat',
      subtitle: 'The Quiet Twilight Keeper',
      description:
        'Cloaked in velvety charcoal fur with luminous starry eyes and an indigo collar, Bat watches over moonlit mushroom rings, catches drifting Star Spores, and naps beside warm rain barrels.',
      tool: 'Twilight Spore Scoop',
      sprout: 'Moonlit Mushroom',
      hour: 'Crescent Twilight',
      quotes: [
        'The mushrooms glow brightest after sundown.',
        'Listen... fireflies are waking up!',
        'Collected three more Star Spores for the grove.'
      ]
    },
    honey: {
      name: 'Honey',
      colorLabel: 'Yellow Companion',
      tagClass: 'tag-honey',
      subtitle: 'The Energetic Trail Gardener',
      description:
        'Warm golden fur and an amber collar make Honey easy to spot from across the hills. Always first with a garden trowel or walking stick, Honey breaks soft soil for rare Sun Sprouts.',
      tool: 'Oak-Handle Trowel',
      sprout: 'Rare Sun Sprout',
      hour: 'Sunny Afternoon',
      quotes: [
        'Soil is soft and ready for Sun Sprouts!',
        'Found a shortcut past the valley windmill!',
        'Digging makes every meadow feel like home!'
      ]
    },
    twinkle: {
      name: 'Twinkle',
      colorLabel: 'Rainbow Companion',
      tagClass: 'tag-twinkle',
      subtitle: 'The Prism Lantern Guide',
      description:
        'Shimmering with every hue from coral sunrise to twilight violet, Twinkle hangs warm lanterns along forest trails and leads community harvests when rare cyan sprouts bloom.',
      tool: 'Prism Meadow Lantern',
      sprout: 'Rainbow Prism Sprout',
      hour: 'Dawn & Dusk',
      quotes: [
        'Every color belongs in this peaceful valley!',
        'Follow my lantern light to the secret clearing!',
        'Together our sprouts light up the whole land!'
      ]
    }
  };

  const ENVIRONMENTS = [
    {
      src: 'assets/environments/env-1.jpg',
      title: 'Sunlit Terraced Meadow',
      mood: 'Daytime · Breeze & Brook',
      desc: 'Terraced wildflower slopes, stone retaining walls, and a cool hillside stream wind past an ancient lantern-hung tree. Wheelbarrows and wooden fences mark your very first garden clearing.',
      highlights: ['Winding Dirt Trails', 'Lantern Tree', 'Wild Mushrooms', 'Clear Mountain Brook']
    },
    {
      src: 'assets/environments/env-2.jpg',
      mood: 'Twilight · Bioluminescent Grove',
      title: 'Moonlit Enchanted Clearing',
      desc: 'Beneath a crescent moon, rope bridges sway between towering canopy trees above terraced raised beds, curly magical sprouts, and shimmering blue and gold mushrooms.',
      highlights: ['Canopy Rope Bridges', 'Hollow Oak Paths', 'Bioluminescent Fungi', 'Curly Moon Sprouts']
    },
    {
      src: 'assets/environments/env-3.jpg',
      mood: 'Morning · Sunlit Valley',
      title: 'Golden Harvest Valley',
      desc: 'A bustling agricultural valley filled with neat terraced crop rows, stone garden sheds, wooden waterwheel footbridges, and hilltop windmills turning gently in the breeze.',
      highlights: ['Terraced Crop Beds', 'Waterwheel Bridges', 'Garden Shed', 'Hilltop Windmills']
    },
    {
      src: 'assets/environments/env-4.jpg',
      mood: 'Dusk · Calm Waters',
      title: 'Twilight Lakeside Haven',
      desc: 'A serene misty lake fed by a distant mountain waterfall, complete with a moored wooden rowboat, weathered pier bench, and a weeping willow islet draped in warm lanterns.',
      highlights: ['Weeping Willow Islet', 'Moored Rowboat', 'Mountain Waterfall', 'Drifting Fireflies']
    }
  ];

  const GAMEPLAY_ITEMS = [
    {
      src: 'assets/gameplay/gameplay-1.jpg',
      kicker: 'Gameplay 1 of 4 · Lv. 4 Lily',
      title: 'Tend & Water Seedlings',
      caption: 'Guide Lily and Bob across raised garden beds to complete "Quest: Sprout 3 Seedlings (2/3)" with classic hotbar tools, leaf energy meter, and Tap to Water prompts.'
    },
    {
      src: 'assets/gameplay/gameplay-2.jpg',
      kicker: 'Gameplay 2 of 4 · Lv. 6 Honey',
      title: 'Seed Selection & Rare Blooms',
      caption: 'While Bat rests beside the rain barrel, Honey prepares soil for planting using the cozy SEED SELECT drawer featuring Green Sprouts, Rare Sun Sprouts, and Epic Moon Blooms.'
    },
    {
      src: 'assets/gameplay/gameplay-3.jpg',
      kicker: 'Gameplay 3 of 4 · Lv. 8 Twinkle',
      title: 'Twilight Gathering Event',
      caption: 'Join Twinkle and Bat under starlit skies to harvest giant glowing cyan sprouts together, earn +10 Star Spores, and advance community grove milestones.'
    },
    {
      src: 'assets/gameplay/gameplay-4.jpg',
      kicker: 'Gameplay 4 of 4 · Lv. 10 Bob',
      title: 'Construction & Land Decoration',
      caption: 'Unlock new meadow plots and use the Construction & Decorate drawer to place Sprout Nurseries, Garden Wells, Stone Paths, and Wooden Benches.'
    }
  ];

  const UI_KIT_ITEMS = [
    {
      src: 'assets/ui/icons-reference.jpg',
      kicker: 'Official UI Kit · 1 of 2',
      title: 'UI Elements & Pixel Icon Set',
      caption: 'Wood-and-parchment HUD bars, hanging quest boards, seed selectors, construction tabs, and 18 hand-crafted pixel inventory icons.'
    },
    {
      src: 'assets/ui/empty-frames.jpg',
      kicker: 'Official UI Kit · 2 of 2',
      title: 'Empty UI Frames & Inventory Slots',
      caption: 'Leaf-trimmed wooden inventory grids, speech bubbles, dialogue signs, and circular avatar frames from the official asset kit.'
    }
  ];

  const STORAGE_KEY = 'sproutsAndLands_bookings';

  /* ========================================================================
     UTILITIES
     ======================================================================== */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     MOBILE NAVIGATION
     ======================================================================== */
  function initNav() {
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');
    if (!toggle || !menu) return;

    const closeMenu = () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    $$('a', menu).forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ========================================================================
     HERO SCENE SWITCHER & ABOUT PROMO VIEWER
     ======================================================================== */
  function initHeroAndAbout() {
    const heroBgs = $$('[data-hero-bg]');
    const sceneDots = $$('[data-scene]');
    let heroIndex = 0;
    let heroAutoTimer = null;

    function setHeroScene(idx) {
      heroIndex = idx;
      heroBgs.forEach((img, i) => img.classList.toggle('active', i === idx));
      sceneDots.forEach((btn, i) => btn.classList.toggle('active', i === idx));
    }

    sceneDots.forEach((btn) => {
      btn.addEventListener('click', () => {
        setHeroScene(Number(btn.dataset.scene));
        restartHeroCycle();
      });
    });

    function restartHeroCycle() {
      clearInterval(heroAutoTimer);
      heroAutoTimer = setInterval(() => {
        setHeroScene((heroIndex + 1) % heroBgs.length);
      }, 6500);
    }
    restartHeroCycle();

    // About section Promo Storyboard
    const promoImg = $('#about-promo-img');
    const promoBadge = $('#about-promo-badge');
    const promoCaption = $('#about-promo-caption');
    const promoThumbs = $$('[data-promo]');

    promoThumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const idx = Number(thumb.dataset.promo);
        const item = PROMO_SCENES[idx];
        if (!item) return;
        promoImg.src = item.src;
        promoBadge.textContent = item.badge;
        promoCaption.textContent = item.caption;
        promoThumbs.forEach((t, i) => {
          t.classList.toggle('active', i === idx);
          t.setAttribute('aria-selected', String(i === idx));
        });
      });
    });
  }

  /* ========================================================================
     INTERACTIVE COMPANION SHOWCASE (POSE + WALK + MEADOW INTERACTION)
     ======================================================================== */
  function initCompanions() {
    const charCards = $$('[data-char]');
    const poseButtons = $$('[data-pose]');
    const playground = $('#meadow-playground');
    const actor = $('#companion-actor');
    const spriteImg = $('#stage-sprite-img');
    const speechEl = $('#companion-speech');
    const fxLayer = $('#stage-fx-layer');
    const autoWalkBtn = $('#btn-auto-walk');
    const autoWalkLabel = $('#auto-walk-label');
    const waterBtn = $('#btn-water-sprout');
    const cheerBtn = $('#btn-cheer');
    const toggleTimeBtn = $('#toggle-stage-time');
    const timeLabel = $('#stage-time-label');

    // Bio elements
    const bioColorTag = $('#bio-color-tag');
    const bioName = $('#bio-name');
    const bioSubtitle = $('#bio-subtitle');
    const bioDesc = $('#bio-description');
    const bioTool = $('#bio-tool');
    const bioSprout = $('#bio-sprout');
    const bioHour = $('#bio-hour');
    const bioSheetImg = $('#bio-sheet-img');

    let currentChar = 'lily';
    let currentPose = 'front';
    let actorX = 50; // percentage 12..88
    let walkTimer = null;
    let isPatrolling = false;
    let patrolDir = 1;
    let walkFrameToggle = false;
    let quoteIndex = 0;

    function updateSprite() {
      spriteImg.src = `assets/characters/${currentChar}-${currentPose}.png`;
      spriteImg.alt = `${CHARACTERS[currentChar].name} (${currentPose} view)`;
    }

    function selectPose(pose) {
      currentPose = pose;
      poseButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.pose === pose));
      updateSprite();
    }

    function sayQuote(customText) {
      const charData = CHARACTERS[currentChar];
      if (customText) {
        speechEl.textContent = customText;
      } else {
        speechEl.textContent = charData.quotes[quoteIndex % charData.quotes.length];
        quoteIndex++;
      }
    }

    function spawnFx(xPercent, yPercent, type = 'sprout') {
      const el = document.createElement('div');
      el.className = 'fx-pop';
      el.style.left = `${xPercent}%`;
      el.style.top = `${yPercent}%`;

      const icons = {
        sprout: 'assets/ui/icons/green-sprout.png',
        rainbow: 'assets/ui/icons/rainbow-sprout.png',
        water: 'assets/ui/icons/droplet.png',
        star: 'assets/ui/icons/star.png'
      };

      if (icons[type]) {
        const img = document.createElement('img');
        img.src = icons[type];
        img.alt = '';
        el.appendChild(img);
      } else {
        el.textContent = type;
      }

      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 1250);
    }

    function selectCharacter(charId) {
      if (!CHARACTERS[charId]) return;
      currentChar = charId;
      const data = CHARACTERS[charId];

      charCards.forEach((card) => {
        const active = card.dataset.char === charId;
        card.classList.toggle('active', active);
        card.setAttribute('aria-selected', String(active));
      });

      bioColorTag.className = `char-color-tag ${data.tagClass}`;
      bioColorTag.textContent = data.colorLabel;
      bioName.textContent = data.name;
      bioSubtitle.textContent = data.subtitle;
      bioDesc.textContent = data.description;
      bioTool.textContent = data.tool;
      bioSprout.textContent = data.sprout;
      bioHour.textContent = data.hour;
      bioSheetImg.src = `assets/characters/${charId}-sheet.png`;
      bioSheetImg.alt = `${data.name} 3-pose sprite sheet`;

      updateSprite();
      sayQuote(data.quotes[0]);
      spawnFx(actorX, 42, charId === 'twinkle' ? 'rainbow' : 'sprout');
    }

    function moveActorTo(targetPercent, fxType = 'sprout') {
      const clamped = Math.max(12, Math.min(88, targetPercent));
      const goingLeft = clamped < actorX;
      actor.classList.toggle('flipped', goingLeft);
      actor.classList.add('stepping');

      const prevPose = currentPose;
      if (!isPatrolling) {
        spriteImg.src = `assets/characters/${currentChar}-walk.png`;
      }

      actorX = clamped;
      actor.style.left = `${actorX}%`;
      spawnFx(actorX, 66, fxType);

      setTimeout(() => {
        actor.classList.remove('stepping');
        if (!isPatrolling) {
          spriteImg.src = `assets/characters/${currentChar}-${prevPose}.png`;
        }
      }, 650);
    }

    function stopPatrol() {
      isPatrolling = false;
      clearInterval(walkTimer);
      walkTimer = null;
      actor.classList.remove('stepping');
      autoWalkBtn.classList.remove('active');
      autoWalkBtn.setAttribute('aria-pressed', 'false');
      autoWalkLabel.textContent = 'Start Patrol Walk';
      selectPose('front');
    }

    function startPatrol() {
      isPatrolling = true;
      autoWalkBtn.classList.add('active');
      autoWalkBtn.setAttribute('aria-pressed', 'true');
      autoWalkLabel.textContent = 'Pause Patrol';
      actor.classList.add('stepping');

      walkTimer = setInterval(() => {
        actorX += patrolDir * 6.5;
        if (actorX >= 86) {
          actorX = 86;
          patrolDir = -1;
        } else if (actorX <= 14) {
          actorX = 14;
          patrolDir = 1;
        }
        actor.classList.toggle('flipped', patrolDir < 0);
        actor.style.left = `${actorX}%`;

        walkFrameToggle = !walkFrameToggle;
        currentPose = walkFrameToggle ? 'walk' : 'side';
        poseButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.pose === currentPose));
        updateSprite();

        if (Math.random() < 0.32) {
          spawnFx(actorX, 68, currentChar === 'twinkle' ? 'star' : 'sprout');
        }
      }, 420);
    }

    charCards.forEach((card) => {
      card.addEventListener('click', () => selectCharacter(card.dataset.char));
    });

    poseButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isPatrolling) stopPatrol();
        selectPose(btn.dataset.pose);
      });
    });

    autoWalkBtn.addEventListener('click', () => {
      if (isPatrolling) {
        stopPatrol();
      } else {
        startPatrol();
        sayQuote('Out for a peaceful meadow stroll!');
      }
    });

    playground.addEventListener('click', (e) => {
      const rect = playground.getBoundingClientRect();
      const clickX = ((e.clientX - rect.left) / rect.width) * 100;
      if (e.target.closest('#companion-actor')) {
        actor.classList.remove('bouncing');
        void actor.offsetWidth;
        actor.classList.add('bouncing');
        sayQuote();
        spawnFx(actorX, 34, 'star');
        return;
      }
      moveActorTo(clickX, 'sprout');
      sayQuote();
    });

    playground.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveActorTo(actorX - 9, 'sprout');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveActorTo(actorX + 9, 'sprout');
      } else if (e.key === ' ') {
        e.preventDefault();
        cheerBtn.click();
      }
    });

    waterBtn.addEventListener('click', () => {
      sayQuote('Watering glowing seedlings!');
      spawnFx(actorX - 6, 48, 'water');
      setTimeout(() => spawnFx(actorX + 6, 54, 'water'), 140);
      setTimeout(() => spawnFx(actorX, 62, 'rainbow'), 320);
    });

    cheerBtn.addEventListener('click', () => {
      actor.classList.remove('bouncing');
      void actor.offsetWidth;
      actor.classList.add('bouncing');
      sayQuote();
      spawnFx(actorX - 8, 36, 'star');
      spawnFx(actorX + 8, 36, 'sprout');
    });

    toggleTimeBtn.addEventListener('click', () => {
      const isTwilight = playground.classList.toggle('twilight-mode');
      playground.classList.toggle('day-mode', !isTwilight);
      timeLabel.textContent = isTwilight ? 'Switch to Morning' : 'Switch to Twilight';
      sayQuote(isTwilight ? 'Lanterns lit! Twilight sprouts are glowing.' : 'Morning sun warms the hills!');
      spawnFx(actorX, 35, isTwilight ? 'star' : 'sprout');
    });
  }

  /* ========================================================================
     TOOLKIT HOVER GUIDE & ENVIRONMENTS
     ======================================================================== */
  function initFeaturesAndEnvironments() {
    const toolItems = $$('.toolkit-item');
    const tooltip = $('#toolkit-tooltip');

    toolItems.forEach((btn) => {
      const updateTip = () => {
        toolItems.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        tooltip.innerHTML = `<strong>${escapeHtml(btn.dataset.itemTitle)}:</strong> ${escapeHtml(btn.dataset.itemDesc)}`;
      };
      btn.addEventListener('mouseenter', updateTip);
      btn.addEventListener('focus', updateTip);
      btn.addEventListener('click', updateTip);
    });

    // Environments Switcher
    const envTabs = $$('.env-tab');
    const envMiniCards = $$('.env-mini-card');
    const envImg = $('#env-main-img');
    const envTitle = $('#env-title');
    const envMood = $('#env-mood-badge');
    const envIndex = $('#env-index-label');
    const envDesc = $('#env-desc');
    const envHighlights = $('#env-highlights');
    let currentEnv = 0;

    function selectEnv(idx) {
      currentEnv = idx;
      const item = ENVIRONMENTS[idx];
      if (!item) return;

      envImg.src = item.src;
      envImg.alt = item.title;
      envTitle.textContent = item.title;
      envMood.textContent = item.mood;
      envIndex.textContent = `Environment 0${idx + 1} / 04`;
      envDesc.textContent = item.desc;
      envHighlights.innerHTML = item.highlights.map((h) => `<span>${escapeHtml(h)}</span>`).join('');

      envTabs.forEach((t, i) => {
        t.classList.toggle('active', i === idx);
        t.setAttribute('aria-selected', String(i === idx));
      });
      envMiniCards.forEach((c, i) => c.classList.toggle('active', i === idx));
    }

    envTabs.forEach((t) => t.addEventListener('click', () => selectEnv(Number(t.dataset.env))));
    envMiniCards.forEach((c) => c.addEventListener('click', () => selectEnv(Number(c.dataset.env))));

    // Expose current env index for Lightbox zoom
    $('#env-zoom-btn').addEventListener('click', () => {
      openLightbox(
        ENVIRONMENTS.map((e, i) => ({
          src: e.src,
          kicker: `Biome 0${i + 1} of 04 · ${e.mood}`,
          title: e.title,
          caption: e.desc
        })),
        currentEnv
      );
    });
  }

  /* ========================================================================
     LIGHTBOX (GAMEPLAY GALLERY, ENVIRONMENTS, OFFICIAL UI KIT)
     ======================================================================== */
  let lightboxItems = [];
  let lightboxIdx = 0;

  function renderLightbox() {
    const item = lightboxItems[lightboxIdx];
    if (!item) return;
    $('#lightbox-img').src = item.src;
    $('#lightbox-img').alt = item.title;
    $('#lightbox-kicker').textContent = item.kicker;
    $('#lightbox-title').textContent = item.title;
    $('#lightbox-caption').textContent = item.caption;
    $('#lightbox-counter').textContent = `${lightboxIdx + 1} / ${lightboxItems.length}`;
  }

  function openLightbox(items, startIndex = 0) {
    lightboxItems = items;
    lightboxIdx = startIndex;
    renderLightbox();
    $('#lightbox-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    $('#lightbox-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function initGalleryAndLightbox() {
    const cards = $$('.gameplay-card');
    cards.forEach((card) => {
      const open = () => openLightbox(GAMEPLAY_ITEMS, Number(card.dataset.galleryIndex));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    const uiSheetBtn = $('#open-ui-sheet-btn');
    if (uiSheetBtn) {
      uiSheetBtn.addEventListener('click', () => openLightbox(UI_KIT_ITEMS, 0));
    }

    $('#lightbox-close').addEventListener('click', closeLightbox);
    $('#lightbox-backdrop').addEventListener('click', closeLightbox);
    $('#lightbox-prev').addEventListener('click', () => {
      lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightbox();
    });
    $('#lightbox-next').addEventListener('click', () => {
      lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
      renderLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if ($('#lightbox-modal').classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') $('#lightbox-prev').click();
      if (e.key === 'ArrowRight') $('#lightbox-next').click();
    });
  }

  /* ========================================================================
     PRE-BOOKING SYSTEM (VALIDATION + UNIQUE ID + LOCALSTORAGE + LOOKUP)
     ======================================================================== */
  function readBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function generateUniqueBookingId(existing) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let candidate = '';
    do {
      let code = '';
      for (let i = 0; i < 6; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
      }
      candidate = `SPL-2027-${code}`;
    } while (existing.some((b) => b.bookingId.toUpperCase() === candidate));
    return candidate;
  }

  function renderSummaryList(record) {
    return `
      <div class="summary-row"><dt>Player Name</dt><dd>${escapeHtml(record.fullName)}</dd></div>
      <div class="summary-row"><dt>Email Address</dt><dd>${escapeHtml(record.email)}</dd></div>
      <div class="summary-row"><dt>Platform</dt><dd>${escapeHtml(record.platform)}</dd></div>
      <div class="summary-row"><dt>Price</dt><dd>${escapeHtml(record.price)} (Single Player)</dd></div>
      <div class="summary-row"><dt>Release</dt><dd>24 Feb 2027 · 3:30 PM IST</dd></div>
      <div class="summary-row"><dt>Booked On</dt><dd>${escapeHtml(new Date(record.createdAt).toLocaleString())}</dd></div>
    `;
  }

  function initPrebooking() {
    const form = $('#prebook-form');
    const nameInput = $('#booking-name');
    const emailInput = $('#booking-email');
    const errName = $('#err-name');
    const errEmail = $('#err-email');
    const errPlatform = $('#err-platform');

    const confirmationBox = $('#booking-confirmation');
    const confirmIdEl = $('#confirm-booking-id');
    const confirmSummary = $('#confirm-summary');
    const copyBtn = $('#copy-booking-id');
    const copyFeedback = $('#copy-feedback');
    const bookAnotherBtn = $('#book-another-btn');

    const lookupForm = $('#lookup-form');
    const lookupInput = $('#lookup-id-input');
    const errLookup = $('#err-lookup');
    const lookupResult = $('#lookup-result');
    const savedTray = $('#saved-bookings-tray');
    const savedChips = $('#saved-id-chips');
    const clearBtn = $('#clear-bookings-btn');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function refreshSavedTray() {
      const bookings = readBookings();
      if (bookings.length === 0) {
        savedTray.classList.add('hidden');
        savedChips.innerHTML = '';
        return;
      }
      savedTray.classList.remove('hidden');
      savedChips.innerHTML = bookings
        .slice()
        .reverse()
        .map(
          (b) => `<button type="button" class="id-chip-btn" data-id="${escapeHtml(b.bookingId)}">${escapeHtml(b.bookingId)}</button>`
        )
        .join('');

      $$('.id-chip-btn', savedChips).forEach((chip) => {
        chip.addEventListener('click', () => {
          lookupInput.value = chip.dataset.id;
          performLookup(chip.dataset.id);
        });
      });
    }

    function performLookup(queryId) {
      const cleanId = queryId.trim().toUpperCase();
      errLookup.textContent = '';

      if (!cleanId) {
        errLookup.textContent = 'Please enter your Booking ID (e.g. SPL-2027-XXXXXX).';
        return;
      }

      const bookings = readBookings();
      const match = bookings.find((b) => b.bookingId.toUpperCase() === cleanId);

      if (!match) {
        lookupResult.innerHTML = `
          <div class="lookup-not-found">
            <p>No pre-booking found in this browser for <strong>${escapeHtml(cleanId)}</strong>. Check the ID or note that bookings are stored per browser and device.</p>
          </div>
        `;
        return;
      }

      lookupResult.innerHTML = `
        <div class="lookup-card">
          <div class="lookup-card-head">
            <code class="found-id-code">${escapeHtml(match.bookingId)}</code>
            <span class="pixel-badge badge-moss">Confirmed · Free</span>
          </div>
          <dl class="booking-summary-list">${renderSummaryList(match)}</dl>
        </div>
      `;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const fullName = nameInput.value.trim();
      const email = emailInput.value.trim();
      const selectedPlatform = $('input[name="platform"]:checked', form);

      errName.textContent = '';
      errEmail.textContent = '';
      errPlatform.textContent = '';
      nameInput.classList.remove('invalid');
      emailInput.classList.remove('invalid');

      if (fullName.length < 2) {
        errName.textContent = 'Please enter your full name (at least 2 characters).';
        nameInput.classList.add('invalid');
        isValid = false;
      }

      if (!email || !emailRegex.test(email)) {
        errEmail.textContent = 'Please enter a valid email address (e.g. name@example.com).';
        emailInput.classList.add('invalid');
        isValid = false;
      }

      if (!selectedPlatform) {
        errPlatform.textContent = 'Please select your preferred platform (Steam or Epic Games Store).';
        isValid = false;
      }

      if (!isValid) return;

      const bookings = readBookings();
      const bookingId = generateUniqueBookingId(bookings);
      const record = {
        bookingId,
        fullName,
        email,
        platform: selectedPlatform.value,
        price: 'Free',
        createdAt: new Date().toISOString()
      };

      bookings.push(record);
      saveBookings(bookings);

      confirmIdEl.textContent = bookingId;
      confirmSummary.innerHTML = renderSummaryList(record);
      copyFeedback.textContent = '';

      form.classList.add('hidden');
      confirmationBox.classList.remove('hidden');

      // Populate lookup input and display immediately so visitors see persistence
      lookupInput.value = bookingId;
      performLookup(bookingId);
      refreshSavedTray();
      showToast(`Booking confirmed! ID: ${bookingId}`);
    });

    copyBtn.addEventListener('click', async () => {
      const idText = confirmIdEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(idText);
        copyFeedback.textContent = 'Booking ID copied to clipboard!';
      } catch {
        copyFeedback.textContent = `Reference ID: ${idText}`;
      }
    });

    bookAnotherBtn.addEventListener('click', () => {
      form.reset();
      errName.textContent = '';
      errEmail.textContent = '';
      errPlatform.textContent = '';
      confirmationBox.classList.add('hidden');
      form.classList.remove('hidden');
      nameInput.focus();
    });

    lookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      performLookup(lookupInput.value);
    });

    clearBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      refreshSavedTray();
      lookupResult.innerHTML = `
        <div class="lookup-empty">
          <img src="assets/ui/icons/lantern.png" alt="" class="pixel-art" aria-hidden="true" />
          <p>Local booking records cleared from this browser.</p>
        </div>
      `;
      showToast('Local browser booking records cleared.');
    });

    // On page load, restore saved booking chips and latest booking preview if present
    refreshSavedTray();
    const existing = readBookings();
    if (existing.length > 0) {
      const latest = existing[existing.length - 1];
      lookupInput.value = latest.bookingId;
      performLookup(latest.bookingId);
    }
  }

  /* ========================================================================
     RELEASE COUNTDOWN & FOOTER SOCIAL NOTICES
     ======================================================================== */
  function initCountdownAndSocial() {
    // 24 February 2027, 3:30 PM IST (+05:30)
    const releaseTarget = new Date('2027-02-24T15:30:00+05:30').getTime();

    function updateCountdown() {
      const diff = Math.max(0, releaseTarget - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      $('#cd-days').textContent = String(days);
      $('#cd-hours').textContent = String(hours).padStart(2, '0');
      $('#cd-mins').textContent = String(mins).padStart(2, '0');
      $('#cd-secs').textContent = String(secs).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    $$('.social-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast(`${btn.dataset.social}: Coming ahead of the 24 Feb 2027 launch!`);
      });
    });
  }

  /* ========================================================================
     AMBIENT FIREFLY / SPORE CANVAS
     ======================================================================== */
  function initParticles() {
    const canvas = $('#ambient-particles');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const motes = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.18 - Math.random() * 0.28,
      alpha: 0.25 + Math.random() * 0.45
    }));

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        ctx.fillStyle = `rgba(247, 235, 170, ${m.alpha})`;
        ctx.fillRect(Math.round(m.x), Math.round(m.y), Math.ceil(m.r * 2), Math.ceil(m.r * 2));
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     BOOT
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initHeroAndAbout();
    initCompanions();
    initFeaturesAndEnvironments();
    initGalleryAndLightbox();
    initPrebooking();
    initCountdownAndSocial();
    initParticles();
  });
})();
