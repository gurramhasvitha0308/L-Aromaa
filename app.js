/* ==========================================================================
   MENU DATABASE
   ========================================================================== */
const MENU_DATA = {
  "hot-coffee": [
    { id: "espresso", name: "Artisanal Espresso", price: 150, desc: "A concentrated, bold double shot pulled from our signature micro-lot house blend.", img: "espresso_cup.png" },
    { id: "doppio", name: "Doppio Espresso", price: 180, desc: "Double shot of rich espresso with a thick golden-caramel crema.", img: "espresso_cup.png" },
    { id: "americano", name: "Classic Americano", price: 190, desc: "Double shot espresso diluted with hot, purified water to create a clean profile.", img: "espresso_cup.png" },
    { id: "cappuccino", name: "Velvet Cappuccino", price: 220, desc: "Equal parts espresso, steamed milk, and dense micro-foam dusting of organic cocoa.", img: "espresso_cup.png" },
    { id: "hot-latte", name: "Golden Caramel Latte", price: 250, desc: "Steamed milk, double espresso, home-crafted caramel syrup, and detailed latte art.", img: "espresso_cup.png", steam: "high" },
    { id: "flat-white", name: "Signature Flat White", price: 230, desc: "Double ristretto shot with velvety micro-foam, offering a strong, sweet espresso taste.", img: "espresso_cup.png" },
    { id: "mocha", name: "Dark Cocoa Mocha", price: 260, desc: "Rich espresso combined with premium single-origin Belgian dark chocolate and steamed milk.", img: "espresso_cup.png" },
    { id: "macchiato", name: "Espresso Macchiato", price: 200, desc: "Our bold double espresso marked with a single dollop of sweet micro-foam.", img: "espresso_cup.png" }
  ],
  "iced-coffee": [
    { id: "iced-latte-special", name: "Cold Drip Velvet Latte", price: 280, desc: "Slow-dripped cold brew infused with lavender honey and velvety oat cream.", img: "iced_latte.png" },
    { id: "iced-latte", name: "Iced House Latte", price: 240, desc: "Chilled whole milk and double espresso poured over artisan clear ice squares.", img: "iced_latte.png" },
    { id: "cold-brew", name: "24h Steeped Cold Brew", price: 220, desc: "Pristine micro-lot beans cold steeped for 24 hours, yielding low acidity and chocolate notes.", img: "iced_latte.png" },
    { id: "nitro-coffee", name: "Nitro Cold Brew", price: 260, desc: "Nitrogen-charged cold brew cascading with a creamy velvet head and natural sweetness.", img: "iced_latte.png" },
    { id: "iced-americano", name: "Chilled Americano", price: 200, desc: "Double espresso poured over ice and filtered cold water. Clean and crisp.", img: "iced_latte.png" }
  ],
  "specialty-coffee": [
    { id: "pour-over", name: "Siphon / Pour Over", price: 240, desc: "Single-origin beans brewed meticulously through Hario V60 to highlight floral complexities.", img: "espresso_cup.png" },
    { id: "chemex", name: "Chemex for Two", price: 280, desc: "Meticulous slow extraction highlighting crisp notes of bright berries and citrus oils.", img: "espresso_cup.png" },
    { id: "affogato-classic", name: "Classic Gelato Affogato", price: 250, desc: "A scoop of premium Madagascar vanilla bean gelato drowned in a hot double ristretto.", img: "espresso_cup.png" },
    { id: "turkish-coffee", name: "Traditional Turkish Brew", price: 220, desc: "Unfiltered micro-ground beans boiled in a copper cezve, served with traditional cardamom.", img: "espresso_cup.png" }
  ],
  "teas": [
    { id: "matcha-latte", name: "Ceremonial Uji Matcha", price: 260, desc: "Whisked Japanese ceremonial matcha layered with sweetened milk and vanilla hints.", img: "iced_latte.png" },
    { id: "earl-grey", name: "Royal Bergamot Earl Grey", price: 180, desc: "Premium black tea infused with natural bergamot oil, served with honey.", img: "espresso_cup.png" },
    { id: "green-tea", name: "Organic Sencha Green", price: 160, desc: "Steeped organic Japanese green tea leaves with a sweet vegetal taste.", img: "espresso_cup.png" },
    { id: "chai-latte", name: "Masala Chai Latte", price: 220, desc: "Slow-brewed black tea with ginger, cardamom, cinnamon, cloves, and steamed milk.", img: "espresso_cup.png" }
  ],
  "bakery": [
    { id: "almond-croissant", name: "Flaky Almond Croissant", price: 220, desc: "Buttery, flaky laminated pastry filled with sweet almond frangipane and sliced almonds.", img: "croissant.png" },
    { id: "plain-croissant", name: "French Butter Croissant", price: 180, desc: "Traditional 81-layer croissant crafted with premium Brittany butter.", img: "croissant.png" },
    { id: "cinnamon-roll", name: "Warm Cinnamon Roll", price: 200, desc: "Soft brioche dough rolled with Korintje cinnamon, topped with vanilla bean cream cheese.", img: "croissant.png" },
    { id: "blueberry-muffin", name: "Blueberry Streusel Muffin", price: 180, desc: "Moist vanilla muffin bursting with organic blueberries, topped with buttery sugar crumbs.", img: "croissant.png" }
  ],
  "desserts": [
    { id: "tiramisu-slice", name: "Artisanal Tiramisu", price: 300, desc: "Espresso soaked ladyfingers layered with fresh egg-yolk sabayon and whipped mascarpone cream.", img: "tiramisu.png" },
    { id: "cheesecake", name: "New York Salted Caramel", price: 280, desc: "Creamy vanilla cheesecake on a graham cracker crust, topped with house salted caramel drizzle.", img: "tiramisu.png" },
    { id: "chocolate-cake", name: "Fudge Lava Cake", price: 260, desc: "Warm Belgian chocolate cake with a molten chocolate center, served with fresh raspberries.", img: "tiramisu.png" }
  ],
  "meals": [
    { id: "avo-toast", name: "Sourdough Avocado Toast", price: 350, desc: "Toasted sourdough, mashed Hass avocados, organic cherry tomatoes, feta crumbles, and red pepper flakes.", img: "croissant.png" },
    { id: "caprese-panini", name: "Caprese Ciabatta Panini", price: 380, desc: "Fresh mozzarella, heirloom tomatoes, house-made basil pesto, and balsamic glaze pressed in ciabatta.", img: "croissant.png" },
    { id: "chicken-wrap", name: "Chicken Pesto Salad Wrap", price: 400, desc: "Roasted chicken breast, mixed greens, avocado slices, and basil pesto in a toasted spinach wrap.", img: "croissant.png" }
  ]
};

/* ==========================================================================
   GLOBAL APP STATE
   ========================================================================== */
let cart = [];
let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, targetX: window.innerWidth / 2, targetY: window.innerHeight / 2 };

/* ==========================================================================
   INITIALIZATION & LOADERS
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  // Theme initialization
  const savedTheme = localStorage.getItem('theme') || 'dark-theme';
  document.body.className = savedTheme;
  updateThemeIcon(savedTheme);

  // Setup Menu grid initially
  renderMenu('hot-coffee');

  // Loader dismiss
  setTimeout(() => {
    const loader = document.getElementById('loader-screen');
    loader.classList.add('fade-out');
    // Start canvas animations
    initCanvasAnimations();
  }, 2200);

  // Event Listeners
  initEventListeners();
});

/* ==========================================================================
   INTERACTIVE USER CONTROLS & LISTENERS
   ========================================================================== */
function initEventListeners() {
  // Mobile Nav Toggle
  const navToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close nav on menu click (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // Track active nav section on scroll
  window.addEventListener('scroll', throttle(trackScrollSections, 100));

  // Mouse Glow tracking
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
  });

  // Smooth follow loop for Mouse Glow
  function updateMouseGlow() {
    const glow = document.getElementById('mouse-glow');
    if (glow) {
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;
      glow.style.left = `${mouse.x}px`;
      glow.style.top = `${mouse.y}px`;
    }
    requestAnimationFrame(updateMouseGlow);
  }
  updateMouseGlow();

  // Theme Toggle Button
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('dark-theme')) {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', '');
      updateThemeIcon('');
    } else {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark-theme');
      updateThemeIcon('dark-theme');
    }
  });

  // Menu Navigation Tabs
  const tabBtns = document.querySelectorAll('.menu-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      tabBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const category = e.target.getAttribute('data-category');
      renderMenu(category);
    });
  });

  // Shopping Cart Toggle Buttons
  const cartToggleBtn = document.getElementById('cart-toggle-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartOverlay = document.getElementById('cart-drawer-overlay');

  cartToggleBtn.addEventListener('click', toggleCartDrawer);
  cartCloseBtn.addEventListener('click', toggleCartDrawer);
  cartOverlay.addEventListener('click', toggleCartDrawer);

  // Sourcing timeline navigation click handler
  const timelineBtns = document.querySelectorAll('.journey-nav-btn');
  timelineBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const step = btn.getAttribute('data-step');
      
      // Update Active Navigation
      timelineBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Update Active Content Card
      document.querySelectorAll('.journey-step-content').forEach(card => {
        card.classList.remove('active');
      });
      document.getElementById(`step-content-${step}`).classList.add('active');
    });
  });

  // Interactive 3D Perspective Card Tilt
  setup3DTilt();

  // Interactive Table Booking Seat Map click handler
  setupTableMapSelect();
}

function updateThemeIcon(theme) {
  const sunIcon = document.querySelector('.icon-sun');
  const moonIcon = document.querySelector('.icon-moon');
  if (theme === 'dark-theme') {
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
  } else {
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
  }
}

// Throttle scroll actions for better browser performance
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Track active navbar links while user scrolls
function trackScrollSections() {
  const scrollPosition = window.scrollY + 150;
  const sections = document.querySelectorAll('section[id]');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const correspondingNavLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
    
    if (correspondingNavLink) {
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        correspondingNavLink.classList.add('active');
      }
    }
  });
}

/* ==========================================================================
   3D CARD TILT INTERACTION
   ========================================================================== */
function setup3DTilt() {
  const tiltCards = document.querySelectorAll('.tilt-element');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const width = rect.width;
      const height = rect.height;
      
      // Limit tilt to 12 degrees max
      const tiltX = ((y / height) - 0.5) * -16;
      const tiltY = ((x / width) - 0.5) * 16;
      
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
      
      // Update custom glow variable (useful if card has dynamic glow overlays)
      card.style.setProperty('--mouseX', `${(x / width) * 100}%`);
      card.style.setProperty('--mouseY', `${(y / height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* ==========================================================================
   DYNAMIC MENU RENDERER
   ========================================================================== */
function renderMenu(category) {
  const grid = document.getElementById('menu-grid');
  grid.innerHTML = '';
  
  const items = MENU_DATA[category] || [];
  
  items.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    card.innerHTML = `
      <div class="menu-card-top">
        <div class="menu-card-img-wrapper">
          <img src="${item.img}" alt="${item.name}">
          ${item.steam ? `<canvas class="drink-steam-canvas" data-steam-intensity="${item.steam}"></canvas>` : ''}
        </div>
        <div class="menu-card-details">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
      </div>
      <div class="menu-card-bottom">
        <span class="menu-card-price">₹${item.price}</span>
        <button class="menu-card-add-btn" onclick="addToCartDirect('${item.id}', '${item.name}', ${item.price}, '${item.img}', this)" aria-label="Add to cart">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
      </div>
    `;
    
    grid.appendChild(card);
    
    // Smooth grid items reveal sequence
    setTimeout(() => {
      card.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, background-color 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
      
      // Initialize steam on dynamic card if canvas exists
      const steamCanvas = card.querySelector('.drink-steam-canvas');
      if (steamCanvas) {
        initSingleSteamCanvas(steamCanvas);
      }
    }, index * 80);
  });
}

/* ==========================================================================
   CANVAS ANIMATIONS SYSTEM (STEAM & BEANS)
   ========================================================================== */
const activeSteamAnimations = [];

function initCanvasAnimations() {
  // Hero canvas floating beans particle initialization
  initHeroBeansCanvas();
  
  // Hero cup steam initialization
  const heroSteamCanvas = document.getElementById('cup-steam-canvas');
  if (heroSteamCanvas) {
    initSingleSteamCanvas(heroSteamCanvas);
  }

  // Cards steam canvas initialization
  document.querySelectorAll('.drink-steam-canvas').forEach(canvas => {
    initSingleSteamCanvas(canvas);
  });
}

// 1. Procedural Steam Engine using HTML5 Canvas
function initSingleSteamCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const intensity = canvas.getAttribute('data-steam-intensity') || 'medium';
  let animationFrameId;
  
  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  }
  
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const maxParticles = intensity === 'high' ? 45 : intensity === 'medium' ? 30 : 15;

  class SteamParticle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height; // Stagger initial load
    }
    
    reset() {
      // Spawn at the bottom-center of the cup
      this.x = canvas.width / 2 + (Math.random() - 0.5) * 25;
      this.y = canvas.height - 10;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = -(0.5 + Math.random() * 0.8);
      this.radius = 4 + Math.random() * 8;
      this.alpha = 0;
      this.maxAlpha = 0.15 + Math.random() * 0.15;
      this.growth = 0.05 + Math.random() * 0.08;
      this.lifespan = canvas.height * 0.8;
      this.wobble = Math.random() * 100;
      this.wobbleSpeed = 0.01 + Math.random() * 0.02;
    }

    update() {
      this.y += this.vy;
      this.wobble += this.wobbleSpeed;
      this.x += this.vx + Math.sin(this.wobble) * 0.15;
      this.radius += this.growth;
      
      // Handle alpha fades
      const travelDist = (canvas.height - 10) - this.y;
      if (travelDist < this.lifespan * 0.25) {
        // Fade in
        this.alpha = (travelDist / (this.lifespan * 0.25)) * this.maxAlpha;
      } else if (travelDist > this.lifespan * 0.6) {
        // Fade out
        this.alpha = (1 - (travelDist - this.lifespan * 0.6) / (this.lifespan * 0.4)) * this.maxAlpha;
      } else {
        this.alpha = this.maxAlpha;
      }

      if (this.y < canvas.height - this.lifespan || this.alpha <= 0) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
      
      // Steam color corresponds to theme variables dynamically (warm white / cream steam)
      const steamColor = document.body.classList.contains('dark-theme') ? '245, 230, 211' : '61, 38, 22';
      
      grad.addColorStop(0, `rgba(${steamColor}, ${this.alpha})`);
      grad.addColorStop(0.5, `rgba(${steamColor}, ${this.alpha * 0.4})`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      
      ctx.fillStyle = grad;
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Populate steam particles
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new SteamParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
  
  // Track to terminate/resize properly later if elements unload
  activeSteamAnimations.push({
    canvas,
    cleanup: () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    }
  });
}

// 2. Procedural Floating Coffee Beans Canvas animation in the Hero background
function initHeroBeansCanvas() {
  const canvas = document.getElementById('hero-beans-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let animationFrameId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const maxBeans = 15;

  class BeanParticle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height;
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 50;
      this.vy = -(0.3 + Math.random() * 0.5);
      this.vx = (Math.random() - 0.5) * 0.15;
      
      // Bean sizing & shape variables
      this.scale = 10 + Math.random() * 20; 
      this.aspect = 0.65;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.005;
      
      // Light translucency for background depth
      this.alpha = 0.12 + Math.random() * 0.25;
      
      // Wind/sway variables
      this.wobble = Math.random() * 100;
      this.wobbleSpeed = 0.002 + Math.random() * 0.005;
    }

    update() {
      this.y += this.vy;
      this.x += this.vx + Math.sin(this.wobble) * 0.1;
      this.wobble += this.wobbleSpeed;
      this.rotation += this.rotSpeed;

      // Mouse displacement
      const dx = mouse.targetX - this.x;
      const dy = mouse.targetY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 180) {
        const force = (180 - dist) / 180;
        const angle = Math.atan2(dy, dx);
        this.x -= Math.cos(angle) * force * 1.5;
        this.y -= Math.sin(angle) * force * 1.5;
      }

      if (this.y < -50 || this.x < -50 || this.x > canvas.width + 50) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.alpha;
      
      // Dynamically load bean drawing color
      const beanColor = document.body.classList.contains('dark-theme') ? '#5e4231' : '#3d2616';
      ctx.fillStyle = beanColor;
      
      // Draw a coffee bean procedurally (ellipse with a center groove)
      ctx.beginPath();
      ctx.ellipse(0, 0, this.scale, this.scale * this.aspect, 0, 0, Math.PI * 2);
      ctx.fill();

      // Shadow overlay to give depth
      ctx.strokeStyle = document.body.classList.contains('dark-theme') ? '#120904' : '#1c0d02';
      ctx.lineWidth = this.scale * 0.1;
      ctx.beginPath();
      // Curved Center Groove of the coffee bean
      ctx.moveTo(-this.scale * 0.9, 0);
      ctx.bezierCurveTo(-this.scale * 0.3, this.scale * 0.2, this.scale * 0.3, -this.scale * 0.2, this.scale * 0.9, 0);
      ctx.stroke();

      ctx.restore();
    }
  }

  for (let i = 0; i < maxBeans; i++) {
    particles.push(new BeanParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   AMBIENT COZY SOUND GENERATOR (WEB AUDIO API SYNTHESIS)
   ========================================================================== */
let audioCtx = null;
let masterGainNode = null;
let soundEngineActive = false;

// Synth Gain controls
let chatterGain = null;
let rainGain = null;
let steamHissGain = null;
let droneGain = null;

// Sound intervals
let clinkTimer = null;
let steamTimer = null;

function initAudioEngine() {
  if (audioCtx) return;

  // Create Audio Context
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  audioCtx = new AudioContextClass();
  
  masterGainNode = audioCtx.createGain();
  masterGainNode.gain.setValueAtTime(0.3, audioCtx.currentTime); // Default 30% volume
  masterGainNode.connect(audioCtx.destination);

  // Setup Sound Layers
  setupRainCrackle();
  setupCafeChatter();
  setupCozyDrone();
}

// A. White noise generator node helper
function createNoiseBuffer(duration = 2) {
  const bufferSize = audioCtx.sampleRate * duration;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

// B. Synthesis of Rainy Window crackles and soft drops
function setupRainCrackle() {
  rainGain = audioCtx.createGain();
  rainGain.gain.setValueAtTime(0.12, audioCtx.currentTime); // Low baseline volume
  rainGain.connect(masterGainNode);

  // 1. Steady background rain hum (Low-passed noise)
  const noiseSource = audioCtx.createBufferSource();
  noiseSource.buffer = createNoiseBuffer(3);
  noiseSource.loop = true;

  const lowpass = audioCtx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(450, audioCtx.currentTime);

  noiseSource.connect(lowpass);
  lowpass.connect(rainGain);
  noiseSource.start();

  // 2. Periodic crackles (fireplace/rain splashes)
  function triggerCrackle() {
    if (!soundEngineActive) return;
    
    // Quick burst source
    const crackSource = audioCtx.createBufferSource();
    crackSource.buffer = createNoiseBuffer(0.1);
    
    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(2500 + Math.random() * 3000, audioCtx.currentTime);
    bandpass.Q.setValueAtTime(12, audioCtx.currentTime);

    const crackGain = audioCtx.createGain();
    const burstVol = 0.05 + Math.random() * 0.15;
    crackGain.gain.setValueAtTime(burstVol, audioCtx.currentTime);
    crackGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);

    crackSource.connect(bandpass);
    bandpass.connect(crackGain);
    crackGain.connect(rainGain);
    
    crackSource.start();
    
    // Schedule next droplet crackle
    const nextInterval = 80 + Math.random() * 250;
    setTimeout(triggerCrackle, nextInterval);
  }
  triggerCrackle();
}

// C. Synthesis of Cozy Café background hum and chatter
function setupCafeChatter() {
  chatterGain = audioCtx.createGain();
  chatterGain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  chatterGain.connect(masterGainNode);

  // Soft brownian noise for heavy acoustic dampening and ambient murmurs
  const bufferSize = audioCtx.sampleRate * 4;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = data[i];
    data[i] *= 3.5; // Compensate volume loss of filter
  }

  const brownSource = audioCtx.createBufferSource();
  brownSource.buffer = buffer;
  brownSource.loop = true;

  const lp = audioCtx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(220, audioCtx.currentTime);

  brownSource.connect(lp);
  lp.connect(chatterGain);
  brownSource.start();

  // Periodic random coffee cups clinking synthesis
  triggerCupClinks();
}

// D. Synthesis of Coffee Cup Clinking (FM metallic ring)
function triggerCupClinks() {
  function trigger() {
    if (!soundEngineActive) return;

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const clinkGainNode = audioCtx.createGain();

    osc1.type = 'sine';
    osc2.type = 'sine';

    // Set discordant clinking frequencies
    const baseFreq = 1800 + Math.random() * 800;
    osc1.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);
    osc2.frequency.setValueAtTime(baseFreq * 1.63, audioCtx.currentTime);

    const clinkVol = 0.01 + Math.random() * 0.025;
    clinkGainNode.gain.setValueAtTime(clinkVol, audioCtx.currentTime);
    clinkGainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15 + Math.random() * 0.2);

    osc1.connect(clinkGainNode);
    osc2.connect(clinkGainNode);
    clinkGainNode.connect(chatterGain);

    osc1.start();
    osc2.start();

    // Fade out and stop oscillators
    osc1.stop(audioCtx.currentTime + 0.4);
    osc2.stop(audioCtx.currentTime + 0.4);

    // Schedule next cup clink
    clinkTimer = setTimeout(trigger, 6000 + Math.random() * 9000);
  }
  clinkTimer = setTimeout(trigger, 3000);
}

// E. Periodic synthesis of Espresso Steamer Milk Frother Hiss
function setupSteamerHiss() {
  steamHissGain = audioCtx.createGain();
  steamHissGain.gain.setValueAtTime(0, audioCtx.currentTime); // Initially silent
  steamHissGain.connect(masterGainNode);

  function triggerHiss() {
    if (!soundEngineActive) return;

    // Trigger only if checked
    const isChecked = document.getElementById('layer-steam').checked;
    if (isChecked) {
      const noise = audioCtx.createBufferSource();
      noise.buffer = createNoiseBuffer(3.5);

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3200, audioCtx.currentTime);
      filter.Q.setValueAtTime(1.5, audioCtx.currentTime);

      const envelope = audioCtx.createGain();
      envelope.gain.setValueAtTime(0, audioCtx.currentTime);
      envelope.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.5); // Attack
      envelope.gain.setValueAtTime(0.08, audioCtx.currentTime + 2.5);
      envelope.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 3.5); // Release

      noise.connect(filter);
      filter.connect(envelope);
      envelope.connect(steamHissGain);

      noise.start();
      noise.stop(audioCtx.currentTime + 4);
    }

    // Schedule next espresso steaming hiss
    steamTimer = setTimeout(triggerHiss, 15000 + Math.random() * 18000);
  }
  steamTimer = setTimeout(triggerHiss, 10000);
}

// F. Cozy Lofi chord generator (Ambient Synth Drone in background)
function setupCozyDrone() {
  droneGain = audioCtx.createGain();
  droneGain.gain.setValueAtTime(0.04, audioCtx.currentTime); // Very subtle background drone
  droneGain.connect(masterGainNode);

  // Play a soft C-maj9 chord
  const freqs = [130.81, 196.00, 246.94, 293.66, 329.63]; // C3, G3, B3, D4, E4
  
  freqs.forEach(freq => {
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    // Connect custom slow filter sweep (LFO)
    const lpFilter = audioCtx.createBiquadFilter();
    lpFilter.type = 'lowpass';
    lpFilter.Q.setValueAtTime(1.0, audioCtx.currentTime);

    // Sweep filter cutoff between 250Hz and 600Hz
    const lfo = audioCtx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.08 + Math.random() * 0.04, audioCtx.currentTime); // Ultra slow

    const lfoGain = audioCtx.createGain();
    lfoGain.gain.setValueAtTime(180, audioCtx.currentTime); // Depth

    lfo.connect(lfoGain);
    lfoGain.connect(lpFilter.frequency); // Modulate filter frequency
    
    osc.connect(lpFilter);
    lpFilter.connect(droneGain);

    lfo.start();
    osc.start();
  });
}

// G. Audio Panel Hooks
const soundToggleBtn = document.getElementById('sound-toggle-btn');
const soundSlider = document.getElementById('ambient-volume');
const layerCafeCheck = document.getElementById('layer-cafe');
const layerRainCheck = document.getElementById('layer-rain');
const layerSteamCheck = document.getElementById('layer-steam');

soundToggleBtn.addEventListener('click', () => {
  if (!soundEngineActive) {
    // Start Audio
    initAudioEngine();
    audioCtx.resume();
    
    soundEngineActive = true;
    document.querySelector('.icon-play').classList.add('hidden');
    document.querySelector('.icon-pause').classList.remove('hidden');
    soundToggleBtn.classList.add('active');
    
    // Begin intervals
    setupSteamerHiss();
  } else {
    // Suspend Audio
    audioCtx.suspend();
    soundEngineActive = false;
    document.querySelector('.icon-play').classList.remove('hidden');
    document.querySelector('.icon-pause').classList.add('hidden');
    soundToggleBtn.classList.remove('active');
    
    // Clear timers
    clearTimeout(clinkTimer);
    clearTimeout(steamTimer);
  }
});

soundSlider.addEventListener('input', (e) => {
  if (masterGainNode) {
    masterGainNode.gain.setValueAtTime(parseFloat(e.target.value), audioCtx.currentTime);
  }
});

layerCafeCheck.addEventListener('change', (e) => {
  if (chatterGain) {
    chatterGain.gain.setValueAtTime(e.target.checked ? 0.15 : 0, audioCtx.currentTime);
  }
});

layerRainCheck.addEventListener('change', (e) => {
  if (rainGain) {
    rainGain.gain.setValueAtTime(e.target.checked ? 0.12 : 0, audioCtx.currentTime);
  }
});

layerSteamCheck.addEventListener('change', (e) => {
  if (steamHissGain && !e.target.checked) {
    steamHissGain.gain.setValueAtTime(0, audioCtx.currentTime);
  }
});

/* ==========================================================================
   ONLINE ORDERING & CART SYSTEM
   ========================================================================== */
function toggleCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  
  drawer.classList.toggle('open');
  overlay.classList.toggle('show');
}

function openCartAndOrder() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  
  drawer.classList.add('open');
  overlay.classList.add('show');
}

// Add Item and trigger Flying Animation
function addToCartDirect(id, name, price, img, btnElement) {
  // Update state cart
  const existingItemIndex = cart.findIndex(item => item.id === id);
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += 1;
  } else {
    cart.push({ id, name, price, img, quantity: 1 });
  }
  
  updateCartUI();
  showToastNotification(`Added ${name} to order!`);

  // Fly animation trigger
  if (btnElement) {
    // Find image source inside card
    let imgSource = img;
    const cardElement = btnElement.closest('.showcase-card') || btnElement.closest('.menu-card') || btnElement.closest('.carousel-card');
    let targetImgEl = cardElement ? cardElement.querySelector('img') : null;
    
    triggerCartFlyAnimation(targetImgEl, btnElement);
  }
}

function triggerCartFlyAnimation(imageEl, buttonEl) {
  if (!imageEl) return;

  const rect = imageEl.getBoundingClientRect();
  const cartBtn = document.getElementById('cart-toggle-btn');
  const cartRect = cartBtn.getBoundingClientRect();

  // Create temporary clone particle
  const particle = document.createElement('img');
  particle.src = imageEl.src;
  particle.className = 'flying-particle';
  particle.style.top = `${rect.top}px`;
  particle.style.left = `${rect.left}px`;
  particle.style.width = `${rect.width}px`;
  particle.style.height = `${rect.height}px`;
  
  document.body.appendChild(particle);

  // Force repaint
  particle.offsetWidth;

  // Animate to Cart Badge position
  particle.style.transform = `translate(${cartRect.left - rect.left}px, ${cartRect.top - rect.top}px) scale(0.12)`;
  particle.style.opacity = '0';

  setTimeout(() => {
    particle.remove();
    // Bounce cart header icon
    cartBtn.classList.add('bounce');
    setTimeout(() => cartBtn.classList.remove('bounce'), 300);
  }, 800);
}

function updateCartUI() {
  const countBadge = document.getElementById('cart-badge');
  const listContainer = document.getElementById('cart-items-list');
  const emptyState = document.getElementById('cart-empty-state');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  const checkoutPanel = document.getElementById('checkout-form-panel');

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  countBadge.textContent = totalItems;

  if (cart.length === 0) {
    listContainer.innerHTML = '';
    emptyState.classList.remove('hidden');
    checkoutPanel.classList.add('hidden');
    
    subtotalEl.textContent = '₹0';
    totalEl.textContent = '₹0';
    return;
  }

  emptyState.classList.add('hidden');
  checkoutPanel.classList.remove('hidden');
  listContainer.innerHTML = '';

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.quantity;
    
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="cart-item-price">₹${item.price * item.quantity}</span>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove-btn" onclick="removeCartItem('${item.id}')" aria-label="Remove item">&times;</button>
    `;
    listContainer.appendChild(itemEl);
  });

  const packagingFee = 40;
  subtotalEl.textContent = `₹${subtotal}`;
  totalEl.textContent = `₹${subtotal + packagingFee}`;
}

function updateQty(id, change) {
  const index = cart.findIndex(item => item.id === id);
  if (index > -1) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    updateCartUI();
  }
}

function removeCartItem(id) {
  const index = cart.findIndex(item => item.id === id);
  if (index > -1) {
    cart.splice(index, 1);
    updateCartUI();
  }
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('checkout-name').value;
  const address = document.getElementById('checkout-address').value;
  
  // Show order success animation dialog or alert
  alert(`Thank you, ${name}! Your order has been placed.\nIt will be delivered to: ${address} in approximately 15 minutes. ☕`);
  
  // Reset cart state
  cart = [];
  updateCartUI();
  toggleCartDrawer();
  
  // Reset fields
  document.getElementById('checkout-form').reset();
}

function showToastNotification(msg) {
  const toast = document.getElementById('notification-toast');
  const msgEl = document.getElementById('toast-message');
  
  msgEl.textContent = msg;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* ==========================================================================
   RESERVATION & INTERACTIVE SEATING MAP
   ========================================================================== */
let selectedTableId = null;

function setupTableMapSelect() {
  const mapTables = document.querySelectorAll('.map-table');
  const tableInput = document.getElementById('selected-table-input');

  mapTables.forEach(table => {
    const status = table.getAttribute('data-status');
    const tableId = table.getAttribute('data-table-id');

    if (status === 'available') {
      table.addEventListener('click', () => {
        // Clear previous selected table styling
        mapTables.forEach(t => t.classList.remove('selected-table'));
        
        // Select new table
        table.classList.add('selected-table');
        selectedTableId = tableId;
        
        // Populate inputs
        tableInput.value = tableId;
        showToastNotification(`Selected ${tableId}`);
      });
    }
  });
}

function handleReservationSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('book-name').value;
  const date = document.getElementById('book-date').value;
  const time = document.getElementById('book-time').value;
  const guests = document.getElementById('book-guests').value;

  if (!selectedTableId) {
    alert('Please select a table on the interactive layout map first.');
    return;
  }

  // Success Confirmation
  alert(`Reservation Confirmed!\n\nName: ${name}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\nReserved Area: ${selectedTableId}\n\nWe look forward to brewing for you! ☕✨`);

  // Update Status of Table Map
  const reservedTable = document.querySelector(`.map-table[data-table-id="${selectedTableId}"]`);
  if (reservedTable) {
    reservedTable.setAttribute('data-status', 'reserved');
    reservedTable.classList.remove('selected-table');
  }

  // Clear selections
  selectedTableId = null;
  document.getElementById('selected-table-input').value = '';
  document.getElementById('booking-form').reset();
}

/* ==========================================================================
   LIGHTBOX GALLERY PREVIEW
   ========================================================================== */
function openLightbox(item) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  
  const imgEl = item.querySelector('img');
  
  lightboxImg.src = imgEl.src;
  lightboxCaption.textContent = imgEl.alt;
  lightbox.style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
}
