/* =========================================================
   Secret Hitler — Tabletop Companion (Spanish)
   Official 5–10 Player Rules + Anti-Repeat Weighting
   + Subtle Ambience + Discussion Timer + Full-Screen Tools
   ========================================================= */

(() => {
  'use strict';

  const LIBERAL_REVEAL_DELAY_MS = 3600;
  const ROLE_STREAK_MULTS = [1, 0.55, 0.16, 0.03];
  const FASCIST_TEAM_ALPHA = 0.72;

  // Curated muted palette for per-player colors (tasteful, low-saturation, team-neutral)
  const PLAYER_PALETTE = [
    '#7ea68f', // sage
    '#7c9eb8', // dusty steel
    '#c48d72', // terracotta
    '#bfa76f', // warm ochre
    '#9e8bb8', // muted lavender
    '#6ea8a6', // dusty teal
    '#c2998c', // warm rose-clay
    '#8f9fb8', // slate blue
    '#a3ad76', // soft olive
    '#b88496'  // muted plum
  ];

  const ROLE_DISTRIBUTION = {
    5:  { liberals: 3, fascists: 1, hitler: 1, hitlerKnowsFascists: true,  track: '5-6' },
    6:  { liberals: 4, fascists: 1, hitler: 1, hitlerKnowsFascists: true,  track: '5-6' },
    7:  { liberals: 4, fascists: 2, hitler: 1, hitlerKnowsFascists: false, track: '7-8' },
    8:  { liberals: 5, fascists: 2, hitler: 1, hitlerKnowsFascists: false, track: '7-8' },
    9:  { liberals: 5, fascists: 3, hitler: 1, hitlerKnowsFascists: false, track: '9-10' },
    10: { liberals: 6, fascists: 3, hitler: 1, hitlerKnowsFascists: false, track: '9-10' }
  };

  const POWER_ICONS = {
    special: `
      <svg viewBox="0 0 48 48" fill="currentColor">
        <path d="M5 18 C11 11 19 9 24 9 C29 9 37 11 43 18 L39 27 C34 25 29 24 24 24 C19 24 14 25 9 27 Z"/>
        <rect x="11" y="27" width="26" height="4.5" rx="1.5"/>
        <path d="M9 32 C14 37.5 20 39.5 24 39.5 C28 39.5 34 37.5 39 32 C34 33.8 29 34.5 24 34.5 C19 34.5 14 33.8 9 32 Z"/>
        <circle cx="24" cy="17.5" r="2.6" fill="#171412"/>
      </svg>
    `,
    peek: `
      <svg viewBox="0 0 48 48" fill="currentColor">
        <polygon points="24,6 42,14 24,22 6,14"/>
        <polygon points="6,21 24,29 42,21 42,25.5 24,33.5 6,25.5"/>
        <polygon points="6,30 24,38 42,30 42,34.5 24,42.5 6,34.5"/>
      </svg>
    `
  };

  // Blue Dove for Liberal, Skull for Fascist, Crowned Skull for Hitler
  const ROLE_EMBLEMS = {
    liberal: `
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M55 13 C45 17 38 23 33 30 C30 22 23 15 12 13 C17 21 19 28 23 34 C16 36 11 40 8 45 C16 46 22 44 27 42 C28 47 32 52 39 54 C39 48 41 43 45 39 C49 38 53 38 57 35 C52 32 49 29 48 26 C52 22 54 18 55 13 Z" fill="#3da1db"/>
        <path d="M33 30 C27 25 21 20 15 16 C19 22 22 28 25 33 C28 32 31 31 33 30 Z" fill="#7fd0f8" opacity="0.68"/>
      </svg>
    `,
    fascist: `
      <svg viewBox="0 0 64 64" fill="#f06e60">
        <path d="M32 8 C19 8 11 17 11 29 C11 36 14 41 18 44 L19 52 C19 54 21 56 23 56 L41 56 C43 56 45 54 45 52 L46 44 C50 41 53 36 53 29 C53 17 45 8 32 8 Z M23 35 C19.5 35 17 32.5 17 29.5 C17 26.5 19.5 24 23 24 C26.5 24 29 26.5 29 29.5 C29 32.5 26.5 35 23 35 Z M32 43 L29 38 L35 38 Z M41 35 C37.5 35 35 32.5 35 29.5 C35 26.5 37.5 24 41 24 C44.5 24 47 26.5 47 29.5 C47 32.5 44.5 35 41 35 Z M25 53 L25 47 L28 47 L28 53 Z M30.5 53 L30.5 47 L33.5 47 L33.5 53 Z M36 53 L36 47 L39 47 L39 53 Z"/>
      </svg>
    `,
    hitler: `
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M18 16 L23 7 L32 13 L41 7 L46 16 Z" fill="#f0c265"/>
        <path d="M32 19 C21 19 14 26 14 36 C14 42 16.5 46 20 48.5 L21 55 C21 56.5 22.5 58 24 58 L40 58 C41.5 58 43 56.5 43 55 L44 48.5 C47.5 46 50 42 50 36 C50 26 43 19 32 19 Z M24.5 40.5 C21.8 40.5 19.8 38.5 19.8 36 C19.8 33.5 21.8 31.5 24.5 31.5 C27.2 31.5 29.2 33.5 29.2 36 C29.2 38.5 27.2 40.5 24.5 40.5 Z M32 47 L29.5 43 L34.5 43 Z M39.5 40.5 C36.8 40.5 34.8 38.5 34.8 36 C34.8 33.5 36.8 31.5 39.5 31.5 C42.2 31.5 44.2 33.5 44.2 36 C44.2 38.5 42.2 40.5 39.5 40.5 Z" fill="#f0c265"/>
      </svg>
    `
  };

  // Classic Secret Hitler Reptilian / Lizard Crest SVG (slit-pupil eye + scaled lizard profile)
  const REPTILIAN_ICON = `
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <!-- Reptilian scaled crest head -->
      <path d="M32 7 L39 14 L49 14 L52 24 L57 32 L51 41 L46 50 L38 56 L32 58 L26 56 L18 50 L13 41 L7 32 L12 24 L15 14 L25 14 Z" fill="rgba(104, 178, 118, 0.22)" stroke="#88d48e" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Ridge scales -->
      <path d="M22 17 L32 11 L42 17 M17 26 L32 20 L47 26" stroke="#88d48e" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
      <!-- Glowing Reptilian Eye with Vertical Slit Pupil -->
      <path d="M14 34 C20 25, 44 25, 50 34 C44 43, 20 43, 14 34 Z" fill="#d4b44b" stroke="#f0c265" stroke-width="2"/>
      <ellipse cx="32" cy="34" rx="3.4" ry="8.5" fill="#121412"/>
      <circle cx="30" cy="31" r="1.4" fill="#fff7d6"/>
      <!-- Forked tongue hint at bottom -->
      <path d="M32 48 L32 56 M32 55 L28 60 M32 55 L36 60" stroke="#e25d4c" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;

  const DEAD_X_SVG = `
    <svg class="dead-face-x" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <line x1="22" y1="22" x2="98" y2="98" stroke="#e23d2e" stroke-width="13" stroke-linecap="round"/>
      <line x1="98" y1="22" x2="22" y2="98" stroke="#e23d2e" stroke-width="13" stroke-linecap="round"/>
      <line x1="22" y1="22" x2="98" y2="98" stroke="#ff8b7d" stroke-width="3" stroke-linecap="round" opacity="0.45"/>
      <line x1="98" y1="22" x2="22" y2="98" stroke="#ff8b7d" stroke-width="3" stroke-linecap="round" opacity="0.45"/>
    </svg>
  `;

  const LIBERAL_TIPS = [
    { title: 'Di siempre la verdad', body: 'Revela exactamente qué cartas robaste y pasaste.' },
    { title: 'Nunca descartes azul', body: 'Si robas una carta liberal, juégala o pásala siempre.' },
    { title: 'Cuenta el mazo', body: 'Hay 11 rojas y 6 azules: comprueba si las historias cuadran.' },
    { title: 'Ojo tras la 3.ª roja', body: 'Si Hitler sale Canciller con 3 rojas, pierden al instante.' },
    { title: 'Frena las prisas', body: 'Debatir y hacer preguntas siempre favorece a los Liberales.' },
    { title: 'Observa los votos', body: 'Los Fascistas suelen votar Sí rápido a gobiernos dudosos.' },
    { title: 'Tres sospechosos', body: 'Si sale roja: el Presidente, el Canciller o el mazo.' },
    { title: 'Duda del conflicto', body: 'Si Presidente y Canciller se contradicen, uno está mintiendo.' },
    { title: 'Confianza falsa', body: 'Un Fascista puede pasar una azul al inicio para disimular.' },
    { title: 'Pregunta antes del poder', body: 'Antes de aprobar un poder, exige saber a quién elegirán.' },
    { title: 'Investigar no delata a Hitler', body: 'Solo muestra el bando: Hitler sale como Fascista.' },
    { title: 'No dispares a ciegas', body: 'Matar a un Liberal casi siempre regala la partida.' },
    { title: 'Repite confiables', body: 'Rota el poder entre quienes ya pasaron cartas azules.' },
    { title: 'Vigila al callado', body: 'Hitler suele evitar peleas y pasar desapercibido.' },
    { title: 'El caos limpia límites', body: 'Tres votaciones en No revelan la carta superior del mazo.' },
    { title: 'Ojo con el Veto', body: 'Si pasaste una azul y el Canciller pide Veto, está mintiendo: ¡recházalo!' }
  ];

  const HITLER_BLIND_TIPS = [
    { title: 'Actúa como Liberal', body: 'Juega limpio al inicio para ganar la confianza de todos.' },
    { title: 'Tus aliados te conocen', body: 'Identifícalos observando quién te defiende o te nomina.' },
    { title: 'Tu meta es Canciller', body: 'Ganan al instante si sales Canciller tras 3 cartas rojas.' },
    { title: 'No mientas temprano', body: 'Si te atrapan mintiendo, nadie te votará Canciller.' },
    { title: 'Evita peleas', body: 'Deja que tus Fascistas creen caos mientras luces inocente.' },
    { title: 'Pasa azules al inicio', body: 'Aprobar una carta azul te vuelve el Canciller favorito.' },
    { title: 'Observa las votaciones', body: 'Fíjate quién vota Sí por ti sin que se lo pidas.' },
    { title: 'Mantén la calma', body: 'Si dudan de ti, responde sereno y sin ponerte defensivo.' },
    { title: 'Cuídate de las balas', body: 'Con 4 o 5 cartas rojas eres el blanco principal.' },
    { title: 'Confía en tu equipo', body: 'Tus Fascistas buscarán abrirte camino a la Cancillería.' }
  ];

  const POWERS_DETAIL = {
    special: {
      title: 'Elección Especial',
      body: 'El Presidente elige a cualquier otro jugador de la mesa como el próximo Candidato a Presidente entregándole la placa. Cualquier jugador puede ser elegido Presidente, incluso jugadores con límite de mandato.',
      callout: 'No salta a nadie: después de la Elección Especial, la presidencia vuelve al jugador a la izquierda de quien activó este poder. Si el Presidente elige al siguiente jugador en la rotación, ese jugador será candidato dos veces seguidas (una por Elección Especial y otra por su turno normal).'
    },
    peek: {
      title: 'Ver 3 Políticas',
      body: 'El Presidente mira en secreto las 3 cartas superiores del mazo de Políticas y luego las devuelve arriba del mazo exactamente en el mismo orden. Puede decir la verdad o mentir.',
      callout: 'Importante: si quedan menos de 3 cartas, se barajan primero las cartas necesarias según las reglas de reconstrucción del mazo y después se realiza la investigación.'
    }
  };

  // -----------------------------
  // STATE & STORAGE
  // -----------------------------
  const STORAGE_KEY = 'sh_companion_prefs_v4';

  const state = {
    screen: 'home',
    playerNames: [],
    playerColors: {}, // { [lowerName]: '#hex' }
    playerPhotos: {}, // { [lowerName]: 'data:image/jpeg;base64,...' }
    pendingPhoto: null,
    photoEditTarget: null, // existing player name when editing photo from list
    roleHistory: {},  // { [lowerName]: { lastRole, roleStreak, lastTeam, teamStreak } }
    ambienceTheme: 'rain', // 'off' | 'rain' | 'parlor'
    ambienceVolume: 0.9,   // Default 90%
    revealDurationSec: 10, // Flat equal reveal duration (default 10s, adjustable in Ajustes)
    uiTheme: 'official',   // 'official' (secrethitler.com) | 'noir' (classic dark)
    game: null,
    revealTimerId: null,
    modalLocked: false,
    modalCancelFn: null,
    execStepTimers: [],
    execTarget: null,
    execFiring: false,
    execCylinderLoaded: false,
    // Discussion timer
    timerTotal: 0,
    timerRemaining: 0,
    timerRunning: false,
    timerInterval: null
  };

  function loadPrefs() {
    try {
      const rawV4 = localStorage.getItem(STORAGE_KEY);
      const raw = rawV4 || localStorage.getItem('sh_companion_prefs_v3') || localStorage.getItem('sh_companion_prefs_v2');
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.playerNames)) {
        state.playerNames = parsed.playerNames.filter((n) => typeof n === 'string' && n.trim()).slice(0, 10);
      }
      if (parsed.playerColors && typeof parsed.playerColors === 'object') {
        state.playerColors = parsed.playerColors;
      }
      if (parsed.playerPhotos && typeof parsed.playerPhotos === 'object') {
        state.playerPhotos = parsed.playerPhotos;
      }
      if (parsed.roleHistory && typeof parsed.roleHistory === 'object') {
        state.roleHistory = parsed.roleHistory;
      }
      if (parsed.ambienceTheme === 'off' || parsed.ambienceTheme === 'rain' || parsed.ambienceTheme === 'parlor') {
        state.ambienceTheme = parsed.ambienceTheme;
      }
      // Only load saved volume if already on v4 so new default 90% applies cleanly
      if (rawV4 && typeof parsed.ambienceVolume === 'number' && parsed.ambienceVolume >= 0.1 && parsed.ambienceVolume <= 1) {
        state.ambienceVolume = parsed.ambienceVolume;
      }
      if (typeof parsed.revealDurationSec === 'number' && parsed.revealDurationSec >= 5 && parsed.revealDurationSec <= 20) {
        state.revealDurationSec = Math.round(parsed.revealDurationSec);
      }
      if (parsed.uiTheme === 'official' || parsed.uiTheme === 'noir') {
        state.uiTheme = parsed.uiTheme;
      }
      state.playerNames.forEach((name) => ensurePlayerColor(name));
    } catch (_) {}
  }

  function applyUiTheme() {
    document.body.classList.toggle('theme-official', state.uiTheme === 'official');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.uiTheme === 'official' ? '#f7e3c1' : '#161412');
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        playerNames: state.playerNames,
        playerColors: state.playerColors,
        playerPhotos: state.playerPhotos,
        roleHistory: state.roleHistory,
        ambienceTheme: state.ambienceTheme,
        ambienceVolume: state.ambienceVolume,
        revealDurationSec: state.revealDurationSec,
        uiTheme: state.uiTheme
      }));
    } catch (_) {
      // If storage quota is exceeded, save without photos so core prefs never fail
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          playerNames: state.playerNames,
          playerColors: state.playerColors,
          roleHistory: state.roleHistory,
          ambienceTheme: state.ambienceTheme,
          ambienceVolume: state.ambienceVolume,
          revealDurationSec: state.revealDurationSec,
          uiTheme: state.uiTheme
        }));
      } catch (_) {}
    }
  }

  function getPlayerPhoto(name) {
    return state.playerPhotos[name.toLowerCase()] || null;
  }

  function renderAvatarHtml(name, color, photo, sizeClass = 'avatar-sm') {
    const initial = escapeHtml((name || '?').trim().charAt(0).toUpperCase() || '?');
    const inner = photo
      ? `<img src="${photo}" alt="${escapeHtml(name)}" />`
      : `<span>${initial}</span>`;
    return `<span class="avatar-circle ${sizeClass}" style="--player-color: ${color}">${inner}</span>`;
  }

  function compressPhotoFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('read_failed'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('img_failed'));
        img.onload = () => {
          const size = 320;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function ensurePlayerColor(name) {
    const key = name.toLowerCase();
    if (state.playerColors[key]) return state.playerColors[key];

    const used = new Set(
      state.playerNames
        .map((n) => state.playerColors[n.toLowerCase()])
        .filter(Boolean)
    );
    const available = PLAYER_PALETTE.filter((c) => !used.has(c));
    const pool = available.length > 0 ? available : PLAYER_PALETTE;
    const chosen = pool[secureRandomInt(pool.length)];
    state.playerColors[key] = chosen;
    return chosen;
  }

  function getPlayerColor(name) {
    return ensurePlayerColor(name);
  }

  function clearRevealTimer() {
    if (state.revealTimerId !== null) {
      clearTimeout(state.revealTimerId);
      state.revealTimerId = null;
    }
  }

  function clearExecTimers() {
    state.execStepTimers.forEach((id) => clearTimeout(id));
    state.execStepTimers = [];
  }

  // -----------------------------
  // CRYPTO RANDOM & WEIGHTED ROLE ENGINE
  // -----------------------------
  function secureRandomFloat() {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      return arr[0] / 4294967296;
    }
    return Math.random();
  }

  function secureRandomInt(max) {
    return Math.floor(secureRandomFloat() * max);
  }

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function dealWeightedRoles(playerNames, config) {
    const N = playerNames.length;
    const histories = playerNames.map((name) => state.roleHistory[name.toLowerCase()] || null);

    const assignments = [];
    const current = new Array(N);

    function enumerate(idx, remL, remF, remH) {
      if (idx === N) {
        assignments.push(current.slice());
        return;
      }
      if (remL > 0) {
        current[idx] = 'liberal';
        enumerate(idx + 1, remL - 1, remF, remH);
      }
      if (remF > 0) {
        current[idx] = 'fascist';
        enumerate(idx + 1, remL, remF - 1, remH);
      }
      if (remH > 0) {
        current[idx] = 'hitler';
        enumerate(idx + 1, remL, remF, remH - 1);
      }
    }

    enumerate(0, config.liberals, config.fascists, config.hitler);

    let totalWeight = 0;
    const weights = new Float64Array(assignments.length);

    for (let a = 0; a < assignments.length; a++) {
      const roles = assignments[a];
      let w = 1;
      for (let i = 0; i < N; i++) {
        const hist = histories[i];
        if (!hist) continue;
        const role = roles[i];
        const team = role === 'liberal' ? 'liberal' : 'fascist';

        if (role === hist.lastRole) {
          const streakIdx = Math.min(hist.roleStreak, ROLE_STREAK_MULTS.length - 1);
          w *= ROLE_STREAK_MULTS[streakIdx];
        } else if (team === 'fascist' && hist.lastTeam === 'fascist') {
          w *= Math.pow(FASCIST_TEAM_ALPHA, hist.teamStreak);
        }
      }
      weights[a] = w;
      totalWeight += w;
    }

    let pick = secureRandomFloat() * totalWeight;
    let chosen = assignments[assignments.length - 1];
    for (let a = 0; a < assignments.length; a++) {
      pick -= weights[a];
      if (pick <= 0) {
        chosen = assignments[a];
        break;
      }
    }

    return chosen;
  }

  function recordRoleHistory(players) {
    players.forEach((p) => {
      const key = p.name.toLowerCase();
      const prev = state.roleHistory[key];
      const roleStreak = prev && prev.lastRole === p.role ? prev.roleStreak + 1 : 1;
      const teamStreak = prev && prev.lastTeam === p.party ? prev.teamStreak + 1 : 1;
      state.roleHistory[key] = {
        lastRole: p.role,
        roleStreak,
        lastTeam: p.party,
        teamStreak
      };
    });
    savePrefs();
  }

  // -----------------------------
  // PROCEDURAL + REAL FIREARM WEB AUDIO ENGINE (AMBIENCE + SUSPENSE + SFX)
  // -----------------------------
  const AudioEngine = (() => {
    let ctx = null;
    let reverbNode = null;
    let sfxBuffers = {};
    let sfxLoaded = false;
    // Suspense
    let suspenseNodes = null;
    let beatTimer = null;
    let beatIntervalMs = 880;
    let isSuspenseActive = false;
    // Background Ambience
    let ambienceNodes = null;
    let activeAmbienceTheme = 'off';
    let ambienceDucked = false;
    let ambienceMood = 'table'; // 'setup' | 'reveal' | 'table'

    function buildHallReverb(ac) {
      const len = Math.floor(ac.sampleRate * 1.9);
      const ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          const t = i / ac.sampleRate;
          const early = (t > 0.018 && t < 0.09) ? 0.65 : 0.38;
          d[i] = (Math.random() * 2 - 1) * early * Math.exp(-t * 2.6);
        }
      }
      const conv = ac.createConvolver();
      conv.buffer = ir;
      return conv;
    }

    function getCtx() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      if (!ctx) {
        ctx = new AudioContextClass();
        reverbNode = buildHallReverb(ctx);
      }
      if (ctx.state === 'suspended') {
        try { ctx.resume(); } catch (_) {}
      }
      return ctx;
    }

    let sfxLoadPromise = null;

    function decodeAudioCompat(ac, arrayBuf) {
      return new Promise((resolve, reject) => {
        try {
          const maybePromise = ac.decodeAudioData(
            arrayBuf,
            (decoded) => resolve(decoded),
            (err) => reject(err)
          );
          if (maybePromise && typeof maybePromise.then === 'function') {
            maybePromise.then(resolve, reject);
          }
        } catch (err) {
          reject(err);
        }
      });
    }

    function loadFirearmBuffers() {
      if (sfxLoaded) return Promise.resolve();
      if (sfxLoadPromise) return sfxLoadPromise;
      const ac = getCtx();
      if (!ac) return Promise.resolve();
      const map = {
        bullet: './audio/bullet-load.wav',
        snap: './audio/cylinder-snap.wav',
        cock: './audio/hammer-cock.wav',
        shot: './audio/revolver-shot.wav'
      };
      sfxLoadPromise = Promise.all(Object.entries(map).map(async ([key, url]) => {
        try {
          const res = await fetch(url);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          const decoded = await Promise.race([
            decodeAudioCompat(ac, arr),
            new Promise((resolve) => setTimeout(() => resolve(null), 2500))
          ]);
          if (decoded) sfxBuffers[key] = decoded;
        } catch (_) {}
      })).then(() => {
        sfxLoaded = true;
      }).catch(() => {});
      return sfxLoadPromise;
    }

    function playMetallicNoiseFallback(freq = 2800, dur = 0.035, vol = 0.25) {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * (dur * 0.25)));
        }
        const src = ac.createBufferSource();
        src.buffer = buf;
        const bp = ac.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(freq, now);
        bp.Q.setValueAtTime(2.2, now);
        const g = ac.createGain();
        g.gain.setValueAtTime(vol, now);
        src.connect(bp);
        bp.connect(g);
        g.connect(ac.destination);
        src.start(now);
      } catch (_) {}
    }

    function playSample(key, { rate = 1.0, gain = 1.0, filterHz = null, duration = null } = {}) {
      try {
        const ac = getCtx();
        const buf = sfxBuffers[key];
        if (!ac || !buf) return false;
        const now = ac.currentTime;
        const src = ac.createBufferSource();
        src.buffer = buf;
        src.playbackRate.setValueAtTime(rate, now);

        const g = ac.createGain();
        g.gain.setValueAtTime(gain, now);

        if (filterHz) {
          const hp = ac.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.setValueAtTime(filterHz, now);
          src.connect(hp);
          hp.connect(g);
        } else {
          src.connect(g);
        }
        g.connect(ac.destination);
        src.start(now);
        if (duration) src.stop(now + duration);
        return true;
      } catch (_) {
        return false;
      }
    }

    function playBulletLoad(idx = 0) {
      const jitter = 0.93 + ((idx * 37) % 13) * 0.01;
      if (!playSample('bullet', { rate: jitter, gain: 0.92 })) {
        playMetallicNoiseFallback(2600 + idx * 60, 0.04, 0.28);
      }
    }

    function playCylinderSnap() {
      if (!playSample('snap', { rate: 0.92, gain: 1.05 })) {
        playMetallicNoiseFallback(1500, 0.06, 0.45);
      }
    }

    function playRatchetTick(vol = 0.44, rate = 1.65) {
      if (!playSample('cock', { rate, gain: vol, filterHz: 950, duration: 0.048 })) {
        playMetallicNoiseFallback(3400, 0.018, vol * 0.6);
      }
    }

    function playHammerCock() {
      if (!playSample('cock', { rate: 0.88, gain: 1.05 })) {
        playMetallicNoiseFallback(2900, 0.04, 0.42);
      }
    }

    function createBrownNoiseBuffer(ac, seconds = 4) {
      const length = Math.floor(ac.sampleRate * seconds);
      const buffer = ac.createBuffer(1, length, ac.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.8;
      }
      return buffer;
    }

    function getMoodMultiplier() {
      if (ambienceMood === 'setup') return 0.68;
      if (ambienceMood === 'reveal') return 0.92;
      return 1.0;
    }

    function applyAmbienceMoodFilter() {
      if (!ambienceNodes || !ctx || !ambienceNodes.toneFilter) return;
      const now = ctx.currentTime;
      let freq = 520;
      if (activeAmbienceTheme.startsWith('reveal:')) {
        freq = 360;
      } else if (activeAmbienceTheme.startsWith('rain:')) {
        freq = ambienceMood === 'setup' ? 350 : 560;
      } else if (activeAmbienceTheme.startsWith('parlor:')) {
        freq = ambienceMood === 'setup' ? 185 : 290;
      }
      try {
        ambienceNodes.toneFilter.frequency.setTargetAtTime(freq, now, 0.5);
      } catch (_) {}
    }

    // Distinct background ambience:
    // - Role Reveal phase ('reveal'): mysterious secret-dossier noir pad + gentle breathing pulse
    // - Live Game phase ('table'/'president'): user-selected Rain or Parlor ambience
    function startAmbience(theme, volume = state.ambienceVolume, mood = ambienceMood) {
      ambienceMood = mood;
      if (theme === 'off') {
        stopAmbience();
        return;
      }
      const modeKey = mood === 'reveal' ? `reveal:${theme}` : `${theme}:game`;
      if (ambienceNodes && activeAmbienceTheme === modeKey) {
        applyAmbienceMoodFilter();
        setAmbienceVolume(volume);
        return;
      }
      stopAmbience();

      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        const master = ac.createGain();
        const targetGain = ambienceDucked ? 0.0001 : Math.max(0.006, volume * 0.20 * getMoodMultiplier());
        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(targetGain, now + 0.95);
        master.connect(ac.destination);

        const sources = [];
        let toneFilter = null;

        if (mood === 'reveal') {
          // Dedicated Role-Reveal Ambience: hushed mysterious minor-chord briefing pad + soft air texture
          const airSrc = ac.createBufferSource();
          airSrc.buffer = createBrownNoiseBuffer(ac, 4);
          airSrc.loop = true;

          const airBp = ac.createBiquadFilter();
          airBp.type = 'bandpass';
          airBp.frequency.setValueAtTime(360, now);
          airBp.Q.setValueAtTime(0.9, now);
          toneFilter = airBp;

          const airGain = ac.createGain();
          airGain.gain.setValueAtTime(0.24, now);
          airSrc.connect(airBp);
          airBp.connect(airGain);
          airGain.connect(master);
          airSrc.start(now);
          sources.push(airSrc);

          // Slow breathing LFO modulating a warm dark D-minor intrigue pad (D3, F3, A3)
          const padGain = ac.createGain();
          padGain.gain.setValueAtTime(0.18, now);
          const padFilter = ac.createBiquadFilter();
          padFilter.type = 'lowpass';
          padFilter.frequency.setValueAtTime(340, now);
          padFilter.connect(padGain);
          padGain.connect(master);

          const lfo = ac.createOscillator();
          const lfoDepth = ac.createGain();
          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(0.22, now); // slow ~4.5s breath
          lfoDepth.gain.setValueAtTime(0.055, now);
          lfo.connect(lfoDepth);
          lfoDepth.connect(padGain.gain);
          lfo.start(now);
          sources.push(lfo);

          [146.83, 174.61, 220.0].forEach((freq, idx) => {
            const osc = ac.createOscillator();
            const g = ac.createGain();
            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, now);
            g.gain.setValueAtTime(idx === 0 ? 0.42 : (idx === 1 ? 0.24 : 0.26), now);
            osc.connect(g);
            g.connect(padFilter);
            osc.start(now);
            sources.push(osc);
          });
        } else if (theme === 'rain') {
          const src = ac.createBufferSource();
          src.buffer = createBrownNoiseBuffer(ac, 5);
          src.loop = true;

          const lp = ac.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(520, now);
          toneFilter = lp;

          const hp = ac.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.setValueAtTime(95, now);

          src.connect(lp);
          lp.connect(hp);
          hp.connect(master);
          src.start(now);
          sources.push(src);
        } else if (theme === 'parlor') {
          const noiseSrc = ac.createBufferSource();
          noiseSrc.buffer = createBrownNoiseBuffer(ac, 4);
          noiseSrc.loop = true;

          const noiseFilter = ac.createBiquadFilter();
          noiseFilter.type = 'lowpass';
          noiseFilter.frequency.setValueAtTime(240, now);
          toneFilter = noiseFilter;

          const noiseGain = ac.createGain();
          noiseGain.gain.setValueAtTime(0.45, now);

          noiseSrc.connect(noiseFilter);
          noiseFilter.connect(noiseGain);
          noiseGain.connect(master);
          noiseSrc.start(now);
          sources.push(noiseSrc);

          [110, 164.81].forEach((freq) => {
            const osc = ac.createOscillator();
            const g = ac.createGain();
            const f = ac.createBiquadFilter();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            f.type = 'lowpass';
            f.frequency.setValueAtTime(260, now);
            g.gain.setValueAtTime(0.11, now);
            osc.connect(f);
            f.connect(g);
            g.connect(master);
            osc.start(now);
            sources.push(osc);
          });
        }

        ambienceNodes = { master, sources, toneFilter };
        activeAmbienceTheme = modeKey;
        applyAmbienceMoodFilter();
      } catch (_) {}
    }

    function setAmbienceVolume(volume) {
      if (!ambienceNodes || !ctx) return;
      try {
        const target = ambienceDucked ? 0.0001 : Math.max(0.006, volume * 0.20 * getMoodMultiplier());
        ambienceNodes.master.gain.setTargetAtTime(target, ctx.currentTime, 0.25);
      } catch (_) {}
    }

    function duckAmbience(duck) {
      ambienceDucked = duck;
      setAmbienceVolume(state.ambienceVolume);
    }

    function stopAmbience() {
      activeAmbienceTheme = 'off';
      if (!ambienceNodes) return;
      const nodes = ambienceNodes;
      ambienceNodes = null;
      try {
        if (ctx) {
          const now = ctx.currentTime;
          nodes.master.gain.cancelScheduledValues(now);
          nodes.master.gain.setValueAtTime(Math.max(0.0001, nodes.master.gain.value), now);
          nodes.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
          setTimeout(() => {
            nodes.sources.forEach((s) => { try { s.stop(); } catch (_) {} });
            try { nodes.master.disconnect(); } catch (_) {}
          }, 400);
        }
      } catch (_) {}
    }

    // Suspense thriller loop for Investigate & Execute (escalating heartbeat + dissonant strings)
    function playHeartbeatThump(ac, masterGain, intensity = 1) {
      const now = ac.currentTime;
      [0, 0.14].forEach((offset, idx) => {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'sine';
        const startFreq = idx === 0 ? 84 : 66;
        osc.frequency.setValueAtTime(startFreq, now + offset);
        osc.frequency.exponentialRampToValueAtTime(29, now + offset + 0.14);

        const peak = (idx === 0 ? 0.30 : 0.19) * intensity;
        g.gain.setValueAtTime(0.0001, now + offset);
        g.gain.linearRampToValueAtTime(peak, now + offset + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.19);

        osc.connect(g);
        g.connect(masterGain);
        osc.start(now + offset);
        osc.stop(now + offset + 0.21);
      });
    }

    function scheduleNextBeat() {
      if (!isSuspenseActive || !suspenseNodes) return;
      const ac = getCtx();
      if (!ac) return;
      const intensity = beatIntervalMs < 380 ? 1.5 : 1.08;
      playHeartbeatThump(ac, suspenseNodes.master, intensity);
      beatTimer = setTimeout(scheduleNextBeat, beatIntervalMs);
    }

    function startSuspense(initialIntervalMs = 950) {
      try {
        stopSuspense(false, true);
        duckAmbience(true);
        const ac = getCtx();
        if (!ac) return;

        isSuspenseActive = true;
        beatIntervalMs = initialIntervalMs;

        const now = ac.currentTime;
        const master = ac.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(0.92, now + 0.35);
        master.connect(ac.destination);

        const filter = ac.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, now);
        filter.Q.setValueAtTime(4.0, now);
        filter.connect(master);

        const drone1 = ac.createOscillator();
        const drone2 = ac.createOscillator();
        const droneGain = ac.createGain();
        drone1.type = 'sawtooth';
        drone2.type = 'sawtooth';
        drone1.frequency.setValueAtTime(52, now);
        drone2.frequency.setValueAtTime(54.6, now);
        droneGain.gain.setValueAtTime(0.085, now);

        drone1.connect(droneGain);
        drone2.connect(droneGain);
        droneGain.connect(filter);

        // Creeping dissonant minor-2nd thriller strings
        const riser1 = ac.createOscillator();
        const riser2 = ac.createOscillator();
        const riserFilter = ac.createBiquadFilter();
        const riserGain = ac.createGain();
        riser1.type = 'sawtooth';
        riser2.type = 'triangle';
        riser1.frequency.setValueAtTime(210, now);
        riser2.frequency.setValueAtTime(222.5, now);
        riserFilter.type = 'bandpass';
        riserFilter.frequency.setValueAtTime(580, now);
        riserFilter.Q.setValueAtTime(3.2, now);
        riserGain.gain.setValueAtTime(0.008, now);

        riser1.connect(riserFilter);
        riser2.connect(riserFilter);
        riserFilter.connect(riserGain);
        riserGain.connect(master);

        drone1.start(now);
        drone2.start(now);
        riser1.start(now);
        riser2.start(now);

        suspenseNodes = { master, drone1, drone2, riser1, riser2, riserFilter, riserGain, filter };
        scheduleNextBeat();
      } catch (_) {}
    }

    function setSuspensePace(ms, level0to1 = null) {
      beatIntervalMs = Math.max(210, ms);
      if (suspenseNodes && ctx) {
        try {
          const now = ctx.currentTime;
          if (typeof level0to1 === 'number') {
            const f1 = 210 + level0to1 * 390;
            const f2 = f1 * 1.062;
            suspenseNodes.riser1.frequency.setTargetAtTime(f1, now, 0.32);
            suspenseNodes.riser2.frequency.setTargetAtTime(f2, now, 0.32);
            suspenseNodes.riserFilter.frequency.setTargetAtTime(580 + level0to1 * 1800, now, 0.32);
            suspenseNodes.riserGain.gain.setTargetAtTime(0.015 + level0to1 * 0.095, now, 0.28);
            suspenseNodes.filter.frequency.setTargetAtTime(200 + level0to1 * 320, now, 0.28);
          } else {
            const targetCut = ms < 420 ? 380 : 230;
            suspenseNodes.filter.frequency.setTargetAtTime(targetCut, now, 0.2);
          }
        } catch (_) {}
      }
    }

    function stopSuspense(restoreAmbience = true, abrupt = false) {
      isSuspenseActive = false;
      if (beatTimer !== null) {
        clearTimeout(beatTimer);
        beatTimer = null;
      }
      if (restoreAmbience) duckAmbience(false);
      if (!suspenseNodes) return;
      const nodes = suspenseNodes;
      suspenseNodes = null;
      try {
        if (ctx) {
          const now = ctx.currentTime;
          nodes.master.gain.cancelScheduledValues(now);
          if (abrupt) {
            nodes.master.gain.setValueAtTime(0.0001, now);
            nodes.drone1.stop(now + 0.02);
            nodes.drone2.stop(now + 0.02);
            nodes.riser1.stop(now + 0.02);
            nodes.riser2.stop(now + 0.02);
          } else {
            nodes.master.gain.setValueAtTime(Math.max(0.0001, nodes.master.gain.value), now);
            nodes.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
            setTimeout(() => {
              try {
                nodes.drone1.stop();
                nodes.drone2.stop();
                nodes.riser1.stop();
                nodes.riser2.stop();
                nodes.master.disconnect();
              } catch (_) {}
            }, 200);
          }
        }
      } catch (_) {}
    }

    // Thunderous impactful real revolver gunshot (real CC0 shot + chest boost + sub punch + hall reverb)
    function playGunshot() {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;

        const master = ac.createGain();
        master.gain.setValueAtTime(1.15, now);

        const comp = ac.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-10, now);
        comp.knee.setValueAtTime(12, now);
        comp.ratio.setValueAtTime(8, now);
        comp.attack.setValueAtTime(0.001, now);
        comp.release.setValueAtTime(0.18, now);
        master.connect(comp);
        comp.connect(ac.destination);

        if (sfxBuffers.shot) {
          const dry = ac.createBufferSource();
          dry.buffer = sfxBuffers.shot;
          dry.playbackRate.setValueAtTime(0.92, now);

          const lowBoost = ac.createBiquadFilter();
          lowBoost.type = 'lowshelf';
          lowBoost.frequency.setValueAtTime(280, now);
          lowBoost.gain.setValueAtTime(8, now);

          const presence = ac.createBiquadFilter();
          presence.type = 'peaking';
          presence.frequency.setValueAtTime(2400, now);
          presence.Q.setValueAtTime(0.9, now);
          presence.gain.setValueAtTime(4.5, now);

          const dryGain = ac.createGain();
          dryGain.gain.setValueAtTime(1.4, now);

          dry.connect(lowBoost);
          lowBoost.connect(presence);
          presence.connect(dryGain);
          dryGain.connect(master);

          if (reverbNode) {
            const wetGain = ac.createGain();
            wetGain.gain.setValueAtTime(0.85, now);
            const wetLp = ac.createBiquadFilter();
            wetLp.type = 'lowpass';
            wetLp.frequency.setValueAtTime(1600, now);
            presence.connect(reverbNode);
            reverbNode.connect(wetLp);
            wetLp.connect(wetGain);
            wetGain.connect(master);
          }

          dry.start(now);
        }

        // Deep chest-rattling sub-bass shockwave thump
        const sub = ac.createOscillator();
        const sg = ac.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(155, now);
        sub.frequency.exponentialRampToValueAtTime(28, now + 0.24);
        sg.gain.setValueAtTime(0.95, now);
        sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
        sub.connect(sg);
        sg.connect(master);
        sub.start(now);
        sub.stop(now + 0.36);

        // Crisp initial supersonic muzzle crack
        const snapLen = Math.floor(ac.sampleRate * 0.045);
        const snapBuf = ac.createBuffer(1, snapLen, ac.sampleRate);
        const sd = snapBuf.getChannelData(0);
        for (let i = 0; i < snapLen; i++) {
          sd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.008));
        }
        const snapSrc = ac.createBufferSource();
        snapSrc.buffer = snapBuf;
        const snapHp = ac.createBiquadFilter();
        snapHp.type = 'highpass';
        snapHp.frequency.setValueAtTime(1600, now);
        const snapG = ac.createGain();
        snapG.gain.setValueAtTime(0.8, now);
        snapSrc.connect(snapHp);
        snapHp.connect(snapG);
        snapG.connect(master);
        snapSrc.start(now);
      } catch (_) {}
    }

    function playHitlerVictory() {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
        notes.forEach((freq, idx) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          gain.gain.setValueAtTime(0.0001, now + idx * 0.07);
          gain.gain.linearRampToValueAtTime(0.11, now + idx * 0.07 + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 1.1);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 1.15);
        });
      } catch (_) {}
    }

    // Distinct Discussion Timer mechanical tick-tock (smoothly accelerates as time runs low)
    let tickTimeout = null;
    let tickToggle = false;
    let tickActive = false;

    function playSingleClockTick(urgentRatio) {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const filter = ac.createBiquadFilter();
        const gain = ac.createGain();

        tickToggle = !tickToggle;
        const baseFreq = tickToggle ? 880 : 710;
        const freq = baseFreq + urgentRatio * 240;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + 0.032);

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(freq * 1.15, now);
        filter.Q.setValueAtTime(2.6, now);

        const peak = 0.065 + urgentRatio * 0.075;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peak, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } catch (_) {}
    }

    function startTimerTicks(getTimerSnapshot) {
      stopTimerTicks();
      tickActive = true;

      function scheduleTick() {
        if (!tickActive) return;
        const snap = getTimerSnapshot();
        if (!snap || !snap.running || snap.remaining <= 0 || snap.total <= 0) {
          stopTimerTicks();
          return;
        }

        const ratio = Math.max(0, Math.min(1, snap.remaining / snap.total));
        // Smoothly accelerate from 1000ms down to 220ms as remaining fraction drops
        // Noticeable speed-up once below 50% remaining and especially in final 15s
        const urgency = Math.max(0, 1 - ratio);
        const finalUrgency = snap.remaining <= 15 ? (15 - snap.remaining) / 15 : 0;
        const combined = Math.min(1, Math.max(urgency * 0.72, finalUrgency));

        playSingleClockTick(combined);

        let nextDelay = 1000 - Math.round(620 * Math.pow(urgency, 1.5));
        if (snap.remaining <= 15) {
          nextDelay = Math.min(nextDelay, Math.round(520 - 300 * finalUrgency));
        }
        nextDelay = Math.max(210, nextDelay);

        tickTimeout = setTimeout(scheduleTick, nextDelay);
      }

      scheduleTick();
    }

    function stopTimerTicks() {
      tickActive = false;
      if (tickTimeout !== null) {
        clearTimeout(tickTimeout);
        tickTimeout = null;
      }
    }

    function playTimerBell() {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        [0, 0.22].forEach((offset) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, now + offset);
          gain.gain.setValueAtTime(0.0001, now + offset);
          gain.gain.linearRampToValueAtTime(0.16, now + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.55);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.6);
        });
      } catch (_) {}
    }

    // Tactile Mechanical Click Detents on Slide Drag (forward = rising clicks, backward = softer falling clicks)
    let lastSlideDetent = 0;

    function playMechanicalClick(freq = 1600, vol = 0.22) {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;

        // Short crisp percussive click transient
        const len = Math.floor(ac.sampleRate * 0.018);
        const buf = ac.createBuffer(1, len, ac.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.0028));
        }
        const src = ac.createBufferSource();
        src.buffer = buf;

        const bp = ac.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(freq, now);
        bp.Q.setValueAtTime(2.6, now);

        const g = ac.createGain();
        g.gain.setValueAtTime(vol, now);

        src.connect(bp);
        bp.connect(g);
        g.connect(ac.destination);
        src.start(now);

        // Subtle wooden/metallic body knock
        const knock = ac.createOscillator();
        const kg = ac.createGain();
        knock.type = 'triangle';
        knock.frequency.setValueAtTime(freq * 0.28, now);
        knock.frequency.exponentialRampToValueAtTime(110, now + 0.022);
        kg.gain.setValueAtTime(vol * 0.45, now);
        kg.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
        knock.connect(kg);
        kg.connect(ac.destination);
        knock.start(now);
        knock.stop(now + 0.028);
      } catch (_) {}
    }

    function updateSlideCharge(progress) {
      const p = Math.max(0, Math.min(1, progress));
      const detent = Math.floor(p * 8);
      if (detent === lastSlideDetent) return;
      const goingForward = detent > lastSlideDetent;
      lastSlideDetent = detent;
      if (detent <= 0) return;

      const freq = 1150 + detent * 165;
      const vol = goingForward ? (0.14 + detent * 0.022) : (0.08 + detent * 0.012);
      playMechanicalClick(freq, vol);
    }

    function stopSlideCharge() {
      lastSlideDetent = 0;
    }

    // Identical fixed-duration (0.70s) tactile lock-click + card flip sound for EVERY role (zero audio tell!)
    function playRevealCommitSound(bright = false) {
      stopSlideCharge();
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;

        // Crisp double mechanical latch click
        playMechanicalClick(bright ? 2400 : 2100, 0.34);
        setTimeout(() => playMechanicalClick(bright ? 3100 : 2750, 0.38), 75);

        // Subtle fixed-duration crisp card-turn air swish (0.60s, identical for every player)
        const swishLen = Math.floor(ac.sampleRate * 0.42);
        const swishBuf = ac.createBuffer(1, swishLen, ac.sampleRate);
        const sd = swishBuf.getChannelData(0);
        for (let i = 0; i < swishLen; i++) {
          const env = Math.sin((i / swishLen) * Math.PI);
          sd[i] = (Math.random() * 2 - 1) * env * 0.35;
        }
        const swishSrc = ac.createBufferSource();
        swishSrc.buffer = swishBuf;
        const bp = ac.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(900, now + 0.08);
        bp.frequency.exponentialRampToValueAtTime(1900, now + 0.28);
        bp.frequency.exponentialRampToValueAtTime(700, now + 0.50);
        bp.Q.setValueAtTime(1.4, now + 0.08);
        const sg = ac.createGain();
        sg.gain.setValueAtTime(0.18, now + 0.08);
        swishSrc.connect(bp);
        bp.connect(sg);
        sg.connect(ac.destination);
        swishSrc.start(now + 0.08);
      } catch (_) {}
    }

    // Distinct Game-Start Cue when transitioning from Role Reveal into Live Game
    function playGameStartChime() {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        const notes = [196.0, 293.66, 392.0, 493.88];
        notes.forEach((freq, idx) => {
          const osc = ac.createOscillator();
          const g = ac.createGain();
          osc.type = idx === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.075);
          g.gain.setValueAtTime(0.0001, now + idx * 0.075);
          g.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.09, now + idx * 0.075 + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.075 + 0.95);
          osc.connect(g);
          g.connect(ac.destination);
          osc.start(now + idx * 0.075);
          osc.stop(now + idx * 0.075 + 1.0);
        });
      } catch (_) {}
    }

    return {
      loadFirearmBuffers,
      playBulletLoad,
      playCylinderSnap,
      playRatchetTick,
      playHammerCock,
      startAmbience,
      setAmbienceVolume,
      duckAmbience,
      stopAmbience,
      startSuspense,
      setSuspensePace,
      stopSuspense,
      playGunshot,
      playHitlerVictory,
      startTimerTicks,
      stopTimerTicks,
      playTimerBell,
      updateSlideCharge,
      stopSlideCharge,
      playRevealCommitSound,
      playGameStartChime
    };
  })();

  function triggerHaptic(pattern = 12) {
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  // -----------------------------
  // DOM REFERENCES
  // -----------------------------
  const els = {
    btnBack: document.getElementById('btn-back'),
    btnSettings: document.getElementById('btn-settings'),
    btnRules: document.getElementById('btn-rules'),
    screens: {
      home: document.getElementById('screen-home'),
      setup: document.getElementById('screen-setup'),
      reveal: document.getElementById('screen-reveal'),
      president: document.getElementById('screen-president'),
      table: document.getElementById('screen-table')
    },
    btnResumeGame: document.getElementById('btn-resume-game'),
    btnHomeRestart: document.getElementById('btn-home-restart'),
    btnStartSetup: document.getElementById('btn-start-setup'),
    // Setup
    formAddPlayer: document.getElementById('form-add-player'),
    btnTakePhoto: document.getElementById('btn-take-photo'),
    cameraBtnIcon: document.getElementById('camera-btn-icon'),
    cameraBtnPreview: document.getElementById('camera-btn-preview'),
    inputPlayerPhoto: document.getElementById('input-player-photo'),
    photoHintLine: document.getElementById('photo-hint-line'),
    inputPlayerName: document.getElementById('input-player-name'),
    setupError: document.getElementById('setup-error'),
    summaryCount: document.getElementById('summary-count'),
    countLiberals: document.getElementById('count-liberals'),
    countFascists: document.getElementById('count-fascists'),
    countHitler: document.getElementById('count-hitler'),
    intelRuleBanner: document.getElementById('intel-rule-banner'),
    playerList: document.getElementById('player-list'),
    btnClearPlayers: document.getElementById('btn-clear-players'),
    btnDealRoles: document.getElementById('btn-deal-roles'),
    // Reveal (Unified 3D Flip Card)
    revealCounter: document.getElementById('reveal-counter'),
    revealPips: document.getElementById('reveal-pips'),
    sealedPlayerAvatar: document.getElementById('sealed-player-avatar'),
    sealedPlayerName: document.getElementById('sealed-player-name'),
    flipCard: document.getElementById('flip-card'),
    roleCard: document.getElementById('role-card'),
    revealSliderWrap: document.getElementById('reveal-slider-wrap'),
    roleSlider: document.getElementById('role-slider'),
    btnNextPlayer: document.getElementById('btn-next-player'),
    // First President Screen
    presRevealAvatar: document.getElementById('pres-reveal-avatar'),
    presRevealName: document.getElementById('pres-reveal-name'),
    btnRerollPres: document.getElementById('btn-reroll-pres'),
    btnGoTable: document.getElementById('btn-go-table'),
    // Table
    gameoverHero: document.getElementById('gameover-hero'),
    gameoverDove: document.getElementById('gameover-dove'),
    gameoverSub: document.getElementById('gameover-sub'),
    tableMetaBar: document.getElementById('table-meta-bar'),
    powersGrid: document.getElementById('powers-grid'),
    tableFooter: document.getElementById('table-footer'),
    btnRestartSame: document.getElementById('btn-restart-same'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    // Timer
    timerCard: document.getElementById('timer-card'),
    timerStatus: document.getElementById('timer-status'),
    timerReadout: document.getElementById('timer-readout'),
    timerBarFill: document.getElementById('timer-bar-fill'),
    timerControls: document.getElementById('timer-controls'),
    btnTimerToggle: document.getElementById('btn-timer-toggle'),
    btnTimerRestart: document.getElementById('btn-timer-restart'),
    btnTimerReset: document.getElementById('btn-timer-reset'),
    // Modal
    modalOverlay: document.getElementById('modal-overlay'),
    modalSheet: document.getElementById('modal-sheet'),
    modalTitle: document.getElementById('modal-title'),
    modalBody: document.getElementById('modal-body'),
    btnModalClose: document.getElementById('btn-modal-close'),
    // Full-screen Animated Revolver Execution Overlay
    execOverlay: document.getElementById('exec-overlay'),
    execBlackout: document.getElementById('exec-blackout'),
    execAimStage: document.getElementById('exec-aim-stage'),
    execCameraRig: document.getElementById('exec-camera-rig'),
    execStatusLine: document.getElementById('exec-status-line'),
    execCylStage: document.getElementById('exec-cyl-stage'),
    execCylRotor: document.getElementById('exec-cyl-rotor'),
    execCylCaption: document.getElementById('exec-cyl-caption'),
    execAimView: document.getElementById('exec-aim-view'),
    execGunWrap: document.getElementById('exec-gun-wrap'),
    execTopHammer: document.getElementById('exec-top-hammer'),
    execTopCylFlutes: document.getElementById('exec-top-cyl-flutes'),
    execMuzzleBlast: document.getElementById('exec-muzzle-blast'),
    execBarrelGlow: document.getElementById('exec-barrel-glow'),
    execCountdown: document.getElementById('exec-countdown-badge'),
    execControls: document.getElementById('exec-controls'),
    execSlider: document.getElementById('exec-slider'),
    btnExecChange: document.getElementById('btn-exec-change'),
    execFiringNote: document.getElementById('exec-firing-note'),
    execResultStage: document.getElementById('exec-result-stage'),
    execResultCard: document.getElementById('exec-result-card'),
    btnExecFinish: document.getElementById('btn-exec-finish')
  };

  // -----------------------------
  // NAVIGATION & SAFE RESETS
  // -----------------------------
  function syncAmbienceForScreen() {
    if (state.ambienceTheme === 'off' || state.screen === 'home') {
      AudioEngine.stopAmbience();
      return;
    }
    if (state.screen === 'setup' || state.screen === 'reveal' || state.screen === 'president' || state.screen === 'table') {
      const mood = state.screen === 'president' ? 'table' : state.screen;
      AudioEngine.startAmbience(state.ambienceTheme, state.ambienceVolume, mood);
    }
  }

  function updateHomeButtons() {
    const hasActive = Boolean(state.game && state.game.rolesFinished);
    const hasSavedPlayers = state.playerNames.length > 0;
    els.btnResumeGame.classList.toggle('hidden', !hasActive);
    els.btnHomeRestart.classList.toggle('hidden', !hasSavedPlayers || hasActive);
    els.btnStartSetup.classList.toggle('btn-primary', !hasSavedPlayers || hasActive);
    els.btnStartSetup.classList.toggle('btn-secondary', hasSavedPlayers && !hasActive);
  }

  function showScreen(name) {
    clearAllRevealTimers();
    AudioEngine.stopSuspense(false);
    state.screen = name;
    Object.entries(els.screens).forEach(([key, el]) => {
      el.classList.toggle('active', key === name);
    });
    els.btnBack.classList.toggle('hidden', name === 'home');
    updateHomeButtons();
    syncAmbienceForScreen();
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (name === 'setup') renderSetup();
    if (name === 'reveal') renderRevealStep();
    if (name === 'president') renderPresidentScreen();
    if (name === 'table') renderTableDashboard();
  }

  function startFreshFromZero() {
    clearAllRevealTimers();
    stopDiscussionTimer();
    AudioEngine.stopSuspense(false);
    state.playerNames = [];
    state.playerColors = {};
    state.playerPhotos = {};
    state.pendingPhoto = null;
    state.photoEditTarget = null;
    state.roleHistory = {};
    state.game = null;
    savePrefs();
    updatePendingPhotoUI();
    showSetupError('');
    showScreen('setup');
  }

  function restartKeepingPlayers() {
    clearAllRevealTimers();
    stopDiscussionTimer();
    AudioEngine.stopSuspense(false);
    state.game = null;
    showSetupError('');
    showScreen('setup');
  }

  function confirmSafeReset(mode) {
    const isRestart = mode === 'restart';
    openModal(
      isRestart ? '¿Reiniciar partida?' : '¿Nueva partida desde 0?',
      `
        <p class="modal-note">${
          isRestart
            ? 'Se perderán los roles actuales, pero se mantendrán los jugadores (y el historial antirrepetición) para agregar o quitar personas.'
            : 'Se perderá la partida actual y se borrará toda la lista de jugadores.'
        }</p>
        <button class="btn btn-primary" type="button" id="btn-confirm-danger">
          ${isRestart ? 'Sí, reiniciar' : 'Sí, borrar todo'}
        </button>
        <button class="btn btn-secondary" type="button" id="btn-cancel-danger">Cancelar</button>
      `,
      { locked: false, fullscreen: false }
    );

    document.getElementById('btn-cancel-danger').addEventListener('click', () => closeModal(true));
    document.getElementById('btn-confirm-danger').addEventListener('click', () => {
      closeModal(true);
      if (isRestart) restartKeepingPlayers();
      else startFreshFromZero();
    });
  }

  // -----------------------------
  // SLIDE-TO-REVEAL CONTROLLER (SILENT)
  // -----------------------------
  function createSliderController(trackEl, onUnlock, onProgress = null, onCancel = null) {
    const thumb = trackEl.querySelector('.slide-thumb');
    const fill = trackEl.querySelector('.slide-fill');
    const label = trackEl.querySelector('.slide-label');
    const chevrons = trackEl.querySelector('.slide-chevrons');

    let dragging = false;
    let startX = 0;
    let currentOffset = 0;
    let maxTravel = 1;
    let unlocked = false;

    function measure() {
      const trackWidth = trackEl.clientWidth;
      const thumbWidth = thumb.offsetWidth || 52;
      maxTravel = Math.max(1, trackWidth - thumbWidth - 10);
    }

    function updateVisual(offset, snapping = false) {
      const clamped = Math.max(0, Math.min(offset, maxTravel));
      currentOffset = clamped;
      const progress = clamped / maxTravel;
      thumb.style.transform = `translate3d(${clamped}px, 0, 0)`;
      fill.style.width = `${clamped + 57}px`;
      if (label) label.style.opacity = String(Math.max(0.12, 1 - progress * 1.2));
      if (chevrons) chevrons.style.opacity = String(Math.max(0, 0.8 - progress * 1.5));
      trackEl.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
      if (onProgress && !unlocked) onProgress(progress, snapping);
    }

    function reset(animated = false) {
      unlocked = false;
      dragging = false;
      measure();
      trackEl.classList.toggle('snapping', animated);
      updateVisual(0, animated);
      if (animated) setTimeout(() => trackEl.classList.remove('snapping'), 260);
    }

    function completeUnlock() {
      if (unlocked) return;
      unlocked = true;
      dragging = false;
      trackEl.classList.add('snapping');
      updateVisual(maxTravel, true);
      triggerHaptic(14);
      setTimeout(() => {
        trackEl.classList.remove('snapping');
        onUnlock();
      }, 90);
    }

    trackEl.addEventListener('pointerdown', (e) => {
      if (unlocked) return;
      measure();
      dragging = true;
      trackEl.classList.remove('snapping');
      startX = e.clientX - currentOffset;
      try { trackEl.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });

    trackEl.addEventListener('pointermove', (e) => {
      if (!dragging || unlocked) return;
      updateVisual(e.clientX - startX);
      if (currentOffset / maxTravel >= 0.84) completeUnlock();
    });

    const onEnd = () => {
      if (!dragging || unlocked) return;
      dragging = false;
      if (currentOffset / maxTravel >= 0.8) {
        completeUnlock();
      } else {
        reset(true);
        if (onCancel) onCancel();
      }
    };

    trackEl.addEventListener('pointerup', onEnd);
    trackEl.addEventListener('pointercancel', onEnd);

    trackEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        measure();
        completeUnlock();
      }
    });

    return { reset };
  }

  let mainRoleSlider = null;
  let execSliderCtrl = null;

  // -----------------------------
  // SETUP SCREEN
  // -----------------------------
  function showSetupError(msg) {
    els.setupError.textContent = msg || '';
    els.setupError.classList.toggle('hidden', !msg);
  }

  function updatePendingPhotoUI() {
    const hasPhoto = Boolean(state.pendingPhoto);
    els.btnTakePhoto.classList.toggle('has-photo', hasPhoto);
    els.cameraBtnIcon.classList.toggle('hidden', hasPhoto);
    els.cameraBtnPreview.classList.toggle('hidden', !hasPhoto);
    els.cameraBtnPreview.src = hasPhoto ? state.pendingPhoto : '';
  }

  function addPlayer(rawName) {
    const name = rawName.trim().replace(/\s+/g, ' ');
    if (!name) return showSetupError('Escribe un nombre.');
    if (state.playerNames.length >= 10) return showSetupError('Máximo 10 jugadores.');
    if (state.playerNames.some((n) => n.toLowerCase() === name.toLowerCase())) {
      return showSetupError('Ese nombre ya existe.');
    }

    showSetupError('');
    state.playerNames.push(name);
    ensurePlayerColor(name);
    if (state.pendingPhoto) {
      state.playerPhotos[name.toLowerCase()] = state.pendingPhoto;
      state.pendingPhoto = null;
      updatePendingPhotoUI();
    }
    savePrefs();
    els.inputPlayerName.value = '';
    renderSetup();
  }

  function removePlayer(idx) {
    const removed = state.playerNames.splice(idx, 1)[0];
    if (removed) {
      delete state.playerPhotos[removed.toLowerCase()];
    }
    savePrefs();
    showSetupError('');
    renderSetup();
  }

  function renderSetup() {
    const count = state.playerNames.length;
    const valid = count >= 5 && count <= 10;
    const cfg = ROLE_DISTRIBUTION[count];

    els.summaryCount.textContent = `${count} / 10 jugadores`;
    els.btnDealRoles.disabled = !valid;
    els.btnClearPlayers.classList.toggle('hidden', count === 0);
    els.formAddPlayer.classList.toggle('hidden', count >= 10);
    els.photoHintLine.classList.toggle('hidden', count >= 10);

    if (cfg) {
      els.countLiberals.textContent = `${cfg.liberals} L`;
      els.countFascists.textContent = `${cfg.fascists} F`;
      els.countHitler.textContent = `${cfg.hitler} H`;
      if (count <= 6) els.intelRuleBanner.textContent = '5–6 jugadores: 1 Fascista + Hitler (se conocen entre sí).';
      else if (count <= 8) els.intelRuleBanner.textContent = '7–8 jugadores: 2 Fascistas + Hitler (Hitler no sabe quiénes son).';
      else els.intelRuleBanner.textContent = '9–10 jugadores: 3 Fascistas + Hitler (Hitler no sabe quiénes son).';
    } else {
      els.countLiberals.textContent = '— L';
      els.countFascists.textContent = '— F';
      els.countHitler.textContent = '— H';
      const missing = Math.max(0, 5 - count);
      els.intelRuleBanner.textContent = `Faltan ${missing} jugador${missing === 1 ? '' : 'es'} (mínimo 5).`;
    }

    if (count === 0) {
      els.playerList.innerHTML = `<li class="empty-roster">Agrega de 5 a 10 jugadores.</li>`;
    } else {
      els.playerList.innerHTML = state.playerNames.map((name, idx) => {
        const color = getPlayerColor(name);
        const photo = getPlayerPhoto(name);
        return `
          <li class="player-item" style="--player-color: ${color}">
            <button class="avatar-btn" type="button" data-photo-idx="${idx}" aria-label="Cambiar foto de ${escapeHtml(name)}">
              ${renderAvatarHtml(name, color, photo, 'avatar-md')}
            </button>
            <span class="player-item-name">${escapeHtml(name)}</span>
            <button class="row-btn" type="button" data-remove="${idx}" aria-label="Eliminar">✕</button>
          </li>
        `;
      }).join('');
    }
  }

  // -----------------------------
  // DEALING (WEIGHTED ANTI-REPEAT + RANDOM COLORS)
  // -----------------------------
  function startNewDeal() {
    const count = state.playerNames.length;
    const config = ROLE_DISTRIBUTION[count];
    if (!config) return;

    stopDiscussionTimer();
    const dealtRoles = dealWeightedRoles(state.playerNames, config);

    const players = state.playerNames.map((name, idx) => {
      const role = dealtRoles[idx];
      return {
        id: idx,
        name,
        color: getPlayerColor(name),
        photo: getPlayerPhoto(name),
        role,
        party: role === 'liberal' ? 'liberal' : 'fascist',
        alive: true,
        investigated: false
      };
    });

    recordRoleHistory(players);

    const revealOrder = shuffleArray(players.map((_, i) => i));
    const firstPresIdx = secureRandomInt(players.length);

    const investigateMax = count <= 6 ? 0 : (count <= 8 ? 1 : 2);

    state.game = {
      players,
      revealOrder,
      revealIndex: 0,
      firstPresIdx,
      config,
      rolesFinished: false,
      gameOver: false,
      eliminatedHitlerName: null,
      investigateMax,
      investigateUsed: 0,
      executeMax: 2,
      executeUsed: 0
    };

    showScreen('reveal');
  }

  function getRoleTitle(role) {
    if (role === 'liberal') return 'LIBERAL';
    if (role === 'fascist') return 'FASCISTA';
    return 'HITLER';
  }

  function getRoleTip(player, config) {
    if (player.role === 'liberal') {
      return 'Aprueba 5 políticas liberales o elimina a Hitler.';
    }
    if (player.role === 'fascist') {
      return config.hitlerKnowsFascists
        ? 'Miente, engaña a la mesa y ayuda a Hitler. Él sabe que eres Fascista.'
        : 'Miente, engaña a la mesa y ayuda a Hitler. Él NO sabe quién eres.';
    }
    return config.hitlerKnowsFascists
      ? 'Ganan con 6 cartas rojas o si sales elegido Canciller tras 3 rojas.'
      : 'Tus aliados fascistas saben quién eres, pero tú no sabes quiénes son. Ganan con 6 rojas o si sales Canciller tras 3 rojas.';
  }

  function renderPhotoTileHtml(person, isHitler = false) {
    const initial = escapeHtml((person.name || '?').trim().charAt(0).toUpperCase() || '?');
    const mediaHtml = person.photo
      ? `<img src="${person.photo}" alt="${escapeHtml(person.name)}" />`
      : `<div class="photo-tile-fallback"><span class="photo-tile-initial" style="--player-color: ${person.color}">${initial}</span></div>`;

    const badgeHtml = isHitler
      ? `<span class="hitler-crown-pill">${REPTILIAN_ICON} HITLER</span>`
      : '';

    return `
      <div class="photo-tile ${isHitler ? 'tile-hitler' : ''}">
        ${mediaHtml}
        <div class="photo-tile-overlay">
          <span class="photo-tile-name">${escapeHtml(person.name)}</span>
          ${badgeHtml}
        </div>
      </div>
    `;
  }

  function buildTeamGalleryHtml(player, game) {
    const { players, config } = game;
    const hitlerPlayer = players.find((p) => p.role === 'hitler');
    const otherFascists = players.filter((p) => p.role === 'fascist' && p.id !== player.id);

    if (player.role === 'fascist') {
      const hitlerHtml = hitlerPlayer ? renderPhotoTileHtml(hitlerPlayer, true) : '';
      let alliesRowHtml = '';
      if (otherFascists.length > 0) {
        const colsClass = otherFascists.length >= 2 ? 'cols-2' : 'cols-1';
        alliesRowHtml = `
          <div class="team-sub-row ${colsClass}">
            ${otherFascists.map((ally) => renderPhotoTileHtml(ally, false)).join('')}
          </div>
        `;
      }
      return `<div class="team-gallery">${hitlerHtml}${alliesRowHtml}</div>`;
    }

    if (player.role === 'hitler' && config.hitlerKnowsFascists && otherFascists.length > 0) {
      return `
        <div class="team-gallery">
          ${otherFascists.map((ally) => renderPhotoTileHtml(ally, false)).join('')}
        </div>
      `;
    }

    return '';
  }

  // -----------------------------
  // V24 SEQUENTIAL SLIDE BUILDER (EQUAL CARD COUNT K = config.fascists FOR EVERYONE!)
  // -----------------------------
  function buildSequentialSlides(player, game) {
    const { players, config } = game;
    const cardCount = config.fascists; // 5-6p: 1 | 7-8p: 2 | 9-10p: 3
    const hitlerPlayer = players.find((p) => p.role === 'hitler');
    const otherFascists = players.filter((p) => p.role === 'fascist' && p.id !== player.id);

    if (player.role === 'fascist') {
      const slides = [];
      otherFascists.forEach((ally, idx) => {
        const label = otherFascists.length > 1
          ? `TU COMPAÑERO ${idx + 1}`
          : 'TU COMPAÑERO FASCISTA';
        slides.push({
          type: 'ally',
          isHitler: false,
          person: ally,
          tag: label,
          sub: 'Es Fascista igual que tú'
        });
      });
      if (hitlerPlayer) {
        slides.push({
          type: 'ally',
          isHitler: true,
          person: hitlerPlayer,
          tag: 'HITLER',
          sub: config.hitlerKnowsFascists
            ? 'Él sabe que eres su compañero Fascista'
            : 'Él NO sabe quién eres — ayúdalo a ser Canciller'
        });
      }
      return slides;
    }

    if (player.role === 'hitler') {
      if (config.hitlerKnowsFascists && otherFascists.length > 0) {
        return otherFascists.map((ally) => ({
          type: 'ally',
          isHitler: false,
          person: ally,
          tag: 'TU COMPAÑERO FASCISTA',
          sub: 'Él sabe que eres Hitler — apóyense para ganar'
        }));
      }
      const pickedHitlerTips = shuffleArray(HITLER_BLIND_TIPS).slice(0, cardCount);
      return pickedHitlerTips.map((tip, idx) => ({
        type: 'tip',
        badge: `CONSEJO ${idx + 1} DE ${cardCount}`,
        title: tip.title,
        body: tip.body
      }));
    }

    // Liberal: exactly K = config.fascists tip cards (same count & flat duration as Fascists!)
    const picked = shuffleArray(LIBERAL_TIPS).slice(0, cardCount);
    return picked.map((tip, idx) => ({
      type: 'tip',
      badge: `CONSEJO ${idx + 1} DE ${cardCount}`,
      title: tip.title,
      body: tip.body
    }));
  }

  function renderSlideHtml(slide) {
    if (slide.type === 'ally') {
      const p = slide.person;
      const initial = escapeHtml((p.name || '?').trim().charAt(0).toUpperCase() || '?');
      const mediaHtml = p.photo
        ? `<img class="seq-ally-photo" src="${p.photo}" alt="${escapeHtml(p.name)}" />`
        : `<div class="seq-ally-fallback"><span class="seq-ally-initial" style="--player-color: ${p.color}">${initial}</span></div>`;
      const tagContent = slide.isHitler
        ? `${REPTILIAN_ICON} ★ ${escapeHtml(slide.tag)}`
        : escapeHtml(slide.tag);

      return `
        <div class="seq-slide seq-ally-slide ${slide.isHitler ? 'is-hitler-ally' : ''}">
          ${mediaHtml}
          <div class="seq-ally-top">
            <span class="seq-ally-tag">${tagContent}</span>
          </div>
          <div class="seq-ally-bottom">
            <h3 class="seq-ally-name">${escapeHtml(p.name)}</h3>
            <p class="seq-ally-sub">${escapeHtml(slide.sub)}</p>
          </div>
        </div>
      `;
    }

    return `
      <div class="seq-slide seq-tip-slide">
        <span class="seq-tip-badge">${escapeHtml(slide.badge)}</span>
        <h3 class="seq-tip-title">${escapeHtml(slide.title)}</h3>
        <p class="seq-tip-body">${escapeHtml(slide.body)}</p>
      </div>
    `;
  }

  function buildRoleFrontHtml(player, slides) {
    const isHitler = player.role === 'hitler';
    const roleLabel = getRoleTitle(player.role);
    const fullRoleHeadline = `ERES ${roleLabel}`;

    const hitlerBgHtml = isHitler
      ? `<div class="vip-gold-sheen" aria-hidden="true"></div><div class="hitler-reptile-bg" aria-hidden="true">${REPTILIAN_ICON}</div>`
      : '';

    const heroPhotoHtml = player.photo
      ? `<img class="hero-bg-photo" src="${player.photo}" alt="${escapeHtml(player.name)}" /><div class="hero-bg-scrim" aria-hidden="true"></div>`
      : '';

    const vipPillHtml = isHitler
      ? `<span class="hitler-vip-pill">${REPTILIAN_ICON} TARJETA ESPECIAL</span>`
      : '';

    const segsHtml = slides.map((_, idx) => `
      <button class="seq-seg" type="button" data-seq-idx="${idx}" aria-label="Tarjeta ${idx + 1}">
        <span class="seq-seg-fill"></span>
      </button>
    `).join('');

    const navHintsHtml = slides.length > 1
      ? `<span class="seq-tap-hint left" aria-hidden="true">‹</span><span class="seq-tap-hint right" aria-hidden="true">›</span>`
      : '';

    const navCaptionHtml = slides.length > 1
      ? `<p class="seq-nav-caption">Toca izquierda o derecha para navegar</p>`
      : '';

    return `
      ${hitlerBgHtml}
      <div id="role-seq-shell" class="role-seq-shell">
        <div class="role-hero-panel">
          ${heroPhotoHtml}
          <div class="hero-foreground">
            <div class="hero-emblem">${ROLE_EMBLEMS[player.role]}</div>
            <span class="hero-kicker">TU ROL SECRETO</span>
            <h2 class="hero-role-title">${escapeHtml(fullRoleHeadline)}</h2>
            ${vipPillHtml}
          </div>
        </div>

        <div class="seq-cards-area">
          <div class="seq-slide-viewport" id="seq-slide-viewport-wrap">
            <div id="seq-slide-viewport" style="width:100%;height:100%;display:flex;"></div>
            ${navHintsHtml}
          </div>
          <div id="seq-progress-row" class="seq-progress-row">${segsHtml}</div>
          ${navCaptionHtml}
        </div>
      </div>
    `;
  }

  // -----------------------------
  // BULLETPROOF 3D FLIP ENGINE (Safari/iOS-Safe, Zero Mirrored Text)
  // -----------------------------
  let revealExtraTimers = [];
  let seqAutoTimers = [];
  let activeFlipRaf = null;
  let invFlipRaf = null;
  let activeSeqController = null;

  function clearSeqAutoTimers() {
    seqAutoTimers.forEach((id) => clearTimeout(id));
    seqAutoTimers = [];
  }

  function clearAllRevealTimers() {
    clearRevealTimer();
    clearSeqAutoTimers();
    revealExtraTimers.forEach((id) => clearTimeout(id));
    revealExtraTimers = [];
    activeSeqController = null;
    if (activeFlipRaf !== null) {
      cancelAnimationFrame(activeFlipRaf);
      activeFlipRaf = null;
    }
    AudioEngine.stopSlideCharge();
  }

  function animateFlipCard(cardEl, { fromDeg = 0, toDeg = 180, durationMs = 650, mountAtDeg = 90, onMountFront = null, onDone = null, storeRaf = null } = {}) {
    let mounted = false;
    const startTime = performance.now();

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 3.6);
    }

    function step(now) {
      const t = Math.min(1, (now - startTime) / Math.max(1, durationMs));
      const eased = easeOutQuart(t);
      const deg = fromDeg + (toDeg - fromDeg) * eased;

      if (!mounted && deg >= mountAtDeg) {
        mounted = true;
        if (onMountFront) onMountFront();
      }

      const norm = ((deg % 360) + 360) % 360;
      const showFront = mounted && norm > 90 && norm < 270;
      cardEl.classList.toggle('face-front-active', showFront);
      cardEl.classList.toggle('face-back-active', !showFront);
      cardEl.style.transform = `rotateY(${deg.toFixed(2)}deg)`;

      if (t < 1) {
        const rafId = requestAnimationFrame(step);
        if (storeRaf) storeRaf(rafId);
      } else {
        if (!mounted && onMountFront) onMountFront();
        // Settle cleanly at normalized 180deg with back face locked hidden -> ZERO bleed-through or mirroring!
        cardEl.classList.add('face-front-active');
        cardEl.classList.remove('face-back-active');
        cardEl.style.transform = 'rotateY(180deg)';
        if (storeRaf) storeRaf(null);
        if (onDone) onDone();
      }
    }

    cardEl.classList.remove('snap-back');
    cardEl.style.transition = 'none';
    const rafId = requestAnimationFrame(step);
    if (storeRaf) storeRaf(rafId);
  }

  function renderRevealStep() {
    clearAllRevealTimers();
    if (!state.game) return showScreen('setup');

    const { players, revealOrder, revealIndex } = state.game;
    const total = revealOrder.length;
    const currentPlayer = players[revealOrder[revealIndex]];

    els.revealCounter.textContent = `${revealIndex + 1} / ${total}`;
    els.revealPips.innerHTML = revealOrder.map((_, idx) => {
      const cls = idx < revealIndex ? 'done' : (idx === revealIndex ? 'current' : '');
      return `<span class="pip ${cls}"></span>`;
    }).join('');

    els.sealedPlayerName.textContent = currentPlayer.name;
    els.sealedPlayerName.style.color = currentPlayer.color;
    els.sealedPlayerAvatar.innerHTML = renderAvatarHtml(
      currentPlayer.name,
      currentPlayer.color,
      currentPlayer.photo,
      'avatar-back-hero'
    );

    // Reset 3D card to back face (0deg) and lock front face completely hidden & empty until commit!
    els.flipCard.classList.remove('snap-back', 'face-front-active');
    els.flipCard.classList.add('face-back-active');
    els.flipCard.style.transition = '';
    els.flipCard.style.transform = 'rotateY(0deg)';
    els.roleCard.className = 'flip-face flip-front play-card';
    els.roleCard.innerHTML = '';

    els.revealSliderWrap.classList.remove('hidden');
    els.btnNextPlayer.classList.add('hidden');
    els.btnNextPlayer.disabled = true;

    if (mainRoleSlider) mainRoleSlider.reset(false);
  }

  let currentRoleTiltDeg = 0;

  function handleSliderProgress(progress, snapping) {
    // Tilt the card up to 54deg as user slides — NEVER crossing 90deg and front face stays hidden & empty!
    els.flipCard.classList.remove('face-front-active');
    els.flipCard.classList.add('face-back-active');
    els.flipCard.style.transition = '';
    els.flipCard.classList.toggle('snap-back', Boolean(snapping));
    currentRoleTiltDeg = Math.round(progress * 54 * 10) / 10;
    els.flipCard.style.transform = `rotateY(${currentRoleTiltDeg}deg)`;

    if (snapping) AudioEngine.stopSlideCharge();
    else AudioEngine.updateSlideCharge(progress);
  }

  function finishFlipReveal() {
    if (!state.game || state.screen !== 'reveal') return;
    const { revealOrder, revealIndex } = state.game;
    const isLast = revealIndex >= revealOrder.length - 1;
    els.btnNextPlayer.textContent = isLast ? 'Ocultar y empezar el juego' : 'Ocultar y pasar';
    els.btnNextPlayer.disabled = false;
    els.btnNextPlayer.classList.remove('hidden');
  }

  function handleSliderUnlocked() {
    if (!state.game) return;
    const { players, revealOrder, revealIndex } = state.game;
    const currentPlayer = players[revealOrder[revealIndex]];

    // Hide slider immediately once committed and play IDENTICAL fixed reveal click/flip sound!
    els.revealSliderWrap.classList.add('hidden');
    AudioEngine.playRevealCommitSound(false);

    // Build K = config.fascists sequential cards (same count & flat total time for EVERY player!)
    const slides = buildSequentialSlides(currentPlayer, state.game);
    const totalMs = Math.max(5000, (state.revealDurationSec || 10) * 1000);
    // 2.5 spins (900 deg) before landing face-up on Hero Banner!
    const spinMs = 1350;
    const heroSlideUpAt = Math.min(2900, Math.max(spinMs + 850, Math.round(totalMs * 0.30)));
    const cardsTotalMs = Math.max(1800, totalMs - heroSlideUpAt);
    const perCardMs = Math.round(cardsTotalMs / Math.max(1, slides.length));

    els.flipCard.dataset.flatDurationMs = String(totalMs);
    els.flipCard.dataset.slideCount = String(slides.length);

    let currentSlideIdx = 0;
    let cardsStageOpen = false;

    function showSlideAt(idx, animateBarMs = 0) {
      const clamped = Math.max(0, Math.min(slides.length - 1, idx));
      currentSlideIdx = clamped;
      const viewport = document.getElementById('seq-slide-viewport');
      const segs = Array.from(document.querySelectorAll('#seq-progress-row .seq-seg'));
      if (!viewport || !slides[clamped]) return;

      viewport.innerHTML = renderSlideHtml(slides[clamped]);
      els.flipCard.dataset.activeSlide = String(clamped);

      const leftHint = document.querySelector('#seq-slide-viewport-wrap .seq-tap-hint.left');
      const rightHint = document.querySelector('#seq-slide-viewport-wrap .seq-tap-hint.right');
      if (leftHint) leftHint.classList.toggle('is-disabled', clamped <= 0);
      if (rightHint) rightHint.classList.toggle('is-disabled', clamped >= slides.length - 1);

      segs.forEach((seg, sIdx) => {
        const fill = seg.querySelector('.seq-seg-fill');
        seg.classList.toggle('done', sIdx < clamped);
        if (!fill) return;
        fill.style.transition = 'none';
        if (sIdx < clamped) {
          fill.style.width = '100%';
        } else if (sIdx === clamped) {
          if (animateBarMs > 0) {
            fill.style.width = '0%';
            void fill.offsetWidth;
            fill.style.transition = `width ${animateBarMs}ms linear`;
            fill.style.width = '100%';
          } else {
            fill.style.width = '100%';
          }
        } else {
          fill.style.width = '0%';
        }
      });
    }

    // Stories-style manual tap controller (NO-OP at first/last slide!)
    activeSeqController = {
      step(dir) {
        if (!cardsStageOpen || slides.length <= 1) return;
        const nextIdx = currentSlideIdx + dir;
        if (nextIdx < 0 || nextIdx >= slides.length) return;
        // Pause automatic slide switching so the player can read calmly at their own pace!
        clearSeqAutoTimers();
        showSlideAt(nextIdx, 0);
        triggerHaptic(8);
      },
      goTo(idx) {
        if (!cardsStageOpen) return;
        if (idx === currentSlideIdx || idx < 0 || idx >= slides.length) return;
        clearSeqAutoTimers();
        showSlideAt(idx, 0);
        triggerHaptic(8);
      }
    };

    const mountRoleFront = () => {
      if (!state.game || state.screen !== 'reveal') return;
      const vipCls = currentPlayer.role === 'hitler' ? ' vip-gold-card' : '';
      els.roleCard.className = `flip-face flip-front play-card card-${currentPlayer.role}${vipCls}`;
      els.roleCard.innerHTML = buildRoleFrontHtml(currentPlayer, slides);
    };

    // Multi-spin 3D flip (2.5 turns = 900 deg) before revealing the Hero Role Banner!
    animateFlipCard(els.flipCard, {
      fromDeg: currentRoleTiltDeg,
      toDeg: 900,
      durationMs: spinMs,
      mountAtDeg: 810,
      onMountFront: mountRoleFront,
      storeRaf: (id) => { activeFlipRaf = id; }
    });

    // At heroSlideUpAt: glide Hero Banner smoothly up -> start auto-cycling the K cards!
    revealExtraTimers.push(setTimeout(() => {
      if (!state.game || state.screen !== 'reveal') return;
      cardsStageOpen = true;
      const shell = document.getElementById('role-seq-shell');
      if (shell) shell.classList.add('stage-cards');

      // Wire clickable progress bars immediately once cards stage opens
      const segs = Array.from(document.querySelectorAll('#seq-progress-row .seq-seg'));
      segs.forEach((seg, sIdx) => {
        seg.classList.add('clickable');
        seg.addEventListener('click', (e) => {
          e.stopPropagation();
          if (activeSeqController) activeSeqController.goTo(sIdx);
        });
      });

      slides.forEach((_, idx) => {
        const at = idx * perCardMs;
        if (idx === 0) {
          showSlideAt(0, perCardMs);
        } else {
          seqAutoTimers.push(setTimeout(() => {
            if (!state.game || state.screen !== 'reveal') return;
            showSlideAt(idx, perCardMs);
          }, at));
        }
      });
    }, heroSlideUpAt));

    // At exact flat totalMs: unlock "Ocultar y pasar" (same flat duration for every player!)
    revealExtraTimers.push(setTimeout(() => {
      if (!state.game || state.screen !== 'reveal') return;
      finishFlipReveal();
    }, totalMs));
  }

  function advanceReveal() {
    clearAllRevealTimers();
    if (!state.game) return;
    if (state.game.revealIndex + 1 < state.game.revealOrder.length) {
      state.game.revealIndex += 1;
      renderRevealStep();
    } else {
      state.game.rolesFinished = true;
      AudioEngine.playGameStartChime();
      showScreen('president');
    }
  }

  // -----------------------------
  // FIRST PRESIDENT SCREEN & POST-REVEAL TABLE
  // -----------------------------
  function renderPresidentScreen() {
    if (!state.game) return showScreen('setup');
    const firstPres = state.game.players[state.game.firstPresIdx];
    els.presRevealName.textContent = firstPres.name;
    els.presRevealName.style.color = firstPres.color;
    els.presRevealAvatar.innerHTML = renderAvatarHtml(
      firstPres.name,
      firstPres.color,
      firstPres.photo,
      'avatar-pres-hero'
    );
  }

  function renderTableDashboard() {
    if (!state.game) return showScreen('setup');
    const {
      players, config, gameOver, eliminatedHitlerName,
      investigateMax, investigateUsed, executeMax, executeUsed
    } = state.game;
    const count = players.length;
    const aliveCount = players.filter((p) => p.alive).length;

    els.screens.table.classList.toggle('is-gameover', Boolean(gameOver));
    els.gameoverHero.classList.toggle('hidden', !gameOver);
    els.tableFooter.classList.toggle('gameover-actions', Boolean(gameOver));

    if (gameOver) {
      els.gameoverDove.innerHTML = ROLE_EMBLEMS.liberal;
      els.gameoverSub.textContent = `Hitler (${eliminatedHitlerName}) fue eliminado. Inicia una nueva ronda.`;
    }

    // Dynamic Powers Visibility & Usage Limits by Player Count:
    // 5-6 players: ONLY Execute (2 uses) + Policy Peek (hide Investigate & Special Election)
    // 7-8 players: Investigate (1 use) + Execute (2 uses) + Special Election (hide Policy Peek)
    // 9-10 players: Investigate (2 uses) + Execute (2 uses) + Special Election (hide Policy Peek)
    const isSmallGame = count <= 6;
    const invTile = els.powersGrid.querySelector('[data-power="investigate"]');
    const execTile = els.powersGrid.querySelector('[data-power="execute"]');
    const specTile = els.powersGrid.querySelector('[data-power="special"]');
    const peekTile = els.powersGrid.querySelector('[data-power="peek"]');

    if (invTile) {
      invTile.classList.toggle('hidden', isSmallGame);
      const invRem = Math.max(0, investigateMax - investigateUsed);
      invTile.disabled = invRem <= 0;
      const badge = invTile.querySelector('.power-badge');
      if (badge) {
        badge.textContent = invRem > 0 ? `${invRem} ${invRem === 1 ? 'uso' : 'usos'}` : 'Agotado';
        badge.classList.toggle('badge-used', invRem <= 0);
        badge.classList.toggle('badge-yellow', invRem > 0);
      }
    }

    if (execTile) {
      const execRem = Math.max(0, executeMax - executeUsed);
      execTile.disabled = execRem <= 0;
      const badge = execTile.querySelector('.power-badge');
      if (badge) {
        badge.textContent = execRem > 0 ? `${execRem} ${execRem === 1 ? 'uso' : 'usos'}` : 'Agotado';
        badge.classList.toggle('badge-used', execRem <= 0);
        badge.classList.toggle('badge-red', execRem > 0);
      }
    }

    if (specTile) specTile.classList.toggle('hidden', isSmallGame);
    if (peekTile) peekTile.classList.toggle('hidden', !isSmallGame);

    els.powersGrid.classList.toggle('powers-count-3', !isSmallGame);

    els.tableMetaBar.innerHTML = `
      <span class="meta-chip">${aliveCount}/${players.length} vivos • ${config.liberals}L / ${config.fascists}F / 1H</span>
      <span class="meta-chip">Tablero ${config.track}j</span>
      <span class="meta-chip">${config.hitlerKnowsFascists ? 'Hitler conoce al Fascista' : 'Hitler no sabe'}</span>
    `;
  }

  // -----------------------------
  // DISCUSSION TIMER (1m / 1:30 / 2m / 3m / 5m + ACCELERATING TICK)
  // -----------------------------
  const PAUSE_ICON = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1"/>
      <rect x="14" y="4" width="4" height="16" rx="1"/>
    </svg>
  `;
  const PLAY_ICON = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="7,4 20,12 7,20"/>
    </svg>
  `;

  function formatTime(secs) {
    const s = Math.max(0, Math.ceil(secs));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    els.timerReadout.textContent = formatTime(state.timerRemaining);

    const hasTimer = state.timerTotal > 0;
    const pct = hasTimer ? Math.max(0, (state.timerRemaining / state.timerTotal) * 100) : 0;
    els.timerBarFill.style.width = `${pct}%`;

    const isDone = hasTimer && state.timerRemaining <= 0;
    const isWarn = hasTimer && state.timerRemaining > 0 && state.timerRemaining <= 15;
    const isActive = hasTimer && !isDone;

    els.timerCard.classList.toggle('timer-active', isActive);
    els.timerCard.classList.toggle('timer-warn', isWarn);
    els.timerCard.classList.toggle('timer-done', isDone);
    els.screens.table.classList.toggle('timer-focus', isActive);
    els.timerControls.classList.toggle('hidden', !hasTimer);

    if (!hasTimer) {
      els.timerStatus.textContent = 'Elige un tiempo';
    } else if (isDone) {
      els.timerStatus.textContent = '¡Tiempo terminado!';
      els.btnTimerToggle.innerHTML = PLAY_ICON;
      els.btnTimerToggle.setAttribute('aria-label', 'Repetir');
    } else if (state.timerRunning) {
      els.timerStatus.textContent = 'En curso...';
      els.btnTimerToggle.innerHTML = PAUSE_ICON;
      els.btnTimerToggle.setAttribute('aria-label', 'Pausar');
    } else {
      els.timerStatus.textContent = 'En pausa';
      els.btnTimerToggle.innerHTML = PLAY_ICON;
      els.btnTimerToggle.setAttribute('aria-label', 'Reanudar');
    }

    document.querySelectorAll('.preset-btn').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-seconds')) === state.timerTotal && hasTimer);
    });
  }

  function startDiscussionTimer(seconds) {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    AudioEngine.stopTimerTicks();

    state.timerTotal = seconds;
    state.timerRemaining = seconds;
    state.timerRunning = true;
    updateTimerUI();

    AudioEngine.startTimerTicks(() => ({
      running: state.timerRunning,
      remaining: state.timerRemaining,
      total: state.timerTotal
    }));

    state.timerInterval = setInterval(() => {
      if (!state.timerRunning) return;
      state.timerRemaining -= 1;
      if (state.timerRemaining <= 0) {
        state.timerRemaining = 0;
        state.timerRunning = false;
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        AudioEngine.stopTimerTicks();
        AudioEngine.playTimerBell();
        triggerHaptic([35, 45, 35]);
      }
      updateTimerUI();
    }, 1000);
  }

  function toggleDiscussionTimer() {
    if (state.timerTotal <= 0) return;
    if (state.timerRemaining <= 0) {
      startDiscussionTimer(state.timerTotal);
      return;
    }
    state.timerRunning = !state.timerRunning;
    if (state.timerRunning) {
      AudioEngine.startTimerTicks(() => ({
        running: state.timerRunning,
        remaining: state.timerRemaining,
        total: state.timerTotal
      }));
    } else {
      AudioEngine.stopTimerTicks();
    }
    updateTimerUI();
  }

  function restartDiscussionTimer() {
    if (state.timerTotal <= 0) return;
    startDiscussionTimer(state.timerTotal);
  }

  function stopDiscussionTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    AudioEngine.stopTimerTicks();
    state.timerTotal = 0;
    state.timerRemaining = 0;
    state.timerRunning = false;
    updateTimerUI();
  }

  // -----------------------------
  // MODALS (FULL-SCREEN, ZERO-SCROLL PHOTO PICKER & SHEET + LOCK)
  // -----------------------------
  function openModal(title, bodyHtml, { locked = false, fullscreen = false, pickerMode = false, onCancel = null } = {}) {
    state.modalLocked = locked;
    state.modalCancelFn = onCancel;
    els.modalTitle.textContent = title;
    els.modalBody.classList.toggle('picker-body', Boolean(pickerMode));
    els.modalBody.innerHTML = fullscreen && !pickerMode
      ? `<div class="modal-centered-inner">${bodyHtml}</div>`
      : bodyHtml;
    els.btnModalClose.classList.toggle('hidden', locked && !onCancel);
    els.modalOverlay.classList.toggle('fullscreen-modal', fullscreen);
    els.modalOverlay.classList.remove('hidden');
  }

  function closeModal(force = false) {
    if (state.modalLocked && !force) return;
    state.modalLocked = false;
    state.modalCancelFn = null;
    els.modalOverlay.classList.add('hidden');
    els.modalOverlay.classList.remove('fullscreen-modal');
    els.modalBody.classList.remove('align-top', 'picker-body');
    els.modalBody.innerHTML = '';
    els.btnModalClose.classList.remove('hidden');
  }

  function renderPhotoPickCardHtml(p, dataAttr, disabled, statusTag) {
    const initial = escapeHtml((p.name || '?').trim().charAt(0).toUpperCase() || '?');
    const mediaHtml = p.photo
      ? `<img src="${p.photo}" alt="${escapeHtml(p.name)}" />`
      : `<div class="photo-pick-fallback"><span class="photo-pick-initial" style="--player-color: ${p.color}">${initial}</span></div>`;
    const badgeHtml = statusTag ? `<span class="photo-pick-status">${escapeHtml(statusTag)}</span>` : '';
    return `
      <button class="photo-pick-card" type="button" ${dataAttr}="${p.id}" style="--player-color: ${p.color}" ${disabled ? 'disabled' : ''}>
        ${mediaHtml}
        ${badgeHtml}
        <div class="photo-pick-footer">
          <span class="photo-pick-name">${escapeHtml(p.name)}</span>
        </div>
      </button>
    `;
  }

  function makeSliderMarkup(labelText) {
    return `
      <div class="slider-wrapper">
        <div class="slide-track modal-slider" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
          <div class="slide-fill"></div>
          <span class="slide-label">${escapeHtml(labelText)}</span>
          <div class="slide-chevrons" aria-hidden="true">››</div>
          <div class="slide-thumb">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square">
              <path d="M9 6l6 6-6 6"/>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  // -----------------------------
  // TOOL 1: INVESTIGATE (ZERO-SCROLL PHOTO PICKER + 3D FLIP CARD + SOUND)
  // Max 1 use (7-8p) / 2 uses (9-10p); CAN be used on the same living player!
  // -----------------------------
  function openInvestigateModal() {
    if (!state.game) return;
    if (state.game.investigateUsed >= state.game.investigateMax) return;

    stopDiscussionTimer();
    AudioEngine.startSuspense(1050);

    const rem = state.game.investigateMax - state.game.investigateUsed;
    const cardsHtml = state.game.players.map((p) => {
      const disabled = !p.alive;
      const tag = !p.alive ? 'Muerto' : (p.investigated ? 'Investigado' : '');
      return renderPhotoPickCardHtml(p, 'data-inv-target', disabled, tag);
    }).join('');

    openModal('Investigar jugador', `
      <div class="picker-shell">
        <p class="picker-note-compact">Toca al jugador. Solo verás su bando (Liberal o Fascista) • Restan ${rem} ${rem === 1 ? 'uso' : 'usos'}.</p>
        <div class="photo-picker-grid">${cardsHtml}</div>
      </div>
    `, {
      locked: true,
      fullscreen: true,
      pickerMode: true,
      onCancel: () => {
        AudioEngine.stopSuspense(true);
        closeModal(true);
      }
    });

    els.modalBody.querySelectorAll('[data-inv-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-inv-target'));
        const target = state.game.players.find((p) => p.id === id);
        if (!target || !target.alive) return;

        if (invFlipRaf !== null) {
          cancelAnimationFrame(invFlipRaf);
          invFlipRaf = null;
        }

        const backAvatarHtml = renderAvatarHtml(target.name, target.color, target.photo, 'avatar-back-hero');

        openModal('Investigar jugador', `
          <div class="flip-scene inv-flip-scene">
            <div id="inv-flip-card" class="flip-card face-back-active">
              <div class="flip-face flip-back">
                <div class="card-back-inner">
                  <div class="back-turn-header">
                    <span class="back-turn-label">SOLO PRESIDENTE • INVESTIGANDO</span>
                    <h2 class="back-turn-name" style="color: ${target.color}">${escapeHtml(target.name)}</h2>
                  </div>
                  <div class="back-photo-frame">${backAvatarHtml}</div>
                  <span class="back-secret-tag">BANDO OCULTO</span>
                </div>
              </div>
              <div id="inv-role-front" class="flip-face flip-front play-card"></div>
            </div>
          </div>
          <div id="inv-slider-wrap">
            ${makeSliderMarkup('DESLIZA PARA INVESTIGAR')}
          </div>
          <button class="btn btn-dark btn-lg hidden" type="button" id="btn-modal-done">Ocultar</button>
        `, { locked: true, fullscreen: true });

        const invCard = document.getElementById('inv-flip-card');
        const invFront = document.getElementById('inv-role-front');
        const invSliderWrap = document.getElementById('inv-slider-wrap');
        const btnDone = document.getElementById('btn-modal-done');
        const sliderEl = els.modalBody.querySelector('.modal-slider');
        let invTilt = 0;

        createSliderController(
          sliderEl,
          () => {
            target.investigated = true;
            state.game.investigateUsed += 1;
            renderTableDashboard();

            invSliderWrap.classList.add('hidden');
            AudioEngine.playRevealCommitSound(true);

            const isLib = target.party === 'liberal';
            const cardCls = isLib ? 'card-liberal' : 'card-fascist';
            const emblem = isLib ? ROLE_EMBLEMS.liberal : ROLE_EMBLEMS.fascist;
            const title = isLib ? 'LIBERAL' : 'FASCISTA';
            const note = isLib
              ? 'Pertenece al bando Liberal.'
              : 'Pertenece al bando Fascista.';

            animateFlipCard(invCard, {
              fromDeg: invTilt,
              toDeg: 180,
              durationMs: 720,
              mountAtDeg: 90,
              onMountFront: () => {
                invFront.className = `flip-face flip-front play-card ${cardCls}`;
                invFront.innerHTML = `
                  <div class="role-center-full">
                    <div class="role-emblem">${emblem}</div>
                    <span class="inv-target-name" style="color: ${target.color}">${escapeHtml(target.name)}</span>
                    <h2 class="role-name">${title}</h2>
                    <p class="role-tip">${note}</p>
                  </div>
                `;
              },
              onDone: () => {
                btnDone.classList.remove('hidden');
              },
              storeRaf: (rafId) => { invFlipRaf = rafId; }
            });
          },
          (progress, snapping) => {
            invCard.classList.remove('face-front-active');
            invCard.classList.add('face-back-active');
            invCard.style.transition = '';
            invCard.classList.toggle('snap-back', Boolean(snapping));
            invTilt = Math.round(progress * 54 * 10) / 10;
            invCard.style.transform = `rotateY(${invTilt}deg)`;
            if (snapping) AudioEngine.stopSlideCharge();
            else AudioEngine.updateSlideCharge(progress);
          },
          () => {
            AudioEngine.stopSlideCharge();
          }
        );

        btnDone.addEventListener('click', () => {
          if (invFlipRaf !== null) {
            cancelAnimationFrame(invFlipRaf);
            invFlipRaf = null;
          }
          AudioEngine.stopSlideCharge();
          AudioEngine.stopSuspense(true);
          closeModal(true);
        });
      });
    });
  }

  // -----------------------------
  // TOOL 2: FULL-SCREEN GUN EXECUTION (MAX 2 USES PER GAME, ONCE PER PLAYER)
  // -----------------------------
  function openExecutePicker(keepLoaded = false) {
    if (!state.game) return;
    if (state.game.executeUsed >= state.game.executeMax) return;
    stopDiscussionTimer();
    if (!keepLoaded) state.execCylinderLoaded = false;
    // Start preloading real CC0 firearm WAVs in background (non-blocking for iOS Safari!)
    AudioEngine.loadFirearmBuffers();
    AudioEngine.startSuspense(1000);

    const rem = state.game.executeMax - state.game.executeUsed;
    const cardsHtml = state.game.players.map((p) => {
      const disabled = !p.alive;
      const tag = disabled ? 'Muerto' : '';
      return renderPhotoPickCardHtml(p, 'data-exec-target', disabled, tag);
    }).join('');

    openModal('Ejecutar jugador', `
      <div class="picker-shell">
        <div class="exec-rule-compact">
          Si ejecutas a <strong>Hitler</strong>, ganan los Liberales. Si no, queda fuera y su bando sigue secreto • Restan ${rem} ${rem === 1 ? 'uso' : 'usos'}.
        </div>
        <div class="photo-picker-grid">${cardsHtml}</div>
      </div>
    `, {
      locked: true,
      fullscreen: true,
      pickerMode: true,
      onCancel: () => {
        state.execCylinderLoaded = false;
        AudioEngine.stopSuspense(true);
        closeModal(true);
      }
    });

    els.modalBody.querySelectorAll('[data-exec-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-exec-target'));
        const target = state.game.players.find((p) => p.id === id);
        if (!target) return;
        closeModal(true);
        openFullScreenGun(target, !state.execCylinderLoaded);
      });
    });
  }

  function showExecAimReady() {
    els.execCylStage.classList.remove('visible');
    els.execAimView.classList.add('visible');
    els.execStatusLine.textContent = 'APUNTA EN LÍNEA RECTA AL OBJETIVO';
    els.execControls.classList.remove('hidden');
    if (execSliderCtrl) {
      requestAnimationFrame(() => execSliderCtrl.reset(false));
    }
    AudioEngine.startSuspense(860);
  }

  function openFullScreenGun(target, playLoadAnim = true) {
    clearExecTimers();
    stopDiscussionTimer();
    AudioEngine.stopSuspense(false, true);
    AudioEngine.duckAmbience(true);
    // Fire background preload without EVER blocking UI timers on iOS!
    AudioEngine.loadFirearmBuffers();

    state.execTarget = target;
    state.execFiring = false;
    state.execCylinderLoaded = true;

    els.execOverlay.classList.remove('full-liberal-win', 'counting');
    els.execAimStage.classList.remove('hidden');
    els.execResultStage.classList.add('hidden');
    els.execBlackout.classList.add('hidden');
    els.execControls.classList.add('hidden');
    els.execFiringNote.classList.add('hidden');
    els.execCountdown.classList.add('hidden');
    els.execCountdown.classList.remove('tick-pop');
    els.execCameraRig.classList.remove('exec-blur-1', 'exec-blur-2', 'exec-blur-3', 'exec-shake-soft', 'exec-shake-hard', 'exec-snap-clear');
    els.execGunWrap.classList.remove('tense', 'recoil');
    els.execTopHammer.classList.remove('cocked');
    els.execTopCylFlutes.style.transform = 'translateX(0px)';
    els.execMuzzleBlast.classList.remove('fire');
    els.execBarrelGlow.classList.remove('fire');

    els.execOverlay.classList.remove('hidden');

    if (!playLoadAnim) {
      // Changing target: cylinder is already loaded -> jump straight to aiming revolver!
      AudioEngine.playRatchetTick(0.5, 1.35);
      showExecAimReady();
      return;
    }

    // First open of Ejecutar tool: play 6-bullet cylinder loading -> snap -> spin -> aim!
    els.execCylStage.classList.add('visible');
    els.execCylStage.classList.remove('locking');
    els.execAimView.classList.remove('visible');
    els.execCylRotor.style.transition = 'none';
    els.execCylRotor.style.transform = 'rotate(0deg)';
    els.execCylStage.querySelectorAll('.exec-chamber-bullet').forEach((b) => b.classList.remove('loaded'));
    els.execStatusLine.textContent = 'CARGANDO REVÓLVER...';
    els.execCylCaption.textContent = 'CARGANDO 6 BALAS';

    const bullets = Array.from(els.execCylStage.querySelectorAll('.exec-chamber-bullet'));
    bullets.forEach((b, idx) => {
      const id = setTimeout(() => {
        b.classList.add('loaded');
        AudioEngine.playBulletLoad(idx);
        els.execCylRotor.style.transition = 'transform 0.14s ease-out';
        els.execCylRotor.style.transform = `rotate(${(idx + 1) * 10}deg)`;
        els.execCylCaption.textContent = `BALA ${idx + 1} / 6`;
      }, 150 + idx * 215);
      state.execStepTimers.push(id);
    });

    state.execStepTimers.push(setTimeout(() => {
      els.execCylStage.classList.add('locking');
      els.execCylCaption.textContent = 'CERRANDO TAMBOR';
      AudioEngine.playCylinderSnap();
    }, 1580));

    state.execStepTimers.push(setTimeout(() => {
      els.execCylCaption.textContent = 'GIRANDO TAMBOR';
      els.execCylRotor.style.transition = 'transform 1.0s cubic-bezier(0.14, 0.85, 0.25, 1)';
      els.execCylRotor.style.transform = 'rotate(780deg)';
      const clickOffsets = [0, 58, 122, 195, 278, 375, 490, 625, 780];
      clickOffsets.forEach((off, i) => {
        state.execStepTimers.push(setTimeout(() => {
          AudioEngine.playRatchetTick(0.45 - i * 0.02, 1.85 - i * 0.07);
        }, off));
      });
    }, 1880));

    state.execStepTimers.push(setTimeout(() => {
      showExecAimReady();
    }, 3000));
  }

  function startExecutionCountdown() {
    if (!state.execTarget || state.execFiring) return;
    state.execFiring = true;

    els.execOverlay.classList.add('counting');
    els.execControls.classList.add('hidden');
    els.execFiringNote.classList.remove('hidden');
    els.execGunWrap.classList.add('tense');
    els.execStatusLine.textContent = 'NO MUEVAS EL TELÉFONO...';

    clearExecTimers();

    // Clean 5 -> 4 -> 3 -> 2 -> 1 (NO "...") + progressive subtle blur/tremor + silent hold before shot!
    const schedule = [
      { at: 0,    text: '5', pace: 740, lvl: 0.20, tickCyl: true,  cock: false, blur: '',            shake: '' },
      { at: 1000, text: '4', pace: 600, lvl: 0.40, tickCyl: true,  cock: false, blur: '',            shake: '' },
      { at: 2000, text: '3', pace: 460, lvl: 0.62, tickCyl: true,  cock: false, blur: 'exec-blur-1', shake: 'exec-shake-soft' },
      { at: 3000, text: '2', pace: 340, lvl: 0.82, tickCyl: true,  cock: false, blur: 'exec-blur-2', shake: 'exec-shake-soft' },
      { at: 4100, text: '1', pace: 245, lvl: 1.00, tickCyl: false, cock: true,  blur: 'exec-blur-3', shake: 'exec-shake-hard' }
    ];

    schedule.forEach((step, idx) => {
      const id = setTimeout(() => {
        els.execCountdown.textContent = step.text;
        els.execCountdown.classList.remove('hidden', 'tick-pop');
        void els.execCountdown.offsetWidth;
        els.execCountdown.classList.add('tick-pop');

        AudioEngine.setSuspensePace(step.pace, step.lvl);

        els.execCameraRig.classList.remove('exec-blur-1', 'exec-blur-2', 'exec-blur-3', 'exec-shake-soft', 'exec-shake-hard');
        if (step.blur) els.execCameraRig.classList.add(step.blur);
        if (step.shake) els.execCameraRig.classList.add(step.shake);

        if (step.tickCyl) {
          AudioEngine.playRatchetTick(0.45, 1.45 + idx * 0.08);
          els.execTopCylFlutes.style.transform = `translateX(${idx % 2 === 0 ? 4 : -4}px)`;
        }
        if (step.cock) {
          els.execTopHammer.classList.add('cocked');
          AudioEngine.playHammerCock();
          els.execStatusLine.textContent = 'MARTILLO MONTADO';
        }
        triggerHaptic(step.cock ? [22, 30, 22] : 16);
      }, step.at);
      state.execStepTimers.push(id);
    });

    // Unpredictable silent hold after "1" -> abrupt dead silence -> BANG!
    const extraHoldMs = 1050 + secureRandomInt(650);
    const silenceAt = 4100 + extraHoldMs;

    state.execStepTimers.push(setTimeout(() => {
      AudioEngine.stopSuspense(false, true);
      els.execCountdown.classList.add('hidden');
      els.execStatusLine.textContent = '';
    }, silenceAt));

    const fireAt = silenceAt + 420;
    state.execStepTimers.push(setTimeout(fireExecution, fireAt));
  }

  function fireExecution() {
    const target = state.execTarget;
    if (!target) return;

    target.alive = false;
    state.game.executeUsed += 1;
    AudioEngine.stopSuspense(false, true);
    AudioEngine.playGunshot();
    triggerHaptic([45, 30, 95]);

    // Razor-sharp focus right on the directional muzzle blast + recoil kick!
    els.execCameraRig.classList.remove('exec-blur-1', 'exec-blur-2', 'exec-blur-3', 'exec-shake-soft', 'exec-shake-hard');
    els.execCameraRig.classList.add('exec-snap-clear');
    els.execTopHammer.classList.remove('cocked');
    els.execGunWrap.classList.add('recoil');

    els.execMuzzleBlast.classList.remove('fire');
    els.execBarrelGlow.classList.remove('fire');
    void els.execMuzzleBlast.offsetWidth;
    els.execMuzzleBlast.classList.add('fire');
    els.execBarrelGlow.classList.add('fire');

    // ALWAYS pitch-black blackout immediately after the directional muzzle blast!
    const blackId = setTimeout(() => {
      els.execBlackout.classList.remove('hidden');
      els.execAimStage.classList.add('hidden');
      els.execOverlay.classList.remove('counting');
    }, 235);
    state.execStepTimers.push(blackId);

    // Extra suspenseful blackout (~2.25s of total darkness while gunshot reverb fades) before reveal!
    const revealId = setTimeout(() => {
      els.execBlackout.classList.add('hidden');
      els.execResultStage.classList.remove('hidden');

      // ALWAYS show grayscale photo/avatar with a bold red X crossed over the face!
      const deadFaceHtml = `
        <div class="exec-dead-avatar">
          <div class="dead-face-wrap">
            ${renderAvatarHtml(target.name, target.color, target.photo, 'avatar-xl')}
            ${DEAD_X_SVG}
          </div>
        </div>
      `;

      if (target.role === 'hitler') {
        state.game.gameOver = true;
        state.game.eliminatedHitlerName = target.name;
        stopDiscussionTimer();
        AudioEngine.playHitlerVictory();
        els.execOverlay.classList.add('full-liberal-win');
        els.execResultCard.className = 'exec-result-card hitler-killed';
        const particles = Array.from({ length: 18 }, (_, i) => {
          const left = ((i * 37) % 94) + 3;
          const dur = (4.5 + (i % 5) * 1.1).toFixed(1);
          const del = ((i % 6) * 0.45).toFixed(2);
          return `<span style="left:${left}%;animation-duration:${dur}s;animation-delay:${del}s"></span>`;
        }).join('');
        els.execResultCard.innerHTML = `
          <div class="victory-particles" aria-hidden="true">${particles}</div>
          <div class="victory-halo" aria-hidden="true"></div>
          <div class="victory-reptile-bg" aria-hidden="true">${REPTILIAN_ICON}</div>
          <div class="victory-content">
            ${deadFaceHtml}
            <div class="reptile-badge-row">
              <span class="reptile-crest-ico">${REPTILIAN_ICON}</span>
              <span class="victory-eyebrow">ERA HITLER</span>
            </div>
            <h2 class="exec-dead-name" style="color: ${target.color}">${escapeHtml(target.name)}</h2>
            <div class="victory-rule-line"></div>
            <h3>¡FELICIDADES,<br>EQUIPO LIBERAL!</h3>
          </div>
        `;
      } else {
        els.execOverlay.classList.remove('full-liberal-win');
        els.execResultCard.className = 'exec-result-card';
        els.execResultCard.innerHTML = `
          ${deadFaceHtml}
          <h2 class="exec-dead-name" style="color: ${target.color}">${escapeHtml(target.name)}</h2>
          <div class="exec-dead-status">HA MUERTO</div>
          <div class="exec-continue-big">CONTINÚA EL JUEGO</div>
          <p>Queda fuera de la partida (no puede hablar, votar ni postularse).</p>
        `;
      }

      renderTableDashboard();
    }, 2485);
    state.execStepTimers.push(revealId);
  }

  function closeExecutionOverlay() {
    clearExecTimers();
    AudioEngine.stopSuspense(true);
    state.execTarget = null;
    state.execFiring = false;
    state.execCylinderLoaded = false;
    els.execOverlay.classList.add('hidden');
    els.execOverlay.classList.remove('full-liberal-win');
    els.execBlackout.classList.add('hidden');
  }

  // -----------------------------
  // POWER DETAILS, AMBIENCE GEAR & GUIDE MODAL
  // -----------------------------
  function openPowerDetailModal(powerKey) {
    if (powerKey === 'investigate') {
      openInvestigateModal();
      return;
    }
    if (powerKey === 'execute') {
      openExecutePicker();
      return;
    }

    const info = POWERS_DETAIL[powerKey];
    if (!info) return;

    openModal(info.title, `
      <div class="power-detail-box">
        <div class="power-detail-ico">${POWER_ICONS[powerKey]}</div>
        <p>${escapeHtml(info.body)}</p>
        <div class="power-callout">${escapeHtml(info.callout)}</div>
      </div>
      <button class="btn btn-dark" type="button" id="btn-power-close">Cerrar</button>
    `, { locked: false, fullscreen: false });

    document.getElementById('btn-power-close').addEventListener('click', () => closeModal(true));
  }

  function openAmbienceModal() {
    const options = [
      {
        id: 'off',
        title: 'Desactivado',
        desc: 'Sin ruido de fondo durante la partida'
      },
      {
        id: 'rain',
        title: 'Lluvia nocturna',
        desc: 'Lluvia suave de fondo para ambientar la mesa'
      },
      {
        id: 'parlor',
        title: 'Salón de intriga',
        desc: 'Ambiente grave y sutil estilo Berlín 1932'
      }
    ];

    function renderAmbience() {
      const listHtml = options.map((opt) => {
        const active = state.ambienceTheme === opt.id;
        return `
          <button class="ambience-option ${active ? 'active' : ''}" type="button" data-ambience="${opt.id}">
            <div>
              <strong>${opt.title}</strong>
              <small>${opt.desc}</small>
            </div>
            <span class="ambience-check">${active ? '✓' : ''}</span>
          </button>
        `;
      }).join('');

      const themeOptions = [
        {
          id: 'official',
          title: 'Oficial (Secret Hitler)',
          desc: 'Crema pergamino, coral, azul liberal y tinta (secrethitler.com)'
        },
        {
          id: 'noir',
          title: 'Noir Oscuro',
          desc: 'Estilo Berlín 1932 oscuro para mesas con poca luz'
        }
      ];

      const themeListHtml = themeOptions.map((opt) => {
        const active = state.uiTheme === opt.id;
        return `
          <button class="ambience-option ${active ? 'active' : ''}" type="button" data-ui-theme="${opt.id}">
            <div>
              <strong>${opt.title}</strong>
              <small>${opt.desc}</small>
            </div>
            <span class="ambience-check">${active ? '✓' : ''}</span>
          </button>
        `;
      }).join('');

      const volPct = Math.round(state.ambienceVolume * 100);
      const revSec = state.revealDurationSec || 10;
      openModal('Ajustes', `
        <div class="settings-block">
          <h4 class="settings-block-title">Tema visual</h4>
          <div class="ambience-list">${themeListHtml}</div>
        </div>

        <div class="settings-block">
          <h4 class="settings-block-title">Revelación de roles</h4>
          <div class="volume-row" style="padding-top: 2px;">
            <label for="reveal-dur-slider">
              <span>Tiempo fijo por jugador</span>
              <span id="reveal-dur-label">${revSec} seg</span>
            </label>
            <input id="reveal-dur-slider" type="range" min="5" max="20" step="1" value="${revSec}" />
          </div>
          <p class="modal-note">Todos los roles duran exactamente lo mismo, dividido entre las tarjetas.</p>
        </div>

        <div class="settings-block" style="border-bottom: none; padding-bottom: 0;">
          <h4 class="settings-block-title">Ambiente de fondo</h4>
          <div class="ambience-list">${listHtml}</div>
          <div class="volume-row ${state.ambienceTheme === 'off' ? 'hidden' : ''}">
            <label for="ambience-vol">
              <span>Volumen del ambiente</span>
              <span id="ambience-vol-label">${volPct}%</span>
            </label>
            <input id="ambience-vol" type="range" min="10" max="100" value="${volPct}" />
          </div>
        </div>
        <button class="btn btn-dark" type="button" id="btn-amb-close">Listo</button>
      `, { locked: false, fullscreen: false });

      els.modalBody.querySelectorAll('[data-ui-theme]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.uiTheme = btn.getAttribute('data-ui-theme');
          applyUiTheme();
          savePrefs();
          renderAmbience();
        });
      });

      const revSlider = document.getElementById('reveal-dur-slider');
      if (revSlider) {
        revSlider.addEventListener('input', () => {
          state.revealDurationSec = Number(revSlider.value);
          document.getElementById('reveal-dur-label').textContent = `${revSlider.value} seg`;
          savePrefs();
        });
      }

      els.modalBody.querySelectorAll('[data-ambience]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.ambienceTheme = btn.getAttribute('data-ambience');
          savePrefs();
          if (state.ambienceTheme === 'off') {
            AudioEngine.stopAmbience();
          } else {
            AudioEngine.startAmbience(state.ambienceTheme, state.ambienceVolume);
          }
          renderAmbience();
        });
      });

      const volSlider = document.getElementById('ambience-vol');
      if (volSlider) {
        volSlider.addEventListener('input', () => {
          state.ambienceVolume = Number(volSlider.value) / 100;
          document.getElementById('ambience-vol-label').textContent = `${volSlider.value}%`;
          AudioEngine.setAmbienceVolume(state.ambienceVolume);
          savePrefs();
        });
      }

      document.getElementById('btn-amb-close').addEventListener('click', () => {
        closeModal(true);
        syncAmbienceForScreen();
      });
    }

    renderAmbience();
  }

  function buildIntroHtml() {
    return `
      <p class="intro-hint">Léelo en voz alta a la mesa antes de empezar</p>

      <div class="intro-card">
        <h4>1. Dos equipos secretos</h4>
        <p>Todos tenemos un rol secreto: la mayoría somos <strong>Liberales</strong> (los buenos) y hay unos pocos <strong>Fascistas</strong> escondidos. Uno de los Fascistas es <strong>Hitler</strong>.</p>
        <p>Los Liberales no saben quién es quién. Los Fascistas sí se conocen entre ellos y saben quién es Hitler (si somos 7 o más, Hitler no sabe quiénes son sus aliados).</p>
      </div>

      <div class="intro-card">
        <h4>2. Cómo se gana</h4>
        <p>En el centro hay cartas <strong>azules</strong> (Liberales) y <strong>rojas</strong> (Fascistas):</p>
        <ul class="intro-steps">
          <li><strong>Liberales ganan</strong> al poner <strong>5 cartas azules</strong> o al eliminar a Hitler.</li>
          <li><strong>Fascistas ganan</strong> al poner <strong>6 cartas rojas</strong> o si Hitler sale elegido Canciller cuando ya haya <strong>3 o más cartas rojas</strong> en la mesa.</li>
        </ul>
      </div>

      <div class="intro-card">
        <h4>3. Qué pasa en cada turno</h4>
        <ol class="intro-steps">
          <li><strong>Elegir pareja:</strong> El Presidente elige a un compañero (Canciller) y todos votan <strong>Sí</strong> o <strong>No</strong>.</li>
          <li><strong>Poner una carta:</strong> Si gana el Sí, el Presidente roba <strong>3 cartas</strong> en secreto, descarta 1 y pasa <strong>2</strong> al Canciller. El Canciller descarta 1 y pone la última en la mesa. ¡Se puede mentir sobre lo que salió!</li>
          <li><strong>Poder (si aplica):</strong> Si esa carta roja tapa un poder, el <strong>Presidente actual</strong> lo usa antes de terminar el turno. Después, la presidencia pasa a la izquierda.</li>
        </ol>
      </div>

      <div class="intro-card">
        <h4>Solo 2 detalles más</h4>
        <p>Si votan <strong>No</strong> 3 veces seguidas, se voltea la primera carta del mazo automáticamente. Y los dos que acaban de gobernar no pueden ser elegidos Canciller en la ronda siguiente.</p>
      </div>
    `;
  }

  function buildRulesOnlyHtml() {
    return `
      <div class="rules-section">
        <h4>Reglas que siempre se olvidan</h4>
        <ul>
          <li><strong>Límites solo para Canciller:</strong> Los límites de mandato <em>solo</em> afectan las nominaciones a Canciller; <strong>cualquiera puede ser Presidente</strong>, incluso quien acaba de ser Canciller.</li>
          <li><strong>Solo el último gobierno electo:</strong> Los límites aplican al último Presidente y Canciller <em>electos</em>, nunca a gobiernos rechazados.</li>
          <li><strong>Con solo 5 jugadores vivos:</strong> Únicamente el último Canciller electo es inelegible para Canciller; <strong>el último Presidente SÍ puede ser nominado</strong>.</li>
          <li><strong>Elección Especial no salta turnos:</strong> El Presidente elige a cualquier otro jugador (incluso con límite de mandato) como próximo Candidato a Presidente. Al terminar esa ronda, la presidencia vuelve al jugador a la izquierda de quien usó el poder. Si elige al siguiente en la rotación, ese jugador será candidato <strong>dos veces seguidas</strong> (Elección Especial + su turno normal).</li>
          <li><strong>Ver 3 Políticas con pocas cartas:</strong> Si quedan menos de 3 cartas en el mazo, primero se barajan las cartas necesarias según las reglas de reconstrucción del mazo y después se realiza la investigación.</li>
        </ul>
      </div>

      <div class="rules-section">
        <h4>Caos y Poder de Veto</h4>
        <ul>
          <li><strong>3 elecciones fallidas seguidas:</strong> Se aprueba la carta superior del mazo (sin poder) y se borran todos los límites de mandato.</li>
          <li><strong>Veto (tras la 5.ª política fascista):</strong> Si Canciller y Presidente acuerdan vetar, descartan las 2 políticas y el medidor electoral avanza 1.</li>
        </ul>
      </div>
    `;
  }

  function openGuideModal(initialTab = 'intro') {
    let activeTab = initialTab;

    function renderGuide() {
      const title = activeTab === 'intro' ? 'Cómo jugar (1 min)' : 'Reglas clave';
      const content = activeTab === 'intro' ? buildIntroHtml() : buildRulesOnlyHtml();
      openModal(title, `
        <div class="modal-tabs" role="tablist">
          <button class="modal-tab ${activeTab === 'intro' ? 'active' : ''}" type="button" data-tab="intro">Cómo jugar</button>
          <button class="modal-tab ${activeTab === 'rules' ? 'active' : ''}" type="button" data-tab="rules">Reglas clave</button>
        </div>
        ${content}
      `, { locked: false, fullscreen: false });

      els.modalBody.querySelectorAll('[data-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.getAttribute('data-tab');
          renderGuide();
        });
      });
    }

    renderGuide();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // -----------------------------
  // EVENT WIRING
  // -----------------------------
  function init() {
    loadPrefs();
    applyUiTheme();
    updateTimerUI();

    mainRoleSlider = createSliderController(
      els.roleSlider,
      handleSliderUnlocked,
      handleSliderProgress,
      () => AudioEngine.stopSlideCharge()
    );
    execSliderCtrl = createSliderController(els.execSlider, startExecutionCountdown);

    els.btnBack.addEventListener('click', () => {
      if (state.screen === 'setup' || state.screen === 'table' || state.screen === 'president') showScreen('home');
      else if (state.screen === 'reveal') showScreen('setup');
    });

    els.btnSettings.addEventListener('click', openAmbienceModal);
    els.btnRules.addEventListener('click', () => openGuideModal('intro'));

    // Home
    els.btnStartSetup.addEventListener('click', () => {
      if (state.game && state.game.rolesFinished) confirmSafeReset('new');
      else startFreshFromZero();
    });
    els.btnHomeRestart.addEventListener('click', restartKeepingPlayers);
    els.btnResumeGame.addEventListener('click', () => {
      if (state.game && state.game.rolesFinished) showScreen('table');
    });

    // Setup
    els.btnTakePhoto.addEventListener('click', () => {
      state.photoEditTarget = null;
      els.inputPlayerPhoto.value = '';
      els.inputPlayerPhoto.click();
    });

    els.inputPlayerPhoto.addEventListener('change', async () => {
      const file = els.inputPlayerPhoto.files && els.inputPlayerPhoto.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressPhotoFile(file);
        if (state.photoEditTarget) {
          state.playerPhotos[state.photoEditTarget.toLowerCase()] = dataUrl;
          state.photoEditTarget = null;
          savePrefs();
          renderSetup();
        } else {
          state.pendingPhoto = dataUrl;
          updatePendingPhotoUI();
        }
      } catch (_) {
        showSetupError('No se pudo procesar la foto.');
      }
      els.inputPlayerPhoto.value = '';
    });

    els.formAddPlayer.addEventListener('submit', (e) => {
      e.preventDefault();
      addPlayer(els.inputPlayerName.value);
      els.inputPlayerName.focus();
    });

    els.playerList.addEventListener('click', (e) => {
      const photoBtn = e.target.closest('button[data-photo-idx]');
      if (photoBtn) {
        const idx = Number(photoBtn.getAttribute('data-photo-idx'));
        const targetName = state.playerNames[idx];
        if (targetName) {
          state.photoEditTarget = targetName;
          els.inputPlayerPhoto.value = '';
          els.inputPlayerPhoto.click();
        }
        return;
      }
      const btn = e.target.closest('button[data-remove]');
      if (!btn) return;
      removePlayer(Number(btn.getAttribute('data-remove')));
    });

    els.btnClearPlayers.addEventListener('click', () => {
      state.playerNames = [];
      state.playerColors = {};
      state.playerPhotos = {};
      state.pendingPhoto = null;
      state.photoEditTarget = null;
      state.roleHistory = {};
      savePrefs();
      updatePendingPhotoUI();
      showSetupError('');
      renderSetup();
    });

    els.btnDealRoles.addEventListener('click', startNewDeal);
    els.btnNextPlayer.addEventListener('click', advanceReveal);

    // Tap left / right side of Reveal screen to browse sequential tips/teammates (Instagram Stories style)
    els.screens.reveal.addEventListener('click', (e) => {
      if (!activeSeqController) return;
      if (e.target.closest('button, .slide-track, .seq-seg')) return;
      const rect = els.screens.reveal.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      if (relX < rect.width * 0.5) activeSeqController.step(-1);
      else activeSeqController.step(1);
    });

    // First President screen controls
    els.btnRerollPres.addEventListener('click', () => {
      if (!state.game) return;
      const alive = state.game.players.filter((p) => p.alive);
      if (alive.length <= 1) return;
      let nextIdx = state.game.firstPresIdx;
      for (let tries = 0; tries < 10 && nextIdx === state.game.firstPresIdx; tries++) {
        nextIdx = alive[secureRandomInt(alive.length)].id;
      }
      state.game.firstPresIdx = nextIdx;
      renderPresidentScreen();
    });

    els.btnGoTable.addEventListener('click', () => {
      showScreen('table');
    });

    els.powersGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-power]');
      if (!tile) return;
      openPowerDetailModal(tile.getAttribute('data-power'));
    });

    // Discussion Timer presets & controls
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        startDiscussionTimer(Number(btn.getAttribute('data-seconds')));
      });
    });
    els.btnTimerToggle.addEventListener('click', toggleDiscussionTimer);
    els.btnTimerRestart.addEventListener('click', restartDiscussionTimer);
    els.btnTimerReset.addEventListener('click', stopDiscussionTimer);

    els.btnRestartSame.addEventListener('click', () => {
      if (state.game && state.game.gameOver) restartKeepingPlayers();
      else confirmSafeReset('restart');
    });
    els.btnPlayAgain.addEventListener('click', () => {
      if (state.game && state.game.gameOver) startFreshFromZero();
      else confirmSafeReset('new');
    });

    // Modal dismiss (supports top-right X cancel on photo pickers)
    els.btnModalClose.addEventListener('click', () => {
      if (typeof state.modalCancelFn === 'function') {
        const fn = state.modalCancelFn;
        state.modalCancelFn = null;
        fn();
        return;
      }
      closeModal(false);
    });
    els.modalOverlay.addEventListener('click', (e) => {
      if (e.target === els.modalOverlay) closeModal(false);
    });

    // Full-screen Execution Gun controls (Slide-to-Execute + Change Target keeping cylinder loaded)
    els.btnExecChange.addEventListener('click', () => {
      if (state.execFiring) return;
      clearExecTimers();
      els.execOverlay.classList.add('hidden');
      openExecutePicker(true);
    });
    els.btnExecFinish.addEventListener('click', closeExecutionOverlay);

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    showScreen('home');
  }

  init();
})();
