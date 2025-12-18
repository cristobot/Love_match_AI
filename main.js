// ============================================================
// LoveMatchAI - Hyper-Realistic Prank Experience
// 4 Phases: Trust & Romance → Suspense → Shock → Humor
// ============================================================

// --- DOM Elements ---
const landingSection = document.getElementById('landing-section');
const formSection = document.getElementById('form-section');
const startBtn = document.getElementById('start-analysis-btn');
const form = document.getElementById('compatibility-form');
const loadingSection = document.getElementById('loading-section');
const loadingText = document.getElementById('loading-text');
const shockSection = document.getElementById('shock-section');
const revealSection = document.getElementById('reveal-section');
const audioToggle = document.getElementById('audio-toggle');
const body = document.body;

// --- Audio Elements ---
const audioRomantic = document.getElementById('audio-romantic');
const audioSuspense = document.getElementById('audio-suspense');
const audioGlitch = document.getElementById('audio-glitch');
const audioHumor = document.getElementById('audio-humor');
const audioPop = document.getElementById('audio-pop');

// --- Audio State ---
let isAudioMuted = false;
let hasUserInteracted = false;

// --- Form Steps (Phase 1: Trust & Romance) ---
const FORM_STEPS = [
  { 
    id: 'firstName', 
    label: 'Votre prénom', 
    type: 'text', 
    required: true, 
    placeholder: 'Ex: Martin' 
  },
  { 
    id: 'lastName', 
    label: 'Votre nom de famille', 
    type: 'text', 
    required: true, 
    placeholder: 'Ex: AZA' 
  },
  { 
    id: 'age', 
    label: 'Votre âge', 
    type: 'number', 
    required: true, 
    placeholder: 'Ex: 28' 
  },
  { 
    id: 'gender', 
    label: 'Genre', 
    type: 'select', 
    required: true, 
    options: [
      { value: 'male', label: 'Homme' },
      { value: 'female', label: 'Femme' }
    ]
  }
];

// --- App State ---
let currentStep = 0;
const formData = {};
let currentPhase = 1;

// --- Initialize Animated Background (Phase 1) ---
function initAnimatedBackground() {
  // Floating Hearts
  const heartsContainer = document.getElementById('floating-hearts');
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = '💖';
      heart.style.left = Math.random() * 100 + '%';
      heart.style.animationDelay = Math.random() * 20 + 's';
      heart.style.fontSize = (15 + Math.random() * 15) + 'px';
      heartsContainer.appendChild(heart);
    }, i * 1000);
  }

  // Sparkles
  const sparklesContainer = document.getElementById('sparkles');
  for (let i = 0; i < 20; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.animationDelay = Math.random() * 8 + 's';
    sparklesContainer.appendChild(sparkle);
  }

  // Rose Petals
  const petalsContainer = document.getElementById('rose-petals');
  for (let i = 0; i < 10; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDelay = Math.random() * 25 + 's';
    petalsContainer.appendChild(petal);
  }
}

// --- Phase Management ---
function setPhase(phaseNumber) {
  currentPhase = phaseNumber;
  body.className = `phase-${phaseNumber}`;
}

// --- Section Management ---
function showSection(section) {
  section.classList.remove('hidden');
  section.classList.add('fade-in');
}

function hideSection(section) {
  section.classList.add('hidden');
  section.classList.remove('fade-in');
}

// --- Audio Management Functions ---
function fadeInAudio(audio, targetVolume = 0.3, duration = 2000) {
  if (isAudioMuted || !hasUserInteracted || !audio) return;
  
  audio.volume = 0;
  audio.play().catch(err => {
    console.log('Audio play prevented or failed:', err);
    // Silently fail if audio cannot play (browser restrictions or missing file)
  });
  
  const steps = 20;
  const stepTime = duration / steps;
  const volumeStep = targetVolume / steps;
  let currentStep = 0;
  
  const fadeInterval = setInterval(() => {
    if (!audio || audio.paused) {
      clearInterval(fadeInterval);
      return;
    }
    currentStep++;
    audio.volume = Math.min(volumeStep * currentStep, targetVolume);
    if (currentStep >= steps) {
      clearInterval(fadeInterval);
    }
  }, stepTime);
}

function fadeOutAudio(audio, duration = 1500) {
  if (!audio || audio.paused) return;
  
  const steps = 20;
  const stepTime = duration / steps;
  const initialVolume = audio.volume;
  const volumeStep = initialVolume / steps;
  let currentStep = 0;
  
  const fadeInterval = setInterval(() => {
    currentStep++;
    audio.volume = Math.max(initialVolume - (volumeStep * currentStep), 0);
    if (currentStep >= steps) {
      audio.pause();
      audio.currentTime = 0;
      clearInterval(fadeInterval);
    }
  }, stepTime);
}

function crossfadeAudio(fromAudio, toAudio, duration = 2000, targetVolume = 0.4) {
  if (isAudioMuted || !hasUserInteracted) return;
  
  fadeOutAudio(fromAudio, duration);
  setTimeout(() => {
    fadeInAudio(toAudio, targetVolume, duration);
  }, duration / 2);
}

function playSoundOnce(audio, volume = 0.7) {
  if (isAudioMuted || !hasUserInteracted || !audio) return;
  
  audio.volume = volume;
  audio.currentTime = 0;
  audio.play().catch(err => {
    console.log('Audio play prevented or failed:', err);
    // Silently fail if audio cannot play
  });
}

function toggleAudio() {
  isAudioMuted = !isAudioMuted;
  const icon = audioToggle.querySelector('.audio-icon');
  
  if (isAudioMuted) {
    // Mute all audio
    [audioRomantic, audioSuspense, audioHumor].forEach(audio => {
      if (audio && !audio.paused) {
        audio.pause();
      }
    });
    icon.textContent = '🔇';
    audioToggle.classList.add('muted');
  } else {
    // Unmute - resume current phase audio
    icon.textContent = '🔊';
    audioToggle.classList.remove('muted');
    
    // Resume audio for current phase
    if (currentPhase === 1 && hasUserInteracted) {
      fadeInAudio(audioRomantic, 0.3);
    } else if (currentPhase === 2 && hasUserInteracted) {
      fadeInAudio(audioSuspense, 0.4);
    } else if (currentPhase === 4 && hasUserInteracted) {
      fadeInAudio(audioHumor, 0.35);
    }
  }
}

// --- Phase 1: Landing → Form ---
function handleStart() {
  hasUserInteracted = true;
  hideSection(landingSection);
  showSection(formSection);
  renderFormStep(0);
  
  // Start romantic music after first interaction
  if (!isAudioMuted) {
    fadeInAudio(audioRomantic, 0.3, 2000);
  }
}

// --- Phase 1: Form Logic ---
function renderFormStep(stepIdx) {
  currentStep = stepIdx;
  form.innerHTML = '';

  // Progress Bar
  const progressContainer = document.createElement('div');
  progressContainer.className = 'progress-container';
  const progress = document.createElement('div');
  progress.className = 'progress-bar';
  progress.style.width = `${((stepIdx + 1) / FORM_STEPS.length) * 100}%`;
  progressContainer.appendChild(progress);
  form.appendChild(progressContainer);

  // Form Group
  const step = FORM_STEPS[stepIdx];
  const formGroup = document.createElement('div');
  formGroup.className = 'form-group fade-in';

  const label = document.createElement('label');
  label.className = 'form-label';
  label.htmlFor = step.id;
  label.textContent = step.label + (step.required ? ' *' : '');

  let input;
  if (step.type === 'select') {
    // Create select dropdown for gender
    input = document.createElement('select');
    input.id = step.id;
    input.name = step.id;
    input.className = 'form-input form-select';
    input.autocomplete = 'off';
    if (step.required) input.required = true;
    
    // Add default option
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Sélectionnez votre genre';
    input.appendChild(defaultOption);
    
    // Add options
    step.options.forEach(option => {
      const opt = document.createElement('option');
      opt.value = option.value;
      opt.textContent = option.label;
      if (formData[step.id] === option.value) {
        opt.selected = true;
      }
      input.appendChild(opt);
    });
  } else {
    // Create regular input
    input = document.createElement('input');
    input.type = step.type;
    input.id = step.id;
    input.name = step.id;
    input.className = 'form-input';
    input.placeholder = step.placeholder || '';
    input.autocomplete = 'off';
    if (step.required) input.required = true;
    if (formData[step.id]) input.value = formData[step.id];
  }

  formGroup.appendChild(label);
  formGroup.appendChild(input);

  // Validation Message
  const validationMsg = document.createElement('div');
  validationMsg.className = 'form-validation-msg';
  formGroup.appendChild(validationMsg);

  form.appendChild(formGroup);

  // Next Button
  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn btn-romantic';
  nextBtn.textContent = (stepIdx === FORM_STEPS.length - 1) 
    ? '💕 Analyser la compatibilité 💕' 
    : 'Suivant →';
  nextBtn.onclick = () => handleNextStep(input, validationMsg);
  form.appendChild(nextBtn);

  // Enter key support (only for text inputs, not select)
  if (input.type !== 'select-one') {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        nextBtn.click();
      }
    });
  }

  // For select, trigger on change if value is selected
  if (input.type === 'select-one') {
    input.addEventListener('change', () => {
      if (input.value) {
        // Auto-advance is optional, keeping manual button click for better UX
      }
    });
  }

  input.focus();
}

function handleNextStep(input, validationMsg) {
  const stepConf = FORM_STEPS[currentStep];
  const value = input.type === 'select-one' ? input.value : input.value.trim();

  if (stepConf.required && !value) {
    validationMsg.textContent = 'Ce champ est requis pour l\'analyse';
    input.style.borderColor = '#8B1538';
    input.focus();
    return;
  } else {
    validationMsg.textContent = '';
    input.style.borderColor = '';
  }

  formData[stepConf.id] = value;

  if (currentStep < FORM_STEPS.length - 1) {
    renderFormStep(currentStep + 1);
  } else {
    startPhase2Suspense();
  }
}

// --- Phase 2: Suspense - Progressive Tension ---
function startPhase2Suspense() {
  setPhase(2);
  hideSection(formSection);
  showSection(loadingSection);
  
  // Crossfade from romantic to suspense music
  crossfadeAudio(audioRomantic, audioSuspense, 2000, 0.4);

  // Romantic messages that gradually become darker
  const messages = [
    'Analyse des vibrations énergétiques...',
    'Calcul de la compatibilité spirituelle...',
    'Examen des connexions karmiques...',
    'Évaluation de l\'harmonie émotionnelle...',
    'Décodage des signes astrologiques...',
    'Traitement des données...',
    'Analyse en cours...',
    'Vérification des correspondances...'
  ];

  let idx = 0;
  loadingText.textContent = messages[0];

  const interval = setInterval(() => {
    idx++;
    if (idx < messages.length) {
      loadingText.textContent = messages[idx];
      // Gradually slow down
      if (idx >= 4) {
        clearInterval(interval);
        const slowInterval = setInterval(() => {
          idx++;
          if (idx < messages.length) {
            loadingText.textContent = messages[idx];
          } else {
            clearInterval(slowInterval);
            // Transition to Phase 3 after suspense
            setTimeout(() => {
              startPhase3Shock();
            }, 2000);
          }
        }, 2500); // Slower interval
      }
    } else {
      clearInterval(interval);
      setTimeout(() => {
        startPhase3Shock();
      }, 2000);
    }
  }, 1500);
}

// --- Phase 3: Shock - Dark & Terrifying ---
function startPhase3Shock() {
  setPhase(3);
  hideSection(loadingSection);
  showSection(shockSection);
  
  // Stop suspense music abruptly
  fadeOutAudio(audioSuspense, 500);
  
  // Play glitch sound synchronized with visual glitch
  setTimeout(() => {
    playSoundOnce(audioGlitch, 0.7);
  }, 500);

  // Get personalized message based on gender
  const gender = formData.gender || 'male';
  const shockMessage = document.getElementById('shock-message');
  
  if (shockMessage) {
    if (gender === 'male') {
      shockMessage.textContent = 'Que je trouverais vraiment des prénoms de filles compatibles pour toi ?';
    } else if (gender === 'female') {
      shockMessage.textContent = 'Que je trouverais vraiment des prénoms de garçons compatibles pour toi ?';
    } else {
      shockMessage.textContent = 'Que je trouverais vraiment des prénoms compatibles pour toi ?';
    }
  }

  // Dramatic pause before shock message
  setTimeout(() => {
    // Shock message appears
    const shockContent = shockSection.querySelector('.shock-content');
    if (shockContent) {
      shockContent.style.opacity = '1';
    }
  }, 500);

  // Transition to Phase 4 after shock
  setTimeout(() => {
    startPhase4Humor();
  }, 5000); // 5 seconds of shock
}

// --- Phase 4: Humor - Reveal & Laugh ---
function startPhase4Humor() {
  setPhase(4);
  hideSection(shockSection);
  showSection(revealSection);
  
  // Start happy/playful music
  if (!isAudioMuted) {
    fadeInAudio(audioHumor, 0.35, 1500);
  }
  
  // Play pop sound when emojis appear
  setTimeout(() => {
    playSoundOnce(audioPop, 0.5);
  }, 300);

  // Bind share button
  const shareBtn = document.getElementById('share-prank-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', handleSharePrank);
  }
}

// --- Share Prank Feature ---
async function handleSharePrank() {
  const firstName = formData.firstName || 'Vous';
  const lastName = formData.lastName || '';
  
  const shareText = `😂😂😂 PRANK ALERT 😂😂😂\n\nJ'ai été piégé par LoveMatchAI !\n\nJ'ai cru que c'était une vraie app de compatibilité amoureuse... mais c'était un prank ! 😭😂\n\nTeste toi aussi et vis la même émotion ! 🎭\n\n#LoveMatchAIPrank #PrankApp`;

  try {
    await navigator.clipboard.writeText(shareText);
    const shareBtn = document.getElementById('share-prank-btn');
    if (shareBtn) {
      const originalText = shareBtn.textContent;
      shareBtn.textContent = '✅ Copié ! Partage-le maintenant !';
      shareBtn.style.background = 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)';
      setTimeout(() => {
        shareBtn.textContent = originalText;
        shareBtn.style.background = '';
      }, 3000);
    }
  } catch (err) {
    alert('Prenez une capture d\'écran pour partager ce prank !');
  }
}

// --- Initialize App ---
function bindUIEvents() {
  if (startBtn) {
    startBtn.addEventListener('click', handleStart);
  }
  if (audioToggle) {
    audioToggle.addEventListener('click', toggleAudio);
  }
  
  // Enable audio after any user interaction
  document.addEventListener('click', () => {
    if (!hasUserInteracted) {
      hasUserInteracted = true;
    }
  }, { once: true });
  
  document.addEventListener('keydown', () => {
    if (!hasUserInteracted) {
      hasUserInteracted = true;
    }
  }, { once: true });
}

function initLoveMatchAI() {
  setPhase(1); // Start in Phase 1: Trust & Romance
  initAnimatedBackground();
  showSection(landingSection);
  hideSection(formSection);
  hideSection(loadingSection);
  hideSection(shockSection);
  hideSection(revealSection);
  bindUIEvents();
}

window.addEventListener('DOMContentLoaded', initLoveMatchAI);
