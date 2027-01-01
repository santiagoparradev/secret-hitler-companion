/* =========================================================
   Secret Hitler — Tabletop Companion (Spanish)
   Official 5–10 Player Rules + Anti-Repeat Weighting
   + Subtle Ambience + Discussion Timer + Full-Screen Tools
   ========================================================= */

(() => {
  'use strict';

  const ROLE_STREAK_MULTS = [1, 0.55, 0.16, 0.03];
  const FASCIST_TEAM_ALPHA = 0.72;

  const ROLE_DISTRIBUTION = {
    5:  { liberals: 3, fascists: 1, hitler: 1, hitlerKnowsFascists: true,  track: '5-6' },
    6:  { liberals: 4, fascists: 1, hitler: 1, hitlerKnowsFascists: true,  track: '5-6' },
    7:  { liberals: 4, fascists: 2, hitler: 1, hitlerKnowsFascists: false, track: '7-8' },
    8:  { liberals: 5, fascists: 2, hitler: 1, hitlerKnowsFascists: false, track: '7-8' },
    9:  { liberals: 5, fascists: 3, hitler: 1, hitlerKnowsFascists: false, track: '9-10' },
    10: { liberals: 6, fascists: 3, hitler: 1, hitlerKnowsFascists: false, track: '9-10' }
  };

  const POWER_ICONS = {
    investigate: `
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="20" cy="20" r="12.5" stroke="currentColor" stroke-width="4"/>
        <circle cx="20" cy="20" r="7" stroke="currentColor" stroke-width="2"/>
        <line x1="29.5" y1="29.5" x2="41" y2="41" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>
      </svg>
    `,
    execute: `
      <svg viewBox="0 0 48 48" fill="currentColor">
        <g transform="rotate(-45 24 24)">
          <path d="M18 17 C18 9 21 5 24 4 C27 5 30 9 30 17 Z"/>
          <rect x="18" y="20" width="12" height="17" rx="1"/>
          <rect x="16.5" y="39" width="15" height="4" rx="1"/>
        </g>
      </svg>
    `,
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

  const ROLE_PORTRAITS = {
    liberal: './img/role-liberal.jpg',
    fascist: './img/role-fascist.jpg',
    hitler: './img/role-hitler.jpg'
  };

  // Official Liberal Victory Emblem: Dove encircled by twin Laurel Wreath branches (from Official Board!)
  const LIBERAL_VICTORY_WREATH_SVG = `
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <!-- Left Laurel Wreath Branch -->
      <path d="M48 84 C27 78 16 61 17 42 C18 29 24 19 33 13" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="26" cy="72" rx="6.5" ry="2.7" transform="rotate(-35 26 72)" fill="currentColor"/>
      <ellipse cx="18" cy="59" rx="7" ry="2.8" transform="rotate(-12 18 59)" fill="currentColor"/>
      <ellipse cx="15" cy="44" rx="7" ry="2.8" transform="rotate(14 15 44)" fill="currentColor"/>
      <ellipse cx="18" cy="29" rx="6.5" ry="2.7" transform="rotate(36 18 29)" fill="currentColor"/>
      <ellipse cx="26" cy="18" rx="6" ry="2.5" transform="rotate(52 26 18)" fill="currentColor"/>
      <ellipse cx="35" cy="77" rx="5.5" ry="2.4" transform="rotate(-55 35 77)" fill="currentColor"/>
      <ellipse cx="26" cy="61" rx="5.5" ry="2.4" transform="rotate(-25 26 61)" fill="currentColor"/>
      <ellipse cx="23" cy="45" rx="5.5" ry="2.4" transform="rotate(4 23 45)" fill="currentColor"/>
      <ellipse cx="26" cy="31" rx="5" ry="2.2" transform="rotate(28 26 31)" fill="currentColor"/>
      <!-- Right Laurel Wreath Branch -->
      <path d="M52 84 C73 78 84 61 83 42 C82 29 76 19 67 13" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="74" cy="72" rx="6.5" ry="2.7" transform="rotate(35 74 72)" fill="currentColor"/>
      <ellipse cx="82" cy="59" rx="7" ry="2.8" transform="rotate(12 82 59)" fill="currentColor"/>
      <ellipse cx="85" cy="44" rx="7" ry="2.8" transform="rotate(-14 85 44)" fill="currentColor"/>
      <ellipse cx="82" cy="29" rx="6.5" ry="2.7" transform="rotate(-36 82 29)" fill="currentColor"/>
      <ellipse cx="74" cy="18" rx="6" ry="2.5" transform="rotate(-52 74 18)" fill="currentColor"/>
      <ellipse cx="65" cy="77" rx="5.5" ry="2.4" transform="rotate(55 65 77)" fill="currentColor"/>
      <ellipse cx="74" cy="61" rx="5.5" ry="2.4" transform="rotate(25 74 61)" fill="currentColor"/>
      <ellipse cx="77" cy="45" rx="5.5" ry="2.4" transform="rotate(-4 77 45)" fill="currentColor"/>
      <ellipse cx="74" cy="31" rx="5" ry="2.2" transform="rotate(-28 74 31)" fill="currentColor"/>
      <!-- Ribbon Tie at Bottom -->
      <path d="M44 88 L50 82 L56 88" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Center Dove -->
      <path d="M72 30 C63 34 57 39 53 46 C50 38 44 32 34 30 C39 38 41 44 44 50 C38 52 33 55 31 60 C38 61 43 59 48 57 C49 62 53 66 59 68 C59 63 61 58 64 55 C68 54 71 54 75 51 C70 48 68 45 67 42 C70 38 72 34 72 30 Z" fill="currentColor"/>
    </svg>
  `;

  // Official Fascist Victory Emblem: Eyepatch Skull with Lightning Crack encircled by Coiled Serpent (from Official Board!)
  const FASCIST_VICTORY_SNAKE_SKULL_SVG = `
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <!-- Coiled Serpent Ring -->
      <path d="M41 18 C22 22 12 39 14 57 C16 74 31 86 50 86 C69 86 84 74 86 57 C88 41 79 25 63 19" stroke="currentColor" stroke-width="5.2" stroke-linecap="round"/>
      <!-- Serpent Scales Accent -->
      <path d="M41 18 C22 22 12 39 14 57 C16 74 31 86 50 86 C69 86 84 74 86 57 C88 41 79 25 63 19" stroke="rgba(130,24,20,0.42)" stroke-width="2.2" stroke-dasharray="3 4.5" stroke-linecap="round"/>
      <!-- Serpent Head & Forked Tongue at Top -->
      <path d="M36 16 C40 11 49 11 53 15 C51 20 45 22 39 21 Z" fill="currentColor"/>
      <circle cx="46.5" cy="15.2" r="1.4" fill="#8f201b"/>
      <path d="M52 15 L59 14 M58 14 L62 11 M58 14 L62 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Skull Cranium & Jaw -->
      <path d="M50 26 C35 26 27 36 27 49 C27 56 30 62 35 66 L36 75 C36 78 38.5 80 41.5 80 L58.5 80 C61.5 80 64 78 64 75 L65 66 C70 62 73 56 73 49 C73 36 65 26 50 26 Z" fill="currentColor"/>
      <!-- Lightning Crack on Forehead -->
      <polyline points="53,26 48,34 54,35 49,43" stroke="#8f201b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
      <!-- Eyepatch Strap + Left Eyepatch -->
      <line x1="69" y1="36" x2="31" y2="57" stroke="#8f201b" stroke-width="2.2"/>
      <ellipse cx="40.5" cy="51" rx="7.2" ry="6.2" fill="#8f201b"/>
      <!-- Right Target Eye -->
      <circle cx="60" cy="51" r="6.2" fill="#8f201b"/>
      <circle cx="60" cy="51" r="3.4" fill="currentColor"/>
      <circle cx="60" cy="51" r="1.5" fill="#8f201b"/>
      <!-- Nasal Cavity & Teeth -->
      <polygon points="50,57 47,63 53,63" fill="#8f201b"/>
      <line x1="42" y1="70" x2="42" y2="79" stroke="#8f201b" stroke-width="2.2"/>
      <line x1="47.5" y1="70" x2="47.5" y2="79" stroke="#8f201b" stroke-width="2.2"/>
      <line x1="52.5" y1="70" x2="52.5" y2="79" stroke="#8f201b" stroke-width="2.2"/>
      <line x1="58" y1="70" x2="58" y2="79" stroke="#8f201b" stroke-width="2.2"/>
      <line x1="37" y1="74" x2="63" y2="74" stroke="#8f201b" stroke-width="1.6"/>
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

  const TRASH_ICON_SVG = `
    <svg class="trash-ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
      <path d="M10 11v6"/>
      <path d="M14 11v6"/>
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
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
    playerPhotos: {}, // { [lowerName]: 'data:image/jpeg;base64,...' }
    pendingPhoto: null,
    photoEditTarget: null, // existing player name when editing photo from list
    roleHistory: {},  // { [lowerName]: { lastRole, roleStreak, lastTeam, teamStreak } }
    ambienceTheme: 'rain', // 'off' | 'rain' | 'parlor'
    ambienceVolume: 0.9,   // Default 90%
    revealDurationSec: 10, // Flat equal reveal duration (default 10s, adjustable in Ajustes)
    uiTheme: 'official',   // 'official' (secrethitler.com) | 'noir' (classic dark)
    tableMode: 'board',    // 'board' (full digital tabletop) | 'powers' (classic physical-board companion)
    boardOrientation: 'horizontal', // 'horizontal' (default, auto-90deg on portrait phones!) | 'vertical'
    game: null,
    revealTimerId: null,
    modalLocked: false,
    modalCancelFn: null,
    execStepTimers: [],
    execTarget: null,
    execFiring: false,
    execCylinderLoaded: false,
    legTimers: [],
    legCancelFn: null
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
      if (parsed.tableMode === 'board' || parsed.tableMode === 'powers') {
        state.tableMode = parsed.tableMode;
      }
      if (parsed.boardOrientation === 'horizontal' || parsed.boardOrientation === 'vertical') {
        state.boardOrientation = parsed.boardOrientation;
      }
    } catch (_) {}
  }

  function syncTableOrientation() {
    const isActiveBoard =
      state.screen === 'table' &&
      state.tableMode === 'board' &&
      !(state.game && state.game.gameOver);
    const isPortraitViewport = window.innerHeight > window.innerWidth;
    const shouldForceHorizontal =
      isActiveBoard &&
      state.boardOrientation === 'horizontal' &&
      isPortraitViewport;
    document.body.classList.toggle('table-landscape-forced', shouldForceHorizontal);
  }

  function applyUiTheme() {
    state.uiTheme = 'official';
    document.body.classList.add('theme-official');
    document.body.classList.toggle('mode-powers-only', state.tableMode === 'powers');
    syncTableOrientation();
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', '#dfc08f');
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        playerNames: state.playerNames,
        playerPhotos: state.playerPhotos,
        roleHistory: state.roleHistory,
        ambienceTheme: state.ambienceTheme,
        ambienceVolume: state.ambienceVolume,
        revealDurationSec: state.revealDurationSec,
        uiTheme: state.uiTheme,
        tableMode: state.tableMode,
        boardOrientation: state.boardOrientation
      }));
    } catch (_) {
      // If storage quota is exceeded, save without photos so core prefs never fail
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          playerNames: state.playerNames,
          roleHistory: state.roleHistory,
          ambienceTheme: state.ambienceTheme,
          ambienceVolume: state.ambienceVolume,
          revealDurationSec: state.revealDurationSec,
          uiTheme: state.uiTheme,
          tableMode: state.tableMode,
          boardOrientation: state.boardOrientation
        }));
      } catch (_) {}
    }
  }

  function getPlayerPhoto(name) {
    return state.playerPhotos[name.toLowerCase()] || null;
  }

  function renderAvatarHtml(name, photo, sizeClass = 'avatar-sm') {
    const initial = escapeHtml((name || '?').trim().charAt(0).toUpperCase() || '?');
    const inner = photo
      ? `<img src="${photo}" alt="${escapeHtml(name)}" />`
      : `<span>${initial}</span>`;
    return `<span class="avatar-circle ${sizeClass}">${inner}</span>`;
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

  function clearLegTimers() {
    state.legTimers.forEach((id) => clearTimeout(id));
    state.legTimers = [];
  }

  function createShuffledPolicyDeck() {
    const deck = [];
    for (let i = 0; i < 11; i++) deck.push('fascist');
    for (let i = 0; i < 6; i++) deck.push('liberal');
    return shuffleArray(deck);
  }

  function getFascistPowerForSlot(playerCount, slotNumber) {
    if (playerCount <= 6) {
      if (slotNumber === 3) return 'peek';
      if (slotNumber === 4 || slotNumber === 5) return 'execute';
      return null;
    }
    if (playerCount <= 8) {
      if (slotNumber === 2) return 'investigate';
      if (slotNumber === 3) return 'special';
      if (slotNumber === 4 || slotNumber === 5) return 'execute';
      return null;
    }
    if (slotNumber === 1 || slotNumber === 2) return 'investigate';
    if (slotNumber === 3) return 'special';
    if (slotNumber === 4 || slotNumber === 5) return 'execute';
    return null;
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

    // Realistic 3.6-second multi-pass riffle shuffle sound (3 riffle cascades + bridge flutter + desk square-up)
    function playCardShuffle() {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;

        const playRiffleBurst = (startOffset, cards = 14, baseHz = 1450) => {
          for (let i = 0; i < cards; i++) {
            const t = now + startOffset + i * 0.025 + (i % 2) * 0.004;
            const len = Math.floor(ac.sampleRate * 0.015);
            const buf = ac.createBuffer(1, len, ac.sampleRate);
            const d = buf.getChannelData(0);
            for (let s = 0; s < len; s++) {
              d[s] = (Math.random() * 2 - 1) * Math.exp(-s / (ac.sampleRate * 0.0032));
            }
            const src = ac.createBufferSource();
            src.buffer = buf;

            const bp = ac.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(baseHz + i * 72, t);
            bp.Q.setValueAtTime(1.8, t);

            const g = ac.createGain();
            g.gain.setValueAtTime(0.16 + (i / cards) * 0.09, t);

            src.connect(bp);
            bp.connect(g);
            g.connect(ac.destination);
            src.start(t);
          }
        };

        // 3 realistic riffles + bridge flutter + square-up desk thud
        playRiffleBurst(0.55, 14, 1400);
        playRiffleBurst(1.06, 11, 1780);
        playRiffleBurst(1.85, 14, 1480);
        playRiffleBurst(2.40, 12, 1600);

        const thudT = now + 2.88;
        const thud = ac.createOscillator();
        const tg = ac.createGain();
        thud.type = 'triangle';
        thud.frequency.setValueAtTime(145, thudT);
        thud.frequency.exponentialRampToValueAtTime(52, thudT + 0.09);
        tg.gain.setValueAtTime(0.26, thudT);
        tg.gain.exponentialRampToValueAtTime(0.0001, thudT + 0.12);
        thud.connect(tg);
        tg.connect(ac.destination);
        thud.start(thudT);
        thud.stop(thudT + 0.13);
      } catch (_) {}
    }

    // Neutral Suspenseful Descent Tension Sound (~4.2s climb into the flip — ZERO role tell!)
    function playPolicyDescentTension() {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;

        // Rising filtered tension pad (4.25s slow suspenseful climb into the 3D flip)
        const master = ac.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(0.15, now + 2.4);
        master.gain.linearRampToValueAtTime(0.26, now + 4.18);
        master.gain.exponentialRampToValueAtTime(0.0001, now + 4.45);

        const lp = ac.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(125, now);
        lp.frequency.exponentialRampToValueAtTime(780, now + 4.18);
        lp.Q.setValueAtTime(2.6, now);
        lp.connect(master);
        master.connect(ac.destination);

        [73.42, 110.0, 146.83].forEach((freq, idx) => {
          const osc = ac.createOscillator();
          osc.type = idx === 0 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.06, now + 4.25);
          const g = ac.createGain();
          g.gain.setValueAtTime(idx === 0 ? 0.45 : 0.28, now);
          osc.connect(g);
          g.connect(lp);
          osc.start(now);
          osc.stop(now + 4.5);
        });

        // 6 accelerating deep suspense pulse thumps across the 4.2s build-up
        [0.15, 1.05, 1.85, 2.55, 3.18, 3.72].forEach((off, idx) => {
          const t = now + off;
          const th = ac.createOscillator();
          const tg = ac.createGain();
          th.type = 'sine';
          th.frequency.setValueAtTime(84 + idx * 5, t);
          th.frequency.exponentialRampToValueAtTime(30, t + 0.2);
          const peak = 0.18 + idx * 0.05;
          tg.gain.setValueAtTime(0.0001, t);
          tg.gain.linearRampToValueAtTime(peak, t + 0.018);
          tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
          th.connect(tg);
          tg.connect(ac.destination);
          th.start(t);
          th.stop(t + 0.27);
        });
      } catch (_) {}
    }

    // Unique Escalating Reveal Audio:
    // - LIBERAL: Beautiful radiant orchestral/harp ascending major-9th chord + warm shimmering bloom!
    // - FASCISTA: Heavy menacing dark brass & sub-bass dread swell + metallic resonance crescendo!
    function playPolicyFlipSound(party) {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;

        if (party === 'liberal') {
          // Warm uplifting harmonic pad bloom (C4 + G4 + B4) swelling cleanly
          const padGain = ac.createGain();
          padGain.gain.setValueAtTime(0.0001, now);
          padGain.gain.linearRampToValueAtTime(0.14, now + 0.22);
          padGain.gain.linearRampToValueAtTime(0.19, now + 0.85);
          padGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
          padGain.connect(ac.destination);

          [261.63, 392.0, 493.88].forEach((freq) => {
            const osc = ac.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            osc.connect(padGain);
            osc.start(now);
            osc.stop(now + 2.15);
          });

          // Sparkling harp/celesta ascending major-9th arpeggio (C4 -> E4 -> G4 -> B4 -> D5 -> G5)
          const harpNotes = [261.63, 329.63, 392.0, 493.88, 587.33, 783.99];
          harpNotes.forEach((freq, idx) => {
            const t = now + idx * 0.085;
            const osc = ac.createOscillator();
            const overtone = ac.createOscillator();
            const g = ac.createGain();
            osc.type = 'triangle';
            overtone.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);
            overtone.frequency.setValueAtTime(freq * 2, t);

            const og = ac.createGain();
            og.gain.setValueAtTime(0.24, t);

            const peak = 0.13 + idx * 0.015;
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(peak, t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);

            osc.connect(g);
            overtone.connect(og);
            og.connect(g);
            g.connect(ac.destination);
            osc.start(t);
            overtone.start(t);
            osc.stop(t + 1.4);
            overtone.stop(t + 1.4);
          });
        } else {
          // FASCIST: Heavy initial dread impact + intensifying low-brass tritone crescendo!
          const sub = ac.createOscillator();
          const sg = ac.createGain();
          sub.type = 'sine';
          sub.frequency.setValueAtTime(115, now);
          sub.frequency.exponentialRampToValueAtTime(30, now + 0.55);
          sg.gain.setValueAtTime(0.42, now);
          sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
          sub.connect(sg);
          sg.connect(ac.destination);
          sub.start(now);
          sub.stop(now + 0.68);

          // Menacing brass tritone swell (D2 + Ab2 + D3 + F3) that intensifies after impact!
          const brassFilter = ac.createBiquadFilter();
          brassFilter.type = 'lowpass';
          brassFilter.frequency.setValueAtTime(260, now);
          brassFilter.frequency.exponentialRampToValueAtTime(980, now + 0.65);
          brassFilter.frequency.exponentialRampToValueAtTime(220, now + 2.05);
          brassFilter.Q.setValueAtTime(1.8, now);

          const brassGain = ac.createGain();
          brassGain.gain.setValueAtTime(0.0001, now);
          brassGain.gain.linearRampToValueAtTime(0.24, now + 0.06);
          brassGain.gain.linearRampToValueAtTime(0.32, now + 0.68);
          brassGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

          brassFilter.connect(brassGain);
          brassGain.connect(ac.destination);

          [73.42, 103.83, 146.83, 174.61].forEach((freq, idx) => {
            const osc = ac.createOscillator();
            osc.type = idx < 2 ? 'sawtooth' : 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.965, now + 2.0);
            const g = ac.createGain();
            g.gain.setValueAtTime(idx < 2 ? 0.34 : 0.22, now);
            osc.connect(g);
            g.connect(brassFilter);
            osc.start(now);
            osc.stop(now + 2.12);
          });

          // Subtle dark metallic resonance clang on reveal
          const clangLen = Math.floor(ac.sampleRate * 0.22);
          const clangBuf = ac.createBuffer(1, clangLen, ac.sampleRate);
          const cd = clangBuf.getChannelData(0);
          for (let i = 0; i < clangLen; i++) {
            cd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.055));
          }
          const clangSrc = ac.createBufferSource();
          clangSrc.buffer = clangBuf;
          const bp = ac.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(620, now);
          bp.Q.setValueAtTime(3.2, now);
          const cg = ac.createGain();
          cg.gain.setValueAtTime(0.26, now);
          clangSrc.connect(bp);
          bp.connect(cg);
          cg.connect(ac.destination);
          clangSrc.start(now);
        }
      } catch (_) {}
    }

    function playStarLockSound(party) {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        const base = party === 'liberal' ? 587.33 : 220.0;
        [base, base * 1.5].forEach((freq, idx) => {
          const osc = ac.createOscillator();
          const g = ac.createGain();
          osc.type = party === 'liberal' ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.04);
          g.gain.setValueAtTime(0.0001, now + idx * 0.04);
          g.gain.linearRampToValueAtTime(0.16, now + idx * 0.04 + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.36);
          osc.connect(g);
          g.connect(ac.destination);
          osc.start(now + idx * 0.04);
          osc.stop(now + idx * 0.04 + 0.4);
        });
      } catch (_) {}
    }

    function playFascistVictory() {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        const notes = [146.83, 130.81, 116.54, 110.0];
        notes.forEach((freq, idx) => {
          const t = now + idx * 0.18;
          const osc = ac.createOscillator();
          const lp = ac.createBiquadFilter();
          const g = ac.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, t);
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(480, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.18, t + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.72);
          osc.connect(lp);
          lp.connect(g);
          g.connect(ac.destination);
          osc.start(t);
          osc.stop(t + 0.76);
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

    // Sequential Policy Card Deal Flip Sound (1st -> 2nd -> 3rd card)
    function playCardDealFlip(idx = 0) {
      playMechanicalClick(1250 + idx * 240, 0.24);
    }

    // Role Reveal Roulette Mechanical Tick (identical cadence for all roles)
    function playRouletteTick(stepIdx = 0) {
      playMechanicalClick(1350 + stepIdx * 95, Math.min(0.32, 0.16 + stepIdx * 0.01));
    }

    // Identical Punchy Lock-In Chime when Grayscale Roulette locks onto Full-Color Role (ZERO role tell!)
    function playRoleLockSound() {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime;
        playMechanicalClick(2650, 0.36);
        [220, 329.63].forEach((freq, idx) => {
          const osc = ac.createOscillator();
          const g = ac.createGain();
          osc.type = idx === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(idx === 0 ? 0.18 : 0.12, now + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
          osc.connect(g);
          g.connect(ac.destination);
          osc.start(now);
          osc.stop(now + 0.72);
        });
      } catch (_) {}
    }

    // iOS Safari First-Gesture Unlock + Background Firearm Sample Warmup
    let unlocked = false;
    function unlock() {
      if (unlocked) return;
      try {
        const ac = getCtx();
        if (!ac) return;
        unlocked = true;
        if (ac.state === 'suspended') {
          ac.resume().catch(() => {});
        }
        // Play a 1-sample silent buffer to unlock Web Audio reliably on iOS Safari
        const silent = ac.createBuffer(1, 1, ac.sampleRate);
        const src = ac.createBufferSource();
        src.buffer = silent;
        src.connect(ac.destination);
        src.start(0);
        loadFirearmBuffers();
      } catch (_) {}
    }

    return {
      unlock,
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
      playFascistVictory,
      playCardShuffle,
      playPolicyDescentTension,
      playPolicyFlipSound,
      playStarLockSound,
      updateSlideCharge,
      stopSlideCharge,
      playRevealCommitSound,
      playCardDealFlip,
      playRouletteTick,
      playRoleLockSound,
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
    // Reveal (Illustrated Roulette Role Card)
    revealCounter: document.getElementById('reveal-counter'),
    revealPips: document.getElementById('reveal-pips'),
    sealedPlayerAvatar: document.getElementById('sealed-player-avatar'),
    sealedPlayerName: document.getElementById('sealed-player-name'),
    roleCardFrame: document.getElementById('role-card-frame'),
    coverLayer: document.getElementById('cover-layer'),
    revealShell: document.getElementById('reveal-shell'),
    portraitHero: document.getElementById('portrait-hero'),
    portraitImg: document.getElementById('portrait-img'),
    revealFlash: document.getElementById('reveal-flash'),
    roulettePill: document.getElementById('roulette-pill'),
    roleBannerTitle: document.getElementById('role-banner-title'),
    seqSlideViewport: document.getElementById('seq-slide-viewport'),
    seqProgressRow: document.getElementById('seq-progress-row'),
    seqHintLeft: document.getElementById('seq-hint-left'),
    seqHintRight: document.getElementById('seq-hint-right'),
    seqNavCaption: document.getElementById('seq-nav-caption'),
    revealSliderWrap: document.getElementById('reveal-slider-wrap'),
    roleSlider: document.getElementById('role-slider'),
    btnNextPlayer: document.getElementById('btn-next-player'),
    // First President Screen
    presRevealAvatar: document.getElementById('pres-reveal-avatar'),
    presRevealName: document.getElementById('pres-reveal-name'),
    btnRerollPres: document.getElementById('btn-reroll-pres'),
    btnGoTable: document.getElementById('btn-go-table'),
    // Table & Approved Option A Tabletop Board
    gameoverHero: document.getElementById('gameover-hero'),
    gameoverDove: document.getElementById('gameover-dove'),
    gameoverTitle: document.getElementById('gameover-title'),
    gameoverSub: document.getElementById('gameover-sub'),
    btnBoardMenu: document.getElementById('btn-board-menu'),
    btnBoardSettings: document.getElementById('btn-board-settings'),
    btnBoardRules: document.getElementById('btn-board-rules'),
    grayDeckSvg: document.getElementById('gray-deck-svg'),
    messyDiscardStack: document.getElementById('messy-discard-stack'),
    boardView: document.getElementById('board-view'),
    powersView: document.getElementById('powers-view'),
    liberalTrackCount: document.getElementById('liberal-track-count'),
    fascistTrackCount: document.getElementById('fascist-track-count'),
    liberalStarPanel: document.getElementById('liberal-star-panel'),
    fascistStarPanel: document.getElementById('fascist-star-panel'),
    fascistCriticalPill: document.getElementById('fascist-critical-pill'),
    liberalSlots: document.getElementById('liberal-slots'),
    fascistSlots: document.getElementById('fascist-slots'),
    chaosTopSeal: document.getElementById('chaos-top-seal'),
    chaosGaugeTrack: document.getElementById('chaos-gauge-track'),
    chaosGaugeFill: document.getElementById('chaos-gauge-fill'),
    etDots: document.getElementById('et-dots'),
    btnEtUndo: document.getElementById('btn-et-undo'),
    btnEtAdd: document.getElementById('btn-et-add'),
    btnDrawDeck: document.getElementById('btn-draw-deck'),
    drawPileCount: document.getElementById('draw-pile-count'),
    discardPileCount: document.getElementById('discard-pile-count'),
    tableMetaBar: document.getElementById('table-meta-bar'),
    powersGrid: document.getElementById('powers-grid'),
    tableFooter: document.getElementById('table-footer'),
    btnRestartSame: document.getElementById('btn-restart-same'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    // Legislative Session & Deck Shuffle Overlay + Floating Flight Layer
    legOverlay: document.getElementById('leg-overlay'),
    legFxFlash: document.getElementById('leg-fx-flash'),
    legHeader: document.getElementById('leg-header'),
    legTitle: document.getElementById('leg-title'),
    btnLegClose: document.getElementById('btn-leg-close'),
    legBody: document.getElementById('leg-body'),
    morphLayer: document.getElementById('morph-layer'),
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
    const hasActiveInProgress = Boolean(state.game && state.game.rolesFinished && !state.game.gameOver);
    els.btnResumeGame.classList.toggle('hidden', !hasActiveInProgress);
    els.btnStartSetup.classList.toggle('btn-primary', !hasActiveInProgress);
    els.btnStartSetup.classList.toggle('btn-secondary', hasActiveInProgress);
  }

  function showScreen(name) {
    clearAllRevealTimers();
    AudioEngine.stopSuspense(false);
    state.screen = name;
    document.body.classList.toggle('screen-is-table', name === 'table');
    if (name !== 'table') {
      document.body.classList.remove('table-landscape-forced', 'is-table-gameover');
    }
    syncTableOrientation();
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
    clearLegTimers();
    closeLegOverlay();
    AudioEngine.stopSuspense(false);
    state.playerNames = [];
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
    clearLegTimers();
    closeLegOverlay();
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
    let disabled = trackEl.classList.contains('is-disabled');

    function setDisabled(flag) {
      disabled = Boolean(flag);
      trackEl.classList.toggle('is-disabled', disabled);
      trackEl.setAttribute('aria-disabled', disabled ? 'true' : 'false');
      if (disabled) reset(false);
    }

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
      if (unlocked || disabled) return;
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

    const getPointerAxis = (e) => (
      document.body.classList.contains('table-landscape-forced') ? e.clientY : e.clientX
    );

    trackEl.addEventListener('pointerdown', (e) => {
      if (unlocked || disabled) return;
      measure();
      dragging = true;
      trackEl.classList.remove('snapping');
      startX = getPointerAxis(e) - currentOffset;
      try { trackEl.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });

    trackEl.addEventListener('pointermove', (e) => {
      if (!dragging || unlocked || disabled) return;
      updateVisual(getPointerAxis(e) - startX);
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
      if (disabled) return;
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        measure();
        completeUnlock();
      }
    });

    return { reset, setDisabled };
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
        const photo = getPlayerPhoto(name);
        return `
          <li class="player-item">
            <button class="avatar-btn" type="button" data-photo-idx="${idx}" aria-label="Cambiar foto de ${escapeHtml(name)}">
              ${renderAvatarHtml(name, photo, 'avatar-md')}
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

    clearLegTimers();
    closeLegOverlay();
    const dealtRoles = dealWeightedRoles(state.playerNames, config);

    const players = state.playerNames.map((name, idx) => {
      const role = dealtRoles[idx];
      return {
        id: idx,
        name,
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
      winner: null,
      winReason: null,
      eliminatedHitlerName: null,
      investigateMax,
      investigateUsed: 0,
      executeMax: 2,
      executeUsed: 0,
      // Digital Policy Deck & Vertical Board State
      drawPile: createShuffledPolicyDeck(),
      discardPile: [],
      liberalEnacted: 0,
      fascistEnacted: 0,
      electionTracker: 0,
      tableTab: 'board',
      needsInitialShuffleAnim: true,
      lastEnactedInfo: null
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
      : `<div class="photo-tile-fallback"><span class="photo-tile-initial">${initial}</span></div>`;

    const badgeHtml = isHitler
      ? `<span class="hitler-crown-pill">★ HITLER</span>`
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
        : `<div class="seq-ally-fallback"><span class="seq-ally-initial">${initial}</span></div>`;
      const tagContent = slide.isHitler
        ? `★ ${escapeHtml(slide.tag)}`
        : escapeHtml(slide.tag);
      const displayHeadline = slide.isHitler
        ? `${escapeHtml(p.name)} ES HITLER`
        : escapeHtml(p.name);

      return `
        <div class="seq-slide seq-ally-slide ${slide.isHitler ? 'is-hitler-ally' : ''}">
          ${mediaHtml}
          <div class="seq-ally-top">
            <span class="seq-ally-tag">${tagContent}</span>
          </div>
          <div class="seq-ally-bottom">
            <h3 class="seq-ally-name">${displayHeadline}</h3>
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
    els.sealedPlayerName.style.color = '';
    els.sealedPlayerAvatar.innerHTML = renderAvatarHtml(
      currentPlayer.name,
      currentPlayer.photo,
      'avatar-back-hero'
    );

    // Reset Illustrated Roulette Role Card cleanly to Stage 0 cover
    els.roleCardFrame.className = 'role-card-frame';
    els.roleCardFrame.style.transform = '';
    els.coverLayer.classList.remove('hidden');
    els.revealShell.className = 'reveal-shell';
    els.portraitHero.className = 'portrait-hero';
    els.roulettePill.classList.remove('hidden');
    els.revealFlash.classList.remove('boom');
    els.seqSlideViewport.innerHTML = '';
    els.seqProgressRow.innerHTML = '';
    els.seqNavCaption.classList.add('hidden');

    els.revealSliderWrap.classList.remove('hidden');
    els.btnNextPlayer.classList.add('hidden');
    els.btnNextPlayer.disabled = true;

    if (mainRoleSlider) mainRoleSlider.reset(false);
  }

  function handleSliderProgress(progress, snapping) {
    // Subtle physical tension scale while sliding — ZERO reveal until commit!
    const sc = (1 + progress * 0.025).toFixed(4);
    els.roleCardFrame.style.transform = snapping ? '' : `scale(${sc})`;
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

    els.roleCardFrame.style.transform = '';
    els.revealSliderWrap.classList.add('hidden');
    els.coverLayer.classList.add('hidden');
    els.revealShell.classList.add('visible');
    els.portraitHero.classList.add('is-roulette');
    els.roulettePill.classList.remove('hidden');

    const roleLabel = getRoleTitle(currentPlayer.role);
    els.roleBannerTitle.textContent = `ERES ${roleLabel}`;

    const slides = buildSequentialSlides(currentPlayer, state.game);
    const totalMs = Math.max(5000, (state.revealDurationSec || 10) * 1000);

    els.seqProgressRow.innerHTML = slides.map((_, idx) => `
      <button class="seq-seg" type="button" data-seq-idx="${idx}" aria-label="Tarjeta ${idx + 1}">
        <span class="seq-seg-fill"></span>
      </button>
    `).join('');
    els.seqNavCaption.classList.toggle('hidden', slides.length <= 1);
    if (els.seqHintLeft) els.seqHintLeft.classList.toggle('is-disabled', slides.length <= 1);
    if (els.seqHintRight) els.seqHintRight.classList.toggle('is-disabled', slides.length <= 1);

    els.roleCardFrame.dataset.flatDurationMs = String(totalMs);
    els.roleCardFrame.dataset.slideCount = String(slides.length);

    let currentSlideIdx = 0;
    let cardsStageOpen = false;

    function showSlideAt(idx, animateBarMs = 0) {
      const clamped = Math.max(0, Math.min(slides.length - 1, idx));
      currentSlideIdx = clamped;
      if (!slides[clamped]) return;

      els.seqSlideViewport.innerHTML = renderSlideHtml(slides[clamped]);
      els.roleCardFrame.dataset.activeSlide = String(clamped);

      if (els.seqHintLeft) els.seqHintLeft.classList.toggle('is-disabled', slides.length <= 1 || clamped <= 0);
      if (els.seqHintRight) els.seqHintRight.classList.toggle('is-disabled', slides.length <= 1 || clamped >= slides.length - 1);

      const segs = Array.from(els.seqProgressRow.querySelectorAll('.seq-seg'));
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

    // Stories-style manual tap controller (NO-OP at ends!)
    activeSeqController = {
      step(dir) {
        if (!cardsStageOpen || slides.length <= 1) return;
        const nextIdx = currentSlideIdx + dir;
        if (nextIdx < 0 || nextIdx >= slides.length) return;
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

    // STAGE 1: Rapid Grayscale Character Portrait Roulette (~1.78s, IDENTICAL cadence for ALL roles!)
    const rolesCycle = ['liberal', 'fascist', 'hitler'];
    const delays = [65, 70, 75, 80, 90, 100, 115, 130, 150, 175, 205, 240, 285];
    let elapsed = 0;
    let lastPicked = '';

    delays.forEach((stepMs, idx) => {
      revealExtraTimers.push(setTimeout(() => {
        if (!state.game || state.screen !== 'reveal') return;
        let nextRole = rolesCycle[idx % 3];
        if (idx === delays.length - 1 && nextRole === currentPlayer.role) {
          nextRole = rolesCycle[(idx + 1) % 3];
        }
        if (nextRole === lastPicked) {
          nextRole = rolesCycle[(rolesCycle.indexOf(nextRole) + 1) % 3];
        }
        lastPicked = nextRole;

        els.portraitImg.src = ROLE_PORTRAITS[nextRole];
        els.portraitHero.classList.remove('tick-pop');
        void els.portraitHero.offsetWidth;
        els.portraitHero.classList.add('tick-pop');
        AudioEngine.playRouletteTick(idx);
      }, elapsed));
      elapsed += stepMs;
    });

    // LOCK-IN BEAT (~1.82s): Flash & Bloom into FULL-COLOR Illustrated Portrait!
    const lockAt = elapsed + 40;
    revealExtraTimers.push(setTimeout(() => {
      if (!state.game || state.screen !== 'reveal') return;
      els.portraitImg.src = ROLE_PORTRAITS[currentPlayer.role];
      els.portraitHero.classList.remove('is-roulette', 'tick-pop');
      els.portraitHero.classList.add('is-locked');
      els.roulettePill.classList.add('hidden');
      els.roleCardFrame.classList.add(`revealed-${currentPlayer.role}`);
      els.revealFlash.classList.remove('boom');
      void els.revealFlash.offsetWidth;
      els.revealFlash.classList.add('boom');
      AudioEngine.playRoleLockSound();
      triggerHaptic(18);
    }, lockAt));

    // STAGE 2: Smoothly glide Full-Color Portrait up -> show Sequential Cards!
    const stage2At = Math.min(Math.round(totalMs * 0.44), lockAt + 1550);
    const cardsTotalMs = Math.max(1800, totalMs - stage2At);
    const perCardMs = Math.round(cardsTotalMs / Math.max(1, slides.length));

    revealExtraTimers.push(setTimeout(() => {
      if (!state.game || state.screen !== 'reveal') return;
      cardsStageOpen = true;
      els.revealShell.classList.add('stage-cards');

      const segs = Array.from(els.seqProgressRow.querySelectorAll('.seq-seg'));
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
    }, stage2At));

    // Unlock "Ocultar y pasar" at exact flat totalMs (same flat duration for every player!)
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
    els.presRevealName.style.color = '';
    els.presRevealAvatar.innerHTML = renderAvatarHtml(
      firstPres.name,
      firstPres.photo,
      'avatar-pres-hero'
    );
  }

  function renderTableDashboard() {
    if (!state.game) return showScreen('setup');
    const {
      players, config, gameOver, winner, winReason, eliminatedHitlerName,
      investigateMax, investigateUsed, executeMax, executeUsed, tableTab
    } = state.game;
    const count = players.length;
    const aliveCount = players.filter((p) => p.alive).length;

    els.screens.table.classList.toggle('is-gameover', Boolean(gameOver));
    document.body.classList.toggle('is-table-gameover', Boolean(gameOver));
    els.gameoverHero.classList.toggle('hidden', !gameOver);
    els.tableFooter.classList.toggle('gameover-actions', Boolean(gameOver));

    if (gameOver) {
      const isFascistWin = winner === 'fascist';
      els.gameoverHero.classList.toggle('fascist-win', isFascistWin);
      els.gameoverDove.innerHTML = isFascistWin ? ROLE_EMBLEMS.fascist : ROLE_EMBLEMS.liberal;
      els.gameoverTitle.textContent = isFascistWin ? '¡GANAN LOS FASCISTAS!' : '¡GANAN LOS LIBERALES!';
      if (winReason) {
        els.gameoverSub.textContent = `${winReason}. Inicia una nueva ronda.`;
      } else {
        els.gameoverSub.textContent = `Hitler (${eliminatedHitlerName}) fue eliminado. Inicia una nueva ronda.`;
      }
    }

    // Table Mode Setting: 'board' (Approved Option A Full Tabletop) vs 'powers' (Classic Powers-Only Companion)
    const isPowersOnly = state.tableMode === 'powers';
    document.body.classList.toggle('mode-powers-only', isPowersOnly);
    syncTableOrientation();

    els.boardView.classList.toggle('hidden', isPowersOnly);
    els.powersView.classList.toggle('hidden', !isPowersOnly);

    // Render Approved Option A Tabletop Board
    renderVerticalBoard();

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

    // Trigger initial deck shuffle animation ONLY in Full Tabletop mode (skip in physical-board Powers-Only mode!)
    if (!isPowersOnly && state.game.needsInitialShuffleAnim && !gameOver) {
      state.game.needsInitialShuffleAnim = false;
      requestAnimationFrame(() => {
        runDeckShuffleAnimation({ reason: 'start', count: state.game.drawPile.length });
      });
    }
  }

  // -----------------------------
  // VERTICAL POLICY BOARD & DECK SHUFFLE + LEGISLATIVE SESSION ENGINE
  // -----------------------------
  const DOVE_PATH = `M55 13 C45 17 38 23 33 30 C30 22 23 15 12 13 C17 21 19 28 23 34 C16 36 11 40 8 45 C16 46 22 44 27 42 C28 47 32 52 39 54 C39 48 41 43 45 39 C49 38 53 38 57 35 C52 32 49 29 48 26 C52 22 54 18 55 13 Z`;

  const CHAOS_SEAL_SVG = `
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="14.5" stroke="currentColor" stroke-width="2.4" stroke-dasharray="3 2.8" stroke-linecap="round"/>
      <text x="18" y="24" text-anchor="middle" fill="currentColor" font-family="Jost, Oswald, sans-serif" font-size="18" font-weight="800">?</text>
    </svg>
  `;

  const FASCIST_VICTORY_WHITE_SKULL = `
    <svg viewBox="0 0 64 64" fill="#fff6ec" aria-hidden="true">
      <path d="M18 16 L23 7 L32 13 L41 7 L46 16 Z"/>
      <path d="M32 19 C21 19 14 26 14 36 C14 42 16.5 46 20 48.5 L21 55 C21 56.5 22.5 58 24 58 L40 58 C41.5 58 43 56.5 43 55 L44 48.5 C47.5 46 50 42 50 36 C50 26 43 19 32 19 Z M24.5 40.5 C21.8 40.5 19.8 38.5 19.8 36 C19.8 33.5 21.8 31.5 24.5 31.5 C27.2 31.5 29.2 33.5 29.2 36 C29.2 38.5 27.2 40.5 24.5 40.5 Z M39.5 40.5 C36.8 40.5 34.8 38.5 34.8 36 C34.8 33.5 36.8 31.5 39.5 31.5 C42.2 31.5 44.2 33.5 44.2 36 C44.2 38.5 42.2 40.5 39.5 40.5 Z"/>
    </svg>
  `;

  // Authentic Vintage Secret Hitler Article Policy Card (variant: 'liberal' | 'fascist' | 'back')
  // Tightened inner text margins so text never touches the inner border!
  function buildPolicyArticleSvg(variant) {
    const isLib = variant === 'liberal';
    const isBack = variant === 'back';
    const accent = isBack ? '#68645d' : (isLib ? '#518ea4' : '#df5c43');
    const paper = isBack ? '#e9e1d1' : '#f7e7c5';
    const lip = isBack ? '#beb5a4' : '#d7be92';
    const label = isBack ? 'POLÍTICA' : (isLib ? 'LIBERAL' : 'FASCISTA');

    let emblem = '';
    if (isBack) {
      emblem = `
        <circle cx="100" cy="70" r="28" fill="none" stroke="${accent}" stroke-width="5.5" stroke-dasharray="5 4"/>
        <text x="100" y="84" text-anchor="middle" fill="${accent}" font-family="Jost, Oswald, Futura, sans-serif" font-size="42" font-weight="800">?</text>
      `;
    } else if (isLib) {
      emblem = `<path d="M126 42 C112 48 102 57 95 67 C91 55 81 45 65 42 C72 54 75 64 81 73 C71 76 64 81 60 88 C71 90 80 87 87 84 C88 91 94 98 104 101 C104 93 107 86 112 80 C118 79 124 79 129 74 C122 70 118 66 117 61 C122 55 125 49 126 42 Z" fill="${accent}"/>`;
    } else {
      emblem = `<path d="M100 38 C81 38 70 50 70 67 C70 77 74 84 80 88 L81 98 C81 101 84 103 87 103 L113 103 C116 103 119 101 119 98 L120 88 C126 84 130 77 130 67 C130 50 119 38 100 38 Z M87 76 C82 76 78.5 72.5 78.5 68 C78.5 63.5 82 60 87 60 C92 60 95.5 63.5 95.5 68 C95.5 72.5 92 76 87 76 Z M100 88 L95.5 80 L104.5 80 Z M113 76 C108 76 104.5 72.5 104.5 68 C104.5 63.5 108 60 113 60 C118 60 121.5 63.5 121.5 68 C121.5 72.5 118 76 113 76 Z M90 99 L90 91 L94 91 L94 99 Z M98 99 L98 91 L102 91 L102 99 Z M106 99 L106 91 L110 91 L110 99 Z" fill="${accent}"/>`;
    }

    return `
      <svg class="policy-article-svg" viewBox="0 0 200 276" fill="none" aria-hidden="true">
        <rect x="2" y="10" width="196" height="264" rx="16" fill="${lip}"/>
        <rect x="2" y="2" width="196" height="262" rx="16" fill="${paper}"/>
        <rect x="16" y="16" width="168" height="234" rx="9" fill="${accent}"/>
        <rect x="28" y="28" width="144" height="210" rx="4" fill="${paper}"/>
        <polygon points="146,28 172,28 172,54" fill="${accent}"/>
        <polygon points="146,28 146,54 172,54" fill="${paper}" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>
        <g fill="${paper}" opacity="0.82">
          <circle cx="21" cy="74" r="2.2"/><rect x="18" y="128" width="5" height="2.4" rx="1"/>
          <circle cx="23" cy="192" r="2.5"/><circle cx="179" cy="108" r="2.2"/>
          <rect x="176" y="166" width="6" height="2.6" rx="1"/><circle cx="100" cy="244" r="3"/>
          <circle cx="52" cy="21" r="1.8"/><circle cx="150" cy="244" r="2"/>
        </g>
        ${emblem}
        <text x="100" y="138" text-anchor="middle" fill="${accent}" font-family="Jost, Oswald, Futura, sans-serif" font-size="21.5" font-weight="800" letter-spacing="1">${label}</text>
        <line x1="38" y1="150" x2="162" y2="150" stroke="${accent}" stroke-width="2.8" stroke-dasharray="3.5 5" stroke-linecap="round"/>
        <text x="38" y="171" fill="${accent}" font-family="Jost, Oswald, sans-serif" font-size="12.5" font-weight="800" letter-spacing="0.8">ARTÍCULO</text>
        <g stroke="${accent}" stroke-width="3" stroke-linecap="round">
          <line x1="115" y1="162" x2="162" y2="162"/>
          <line x1="115" y1="170" x2="162" y2="170"/>
          <line x1="38" y1="184" x2="162" y2="184"/>
          <line x1="38" y1="195" x2="162" y2="195"/>
          <line x1="38" y1="208" x2="162" y2="208"/>
          <line x1="38" y1="219" x2="162" y2="219"/>
        </g>
      </svg>
    `;
  }

  function buildMysteryPolicySvg() {
    return buildPolicyArticleSvg('back');
  }

  const BOARD_SLOT_RULES = {
    investigate: {
      title: 'Investigar Lealtad',
      icon: POWER_ICONS.investigate,
      body: 'El Presidente elige a un jugador para ver en secreto su bando (Liberal o Fascista). Después puede decir la verdad o mentir a la mesa.',
      callout: 'Hitler aparece como Fascista al ser investigado, nunca se revela su rol especial.'
    },
    peek: {
      title: 'Ver 3 Políticas',
      icon: POWER_ICONS.peek,
      body: 'El Presidente mira en secreto las 3 cartas superiores del mazo de Políticas y luego las devuelve arriba exactamente en el mismo orden. Puede decir la verdad o mentir.',
      callout: 'Importante: si quedan menos de 3 cartas, primero se baraja el mazo completo y después se realiza la investigación.'
    },
    special: {
      title: 'Elección Especial',
      icon: POWER_ICONS.special,
      body: 'El Presidente elige a cualquier otro jugador de la mesa (incluso con límite de mandato) como el próximo Candidato a Presidente.',
      callout: 'No salta a nadie: al terminar esa ronda, la presidencia vuelve al jugador a la izquierda de quien activó este poder. Si elige al siguiente en la rotación, ese jugador será candidato dos veces seguidas.'
    },
    execute: {
      title: 'Ejecutar Jugador',
      icon: POWER_ICONS.execute,
      body: 'El Presidente elimina formalmente a un jugador de la partida. El jugador eliminado no puede hablar, votar ni ser candidato por el resto del juego.',
      callout: 'Si el jugador ejecutado es Hitler, los Liberales ganan al instante. Si no es Hitler, su bando permanece secreto.',
      toolKey: 'execute'
    },
    veto: {
      title: 'Poder de Veto',
      icon: `
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="24" cy="24" r="18"/>
          <line x1="11.5" y1="11.5" x2="36.5" y2="36.5"/>
        </svg>
      `,
      body: 'Se desbloquea de forma permanente cuando se coloca la 5.ª política fascista. Permite a Canciller y Presidente descartar las 2 cartas sin aprobar ninguna.',
      callout: 'Si el Canciller propone vetar y el Presidente acepta, ambas cartas se descartan y el medidor de Caos avanza 1. Si el Presidente rechaza el Veto, el Canciller debe aprobar una carta.'
    },
    victory: {
      title: 'Victoria Fascista',
      icon: FASCIST_VICTORY_SNAKE_SKULL_SVG,
      body: 'Si se coloca la 6.ª política fascista en el tablero, el equipo Fascista gana la partida de inmediato.',
      callout: 'Recuerda: los Fascistas también ganan inmediatamente si Hitler es elegido Canciller cuando ya hay 3 o más políticas fascistas en la mesa.'
    }
  };

  function openSlotRuleModal(ruleKey) {
    const info = BOARD_SLOT_RULES[ruleKey];
    if (!info) return;

    let canLaunchTool = false;
    let launchLabel = '';
    if (state.game && !state.game.gameOver) {
      if (ruleKey === 'investigate' && state.game.investigateUsed < state.game.investigateMax) {
        canLaunchTool = true;
        launchLabel = 'Usar Investigar ahora';
      } else if (ruleKey === 'execute' && state.game.executeUsed < state.game.executeMax) {
        canLaunchTool = true;
        launchLabel = 'Usar Ejecutar ahora';
      } else if (ruleKey === 'peek') {
        canLaunchTool = true;
        launchLabel = 'Ver 3 Políticas ahora';
      }
    }

    openModal(info.title, `
      <div class="power-detail-box">
        <div class="power-detail-ico">${info.icon}</div>
        <p>${escapeHtml(info.body)}</p>
        <div class="power-callout">${escapeHtml(info.callout)}</div>
      </div>
      ${canLaunchTool ? `<button class="btn btn-primary" type="button" id="btn-slot-launch-tool">${escapeHtml(launchLabel)}</button>` : ''}
      <button class="btn btn-dark" type="button" id="btn-slot-rule-close">Entendido</button>
    `, { locked: false, fullscreen: false });

    const btnLaunch = document.getElementById('btn-slot-launch-tool');
    if (btnLaunch) {
      btnLaunch.addEventListener('click', () => {
        closeModal(true);
        openPowerDetailModal(ruleKey);
      });
    }
    document.getElementById('btn-slot-rule-close').addEventListener('click', () => closeModal(true));
  }

  function getFascistSlotMeta(powerKey, slotNum) {
    if (slotNum === 6) {
      return { icon: FASCIST_VICTORY_SNAKE_SKULL_SVG, label: 'Victoria', veto: false, ruleKey: 'victory', isVictory: true };
    }
    if (powerKey === 'investigate') {
      return { icon: POWER_ICONS.investigate, label: 'Investigar', veto: false, ruleKey: 'investigate' };
    }
    if (powerKey === 'special') {
      return { icon: POWER_ICONS.special, label: 'Elec. Esp.', veto: false, ruleKey: 'special' };
    }
    if (powerKey === 'peek') {
      return { icon: POWER_ICONS.peek, label: 'Ver 3', veto: false, ruleKey: 'peek' };
    }
    if (powerKey === 'execute') {
      return {
        icon: POWER_ICONS.execute,
        label: 'Ejecutar',
        veto: slotNum === 5,
        ruleKey: 'execute'
      };
    }
    return { icon: '', label: '—', veto: false, ruleKey: null };
  }

  function renderMessyDiscardStack(discLen) {
    if (!els.messyDiscardStack) return;
    if (discLen <= 0) {
      els.messyDiscardStack.innerHTML = `<div class="messy-empty-outline">0</div>`;
      return;
    }
    // Crooked messy stack transforms (up to 5 visible tossed gray cards!)
    const poses = [
      { rot: -10, tx: -5, ty: 3 },
      { rot: 8,   tx: 4,  ty: -2 },
      { rot: -4,  tx: -2, ty: -4 },
      { rot: 12,  tx: 5,  ty: 2 },
      { rot: -2,  tx: 0,  ty: 0 }
    ];
    const count = Math.min(5, discLen);
    const backSvg = buildPolicyArticleSvg('back');
    let html = '';
    for (let i = 0; i < count; i++) {
      const p = poses[i];
      html += `<div class="messy-card-item" style="transform:translate3d(${p.tx}px,${p.ty}px,0) rotate(${p.rot}deg);z-index:${i + 1}">${backSvg}</div>`;
    }
    els.messyDiscardStack.innerHTML = html;
  }

  function renderVerticalBoard() {
    if (!state.game) return;
    const {
      players, liberalEnacted, fascistEnacted, electionTracker,
      drawPile, discardPile, lastEnactedInfo, gameOver
    } = state.game;
    const count = players.length;

    els.liberalTrackCount.textContent = `${liberalEnacted}/5`;
    els.fascistTrackCount.textContent = `${fascistEnacted}/6`;

    // Mount Neutral Gray Article Card Back onto the ROBAR deck once
    if (els.grayDeckSvg && !els.grayDeckSvg.dataset.mounted) {
      els.grayDeckSvg.innerHTML = buildPolicyArticleSvg('back');
      els.grayDeckSvg.dataset.mounted = '1';
    }

    // 1. LIBERAL 5-CARD POLICY BOARD (ALWAYS 5 Card Slots on Phone, Tablet & Desktop! Slot 5 = Official Laurel-Wreathed Dove!)
    let libHtml = '';
    for (let slot = 1; slot <= 5; slot++) {
      const filled = slot <= liberalEnacted;
      const isFinal = slot === 5;
      const mpBlue = isFinal && liberalEnacted === 4;
      const isJust = lastEnactedInfo && lastEnactedInfo.party === 'liberal' && lastEnactedInfo.slotNum === slot;

      if (filled) {
        libHtml += `
          <div class="lib-card-slot filled ${isJust ? 'just-enacted' : ''}" data-slot-id="liberal-${slot}">
            ${buildPolicyArticleSvg('liberal')}
          </div>
        `;
      } else if (isFinal) {
        libHtml += `
          <div class="lib-card-slot is-final ${mpBlue ? 'match-point-blue' : ''}" data-slot-id="liberal-${slot}">
            <span class="fas-slot-num">${slot}</span>
            <span class="lib-victory-wreath-ico">${LIBERAL_VICTORY_WREATH_SVG}</span>
            <span class="lib-card-slot-lbl">VICTORIA</span>
          </div>
        `;
      } else {
        libHtml += `
          <div class="lib-card-slot" data-slot-id="liberal-${slot}">
            <span class="fas-slot-num">${slot}</span>
            <span class="lib-card-slot-ico">
              <svg viewBox="0 0 64 64" fill="currentColor" opacity="0.45"><path d="${DOVE_PATH}"/></svg>
            </span>
            <span class="lib-card-slot-lbl">LIBERAL</span>
          </div>
        `;
      }
    }
    els.liberalSlots.innerHTML = libHtml;

    // 2. PROPORTIONAL FASCIST BOARD (6 Card Slots + Official Coiled Snake & Eyepatch Skull Victory on Slot 6!)
    const isCritical = fascistEnacted >= 3;
    if (els.fascistStarPanel) {
      els.fascistStarPanel.classList.toggle('is-critical', isCritical);
    }

    let fasHtml = '';
    for (let slot = 1; slot <= 6; slot++) {
      const filled = slot <= fascistEnacted;
      const zoneCls = slot <= 3 ? 'early' : 'danger';
      const mpRed = slot === 6 && fascistEnacted === 5;
      const isJust = lastEnactedInfo && lastEnactedInfo.party === 'fascist' && lastEnactedInfo.slotNum === slot;
      const powerKey = getFascistPowerForSlot(count, slot);
      const meta = getFascistSlotMeta(powerKey, slot);

      if (filled) {
        fasHtml += `
          <div class="fas-card-slot filled ${isJust ? 'just-enacted' : ''}" data-slot-id="fascist-${slot}">
            ${buildPolicyArticleSvg('fascist')}
          </div>
        `;
      } else if (meta.ruleKey) {
        const vicCls = meta.isVictory ? 'is-victory-slot' : '';
        fasHtml += `
          <div class="fas-card-slot ${zoneCls} ${vicCls} is-rule-btn ${mpRed ? 'match-point-red' : ''}" role="button" tabindex="0" data-slot-id="fascist-${slot}" data-slot-rule="${meta.ruleKey}" title="Ver regla de ${escapeHtml(meta.label)}">
            <span class="fas-slot-num">${slot}</span>
            ${meta.icon ? `<span class="fas-slot-ico ${meta.isVictory ? 'fas-victory-ico' : ''}">${meta.icon}</span>` : ''}
            <span class="fas-slot-lbl">${escapeHtml(meta.label)}</span>
            ${meta.veto ? '<button class="fas-slot-veto" type="button" data-slot-rule="veto" title="Ver regla del Poder de Veto">+ VETO</button>' : ''}
          </div>
        `;
      } else {
        fasHtml += `
          <div class="fas-card-slot ${zoneCls}" data-slot-id="fascist-${slot}">
            <span class="fas-slot-num">${slot}</span>
            <span class="fas-slot-lbl">${escapeHtml(meta.label)}</span>
          </div>
        `;
      }
    }
    els.fascistSlots.innerHTML = fasHtml;

    if (lastEnactedInfo) {
      state.game.lastEnactedInfo = null;
    }

    // 3. Borderless Vertical Rising Chaos Bar (Whole Bar Glows at 2/3!)
    const pct = Math.min(100, Math.round((electionTracker / 3) * 100));
    const isWarn = electionTracker === 2;
    const isMax = electionTracker >= 3;
    if (els.chaosTopSeal) {
      els.chaosTopSeal.innerHTML = CHAOS_SEAL_SVG;
      els.chaosTopSeal.classList.toggle('chaos-full', isMax);
    }
    if (els.chaosGaugeTrack) {
      els.chaosGaugeTrack.classList.toggle('is-warn', isWarn);
      els.chaosGaugeTrack.classList.toggle('is-full', isMax);
    }
    if (els.chaosGaugeFill) {
      els.chaosGaugeFill.style.height = `${pct}%`;
      els.chaosGaugeFill.className = `chaos-gauge-fill lvl-${electionTracker}`;
    }
    if (els.etDots) {
      const steps = [3, 2, 1, 0].map((step) => {
        const isCurrent = step === electionTracker;
        const isReached = step <= electionTracker && step > 0;
        const lbl = step === 3 ? '?' : String(step);
        return `<span class="cg-step ${isCurrent ? 'is-current' : ''} ${isReached ? 'is-reached' : ''} ${step === 3 ? 'is-seal-step' : ''}">${lbl}</span>`;
      });
      els.etDots.innerHTML = steps.join('');
    }
    els.btnEtUndo.disabled = gameOver || electionTracker <= 0;
    els.btnEtAdd.disabled = gameOver;

    // 4. Neutral Gray ROBAR Deck & Messy Dimmed-Gray DESCARTES Stack (non-interactive!)
    const drawLen = drawPile.length;
    const discLen = discardPile.length;
    const lowDeck = drawLen < 3;
    els.drawPileCount.textContent = lowDeck ? `ROBAR • ${drawLen} • Barajará` : `ROBAR • ${drawLen}`;
    els.drawPileCount.classList.toggle('deck-low-warn', lowDeck);
    els.discardPileCount.textContent = String(discLen);
    renderMessyDiscardStack(discLen);
    els.btnDrawDeck.disabled = Boolean(gameOver);
  }

  function closeLegOverlay() {
    clearLegTimers();
    state.legCancelFn = null;
    els.legOverlay.classList.add('hidden');
    els.legOverlay.classList.remove('is-enact-mode', 'is-dark-focus', 'is-lifting');
    els.legFxFlash.className = 'leg-fx-flash';
    els.legBody.innerHTML = '';
    els.btnLegClose.classList.add('hidden');
  }

  function openLegStage(title, bodyHtml, { canCancel = false, onCancel = null, hideHeader = false } = {}) {
    state.legCancelFn = canCancel ? (onCancel || closeLegOverlay) : null;
    els.legHeader.classList.toggle('hidden', Boolean(hideHeader));
    els.legTitle.textContent = title;
    els.btnLegClose.classList.toggle('hidden', !canCancel);
    els.legBody.innerHTML = bodyHtml;
    els.legOverlay.classList.remove('hidden');
  }

  function pulseDrawPileReceiving() {
    if (!els.btnDrawDeck) return;
    els.btnDrawDeck.classList.remove('deck-receiving');
    void els.btnDrawDeck.offsetWidth;
    els.btnDrawDeck.classList.add('deck-receiving');
  }

  // 3.6-Second Realistic Multi-Pass Riffle Shuffle Animation Using Neutral Gray Article Card Back!
  function runDeckShuffleAnimation({ reason = 'start', count = 17, onDone = null } = {}) {
    clearLegTimers();
    const isStart = reason === 'start';
    const eyebrow = isStart ? 'PREPARANDO MAZO DE POLÍTICAS' : 'QUEDAN MENOS DE 3 CARTAS';
    const headline = isStart ? 'MEZCLANDO CARTAS...' : 'BARAJANDO MAZO COMPLETO...';
    const backSvg = buildPolicyArticleSvg('back');

    const cardCount = 10;
    const cardsHtml = Array.from({ length: cardCount }, (_, i) => {
      const sideCls = i % 2 === 0 ? 'left' : 'right';
      const sy = ((i - cardCount / 2) * 1.4).toFixed(1);
      return `<div class="v34-shuf-card ${sideCls}" style="--sy:${sy}px;z-index:${i + 1}">${backSvg}</div>`;
    }).join('');

    openLegStage(isStart ? 'Mazo de Políticas' : 'Barajando Mazo', `
      <div class="shuffle-stage">
        <span class="shuffle-eyebrow">${escapeHtml(eyebrow)}</span>
        <h2 class="shuffle-headline">${escapeHtml(headline)}</h2>
        <div id="shuffle-arena" class="shuffle-deck-arena v34-shuffle-arena">${cardsHtml}</div>
        <p id="shuffle-sub" class="shuffle-sub">Cortando el mazo de ${count} cartas...</p>
      </div>
    `, { canCancel: false, hideHeader: true });

    const arena = document.getElementById('shuffle-arena');
    const sub = document.getElementById('shuffle-sub');
    AudioEngine.playCardShuffle();
    triggerHaptic([14, 40, 14]);

    state.legTimers.push(setTimeout(() => {
      if (arena) arena.className = 'shuffle-deck-arena v34-shuffle-arena p-cut';
    }, 120));

    state.legTimers.push(setTimeout(() => {
      if (arena) arena.className = 'shuffle-deck-arena v34-shuffle-arena p-riffle';
      if (sub) sub.textContent = 'Mezclando cartas (1/3)...';
    }, 620));

    state.legTimers.push(setTimeout(() => {
      if (arena) arena.className = 'shuffle-deck-arena v34-shuffle-arena p-bridge';
    }, 1050));

    state.legTimers.push(setTimeout(() => {
      if (arena) arena.className = 'shuffle-deck-arena v34-shuffle-arena p-cut2';
      if (sub) sub.textContent = 'Mezclando cartas (2/3)...';
    }, 1480));

    state.legTimers.push(setTimeout(() => {
      if (arena) arena.className = 'shuffle-deck-arena v34-shuffle-arena p-riffle';
    }, 1920));

    state.legTimers.push(setTimeout(() => {
      if (arena) arena.className = 'shuffle-deck-arena v34-shuffle-arena p-cut';
      if (sub) sub.textContent = 'Mezclando cartas (3/3)...';
    }, 2320));

    state.legTimers.push(setTimeout(() => {
      if (arena) arena.className = 'shuffle-deck-arena v34-shuffle-arena p-square';
      if (sub) sub.textContent = 'Acomodando pila de robo...';
    }, 2760));

    state.legTimers.push(setTimeout(() => {
      if (arena) arena.className = 'shuffle-deck-arena v34-shuffle-arena p-fly-right';
    }, 3160));

    state.legTimers.push(setTimeout(() => {
      if (onDone) {
        onDone();
      } else {
        closeLegOverlay();
        renderVerticalBoard();
        pulseDrawPileReceiving();
      }
    }, 3680));
  }

  // Strictly reshuffles ONLY when drawing and fewer than minCards (3) remain!
  function ensureDeckBeforeDraw(minCards, onReady) {
    if (!state.game) return;
    if (state.game.drawPile.length >= minCards) {
      onReady();
      return;
    }
    const combined = shuffleArray([...state.game.drawPile, ...state.game.discardPile]);
    state.game.drawPile = combined;
    state.game.discardPile = [];
    renderVerticalBoard();
    runDeckShuffleAnimation({
      reason: 'reshuffle',
      count: combined.length,
      onDone: () => {
        renderVerticalBoard();
        onReady();
      }
    });
  }

  function renderPolicyCardHtml(party, { idx = 0, readOnly = false, topTag = '' } = {}) {
    const isLib = party === 'liberal';
    const cls = isLib ? 'card-p-liberal' : 'card-p-fascist';
    const tagAttr = readOnly ? '' : `data-card-idx="${idx}"`;
    const tagHtml = topTag ? `<span class="peek-order-pill">${escapeHtml(topTag)}</span>` : '';

    return `
      <button class="leg-policy-card ${cls} ${readOnly ? 'is-readonly' : ''}" type="button" ${tagAttr} ${readOnly ? 'tabindex="-1"' : ''}>
        ${tagHtml}
        ${buildPolicyArticleSvg(party)}
      </button>
    `;
  }

  function makeLegSliderMarkup(labelText) {
    return `
      <div class="slider-wrapper">
        <div class="slide-track leg-slider" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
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

  // Full Legislative Session Flow: President (3 -> discard 1) -> Chancellor (2 -> discard 1) -> Enactment!
  function openLegislativeSession() {
    if (!state.game || state.game.gameOver) return;

    ensureDeckBeforeDraw(3, () => {
      showPresidentSlideStage();
    });
  }

  function buildHandoffVisualHtml(cardCount, stepLabel) {
    const miniCard = buildPolicyArticleSvg('back');
    const fanCards = Array.from({ length: cardCount }, (_, i) => (
      `<span class="hf-mini-card c-${cardCount}-${i}">${miniCard}</span>`
    )).join('');

    return `
      <div class="hf-visual-flow" aria-hidden="true">
        <div class="hf-card-fan count-${cardCount}">${fanCards}</div>
        <span class="hf-flow-arrow">→</span>
        <div class="hf-trash-pill">
          ${TRASH_ICON_SVG}
          <span>−1</span>
        </div>
        <span class="hf-flow-arrow">→</span>
        <div class="hf-pass-pill">${escapeHtml(stepLabel)}</div>
      </div>
    `;
  }

  function showPresidentSlideStage() {
    openLegStage('Sesión Legislativa', `
      <div class="leg-handoff-stage">
        <button id="btn-leg-float-close" class="leg-float-close" type="button" aria-label="Cancelar">✕</button>
        <div class="leg-sealed-box">
          <div class="leg-sealed-visual">
            ${buildHandoffVisualHtml(3, '2 AL CANCILLER')}
          </div>
          <div class="leg-sealed-copy">
            <span class="leg-role-badge">SOLO PRESIDENTE</span>
            <h2 class="leg-sealed-title">ROBAR 3 CARTAS</h2>
            <p class="leg-sealed-sub">Descarta 1 en secreto y pasa las otras 2 al Canciller.</p>
          </div>
        </div>
        <div class="leg-bottom-actions">
          ${makeLegSliderMarkup('DESLIZA PARA VER 3 CARTAS')}
        </div>
      </div>
    `, { canCancel: true, onCancel: closeLegOverlay, hideHeader: true });

    const floatClose = document.getElementById('btn-leg-float-close');
    if (floatClose) floatClose.addEventListener('click', closeLegOverlay);

    const sliderEl = els.legBody.querySelector('.leg-slider');
    createSliderController(
      sliderEl,
      () => {
        AudioEngine.playRevealCommitSound(false);
        const drawn3 = state.game.drawPile.splice(0, 3);
        renderVerticalBoard();
        showPresidentDiscardStage(drawn3);
      },
      (p, snap) => {
        if (snap) AudioEngine.stopSlideCharge();
        else AudioEngine.updateSlideCharge(p);
      },
      () => AudioEngine.stopSlideCharge()
    );
  }

  function animateSequentialPolicyDeal(gridEl, onDone = null) {
    if (!gridEl) {
      if (onDone) onDone();
      return;
    }
    const cards = Array.from(gridEl.querySelectorAll('.leg-policy-card'));
    cards.forEach((c) => {
      c.classList.add('deal-hidden');
      c.classList.remove('deal-revealed');
    });
    cards.forEach((c, idx) => {
      const id = setTimeout(() => {
        c.classList.remove('deal-hidden');
        c.classList.add('deal-revealed');
        AudioEngine.playCardDealFlip(idx);
        triggerHaptic(8);
        if (idx === cards.length - 1 && onDone) onDone();
      }, 140 + idx * 300);
      state.legTimers.push(id);
    });
  }

  function showPresidentDiscardStage(hand3) {
    let discardIdx = -1;
    let dealDone = false;

    openLegStage('Turno del Presidente', `
      <div class="leg-pick-stage">
        <div class="leg-pick-header">
          <h2 class="leg-pick-prompt">ELIGE 1 CARTA PARA DESCARTAR</h2>
          <p class="leg-pick-sub">Las otras 2 pasarán en secreto al Canciller.</p>
        </div>
        <div id="leg-hand-grid" class="leg-hand-grid count-3">
          ${hand3.map((party, idx) => renderPolicyCardHtml(party, { idx })).join('')}
        </div>
        <div class="leg-bottom-actions">
          <div class="slider-wrapper">
            <div id="pres-confirm-slider" class="slide-track leg-slider leg-confirm-slider is-disabled" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-disabled="true" tabindex="0">
              <div class="slide-fill"></div>
              <span class="slide-label">ELIGE 1 CARTA PARA DESCARTAR</span>
              <div class="slide-chevrons" aria-hidden="true">››</div>
              <div class="slide-thumb">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square">
                  <path d="M9 6l6 6-6 6"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    `, { canCancel: false, hideHeader: true });

    const grid = document.getElementById('leg-hand-grid');
    const sliderEl = document.getElementById('pres-confirm-slider');
    const sliderLabel = sliderEl.querySelector('.slide-label');

    animateSequentialPolicyDeal(grid, () => { dealDone = true; });

    const confirmSlider = createSliderController(
      sliderEl,
      () => {
        if (discardIdx === -1) return;
        AudioEngine.playRevealCommitSound(false);
        const discardedCard = hand3[discardIdx];
        const passed2 = hand3.filter((_, i) => i !== discardIdx);
        showChancellorHandoffStage(passed2, [discardedCard], false);
      },
      (p, snap) => {
        if (snap) AudioEngine.stopSlideCharge();
        else AudioEngine.updateSlideCharge(p);
      },
      () => AudioEngine.stopSlideCharge()
    );
    confirmSlider.setDisabled(true);

    function syncSelection() {
      grid.querySelectorAll('.leg-policy-card').forEach((cardEl) => {
        const idx = Number(cardEl.getAttribute('data-card-idx'));
        const isDisc = idx === discardIdx;
        const isKept = discardIdx !== -1 && !isDisc;
        cardEl.classList.toggle('is-discarded', isDisc);
        cardEl.classList.toggle('is-kept', isKept);

        const existingStamp = cardEl.querySelector('.leg-card-stamp');
        if (existingStamp) existingStamp.remove();
        if (isDisc) {
          cardEl.insertAdjacentHTML('beforeend', `<span class="leg-card-stamp stamp-discard">${TRASH_ICON_SVG}<span>DESCARTAR</span></span>`);
        }
      });
      const ready = discardIdx !== -1;
      confirmSlider.setDisabled(!ready);
      sliderLabel.textContent = ready ? 'DESLIZA PARA PASAR 2' : 'ELIGE 1 CARTA PARA DESCARTAR';
    }

    grid.addEventListener('click', (e) => {
      if (!dealDone) return;
      const cardEl = e.target.closest('[data-card-idx]');
      if (!cardEl) return;
      discardIdx = Number(cardEl.getAttribute('data-card-idx'));
      triggerHaptic(10);
      syncSelection();
    });
  }

  function showChancellorHandoffStage(hand2, sessionDiscards, vetoRejected = false) {
    const subText = vetoRejected
      ? 'El Presidente rechazó el Veto. Descarta 1 carta y aprueba la otra.'
      : 'Recibes 2 cartas en secreto. Descarta 1 y aprueba la otra.';

    openLegStage('Pasar al Canciller', `
      <div class="leg-handoff-stage">
        <div class="leg-sealed-box">
          <div class="leg-sealed-visual">
            ${buildHandoffVisualHtml(2, '1 AL TABLERO')}
          </div>
          <div class="leg-sealed-copy">
            <span class="leg-role-badge">SOLO CANCILLER</span>
            <h2 class="leg-sealed-title">PÁSALO AL CANCILLER</h2>
            <p class="leg-sealed-sub">${escapeHtml(subText)}</p>
          </div>
        </div>
        <div class="leg-bottom-actions">
          ${makeLegSliderMarkup('DESLIZA PARA VER 2 CARTAS')}
        </div>
      </div>
    `, { canCancel: false, hideHeader: true });

    const sliderEl = els.legBody.querySelector('.leg-slider');
    createSliderController(
      sliderEl,
      () => {
        AudioEngine.playRevealCommitSound(false);
        showChancellorDiscardStage(hand2, sessionDiscards, vetoRejected);
      },
      (p, snap) => {
        if (snap) AudioEngine.stopSlideCharge();
        else AudioEngine.updateSlideCharge(p);
      },
      () => AudioEngine.stopSlideCharge()
    );
  }

  function showChancellorDiscardStage(hand2, sessionDiscards, vetoRejected = false) {
    let discardIdx = -1;
    let dealDone = false;
    const canProposeVeto = state.game && state.game.fascistEnacted >= 5 && !vetoRejected;

    openLegStage('Turno del Canciller', `
      <div class="leg-pick-stage">
        <div class="leg-pick-header">
          <h2 class="leg-pick-prompt">DESCARTA 1 CARTA</h2>
          <p class="leg-pick-sub">La carta restante se aprobará en el tablero.</p>
        </div>
        <div id="leg-hand-grid" class="leg-hand-grid count-2">
          ${hand2.map((party, idx) => renderPolicyCardHtml(party, { idx })).join('')}
        </div>
        <div class="leg-bottom-actions">
          <div class="slider-wrapper">
            <div id="chan-confirm-slider" class="slide-track leg-slider leg-confirm-slider is-disabled" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-disabled="true" tabindex="0">
              <div class="slide-fill"></div>
              <span class="slide-label">ELIGE 1 CARTA PARA DESCARTAR</span>
              <div class="slide-chevrons" aria-hidden="true">››</div>
              <div class="slide-thumb">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square">
                  <path d="M9 6l6 6-6 6"/>
                </svg>
              </div>
            </div>
          </div>
          ${canProposeVeto ? '<button id="btn-propose-veto" class="btn btn-secondary" type="button">Proponer Veto al Presidente</button>' : ''}
        </div>
      </div>
    `, { canCancel: false, hideHeader: true });

    const grid = document.getElementById('leg-hand-grid');
    const sliderEl = document.getElementById('chan-confirm-slider');
    const sliderLabel = sliderEl.querySelector('.slide-label');
    const btnVeto = document.getElementById('btn-propose-veto');

    animateSequentialPolicyDeal(grid, () => { dealDone = true; });

    const confirmSlider = createSliderController(
      sliderEl,
      () => {
        if (discardIdx === -1) return;
        AudioEngine.playRevealCommitSound(false);
        const discardedCard = hand2[discardIdx];
        const enactedCard = hand2[1 - discardIdx];
        enactPolicySequence(enactedCard, {
          sessionDiscards: [...sessionDiscards, discardedCard],
          isChaos: false
        });
      },
      (p, snap) => {
        if (snap) AudioEngine.stopSlideCharge();
        else AudioEngine.updateSlideCharge(p);
      },
      () => AudioEngine.stopSlideCharge()
    );
    confirmSlider.setDisabled(true);

    function syncSelection() {
      grid.querySelectorAll('.leg-policy-card').forEach((cardEl) => {
        const idx = Number(cardEl.getAttribute('data-card-idx'));
        const isDisc = idx === discardIdx;
        const isKept = discardIdx !== -1 && !isDisc;
        cardEl.classList.toggle('is-discarded', isDisc);
        cardEl.classList.toggle('is-kept', isKept);

        const existingStamp = cardEl.querySelector('.leg-card-stamp');
        if (existingStamp) existingStamp.remove();
        if (isDisc) {
          cardEl.insertAdjacentHTML('beforeend', `<span class="leg-card-stamp stamp-discard">${TRASH_ICON_SVG}<span>DESCARTAR</span></span>`);
        } else if (isKept) {
          cardEl.insertAdjacentHTML('beforeend', '<span class="leg-card-stamp stamp-enact">SE APRUEBA</span>');
        }
      });
      const ready = discardIdx !== -1;
      confirmSlider.setDisabled(!ready);
      sliderLabel.textContent = ready ? 'DESLIZA PARA APROBAR POLÍTICA' : 'ELIGE 1 CARTA PARA DESCARTAR';
    }

    grid.addEventListener('click', (e) => {
      if (!dealDone) return;
      const cardEl = e.target.closest('[data-card-idx]');
      if (!cardEl) return;
      discardIdx = Number(cardEl.getAttribute('data-card-idx'));
      triggerHaptic(10);
      syncSelection();
    });

    if (btnVeto) {
      btnVeto.addEventListener('click', () => {
        showPresidentVetoStage(hand2, sessionDiscards);
      });
    }
  }

  function showPresidentVetoStage(hand2, sessionDiscards) {
    openLegStage('Poder de Veto', `
      <div class="leg-handoff-stage">
        <div class="leg-sealed-box">
          <span class="leg-role-badge">DECISIÓN DEL PRESIDENTE</span>
          <h2 class="leg-sealed-title">¿ACEPTAS EL VETO?</h2>
          <p class="leg-sealed-sub">El Canciller propone descartar ambas políticas sin aprobar ninguna. Si aceptas, el medidor de Caos avanza 1.</p>
        </div>
        <div class="leg-bottom-actions">
          <button id="btn-veto-accept" class="btn btn-primary btn-lg" type="button">Sí, aceptar Veto</button>
          <button id="btn-veto-reject" class="btn btn-secondary" type="button">No, rechazar Veto</button>
        </div>
      </div>
    `, { canCancel: false });

    document.getElementById('btn-veto-accept').addEventListener('click', () => {
      state.game.discardPile.push(...sessionDiscards, ...hand2);
      closeLegOverlay();
      advanceElectionTracker();
    });

    document.getElementById('btn-veto-reject').addEventListener('click', () => {
      showChancellorHandoffStage(hand2, sessionDiscards, true);
    });
  }

  // Cinematic Policy Card Flight onto the Exact Card Slot (Both Liberal & Fascist!)
  function runCardToStarMorphFlight(party, targetSlotNum, startCenter, onLand) {
    const isLib = party === 'liberal';
    const targetEl = document.querySelector(`[data-slot-id="${party}-${targetSlotNum}"]`);
    const targetRect = targetEl ? targetEl.getBoundingClientRect() : null;

    const endX = targetRect ? (targetRect.left + targetRect.width / 2) : (window.innerWidth / 2);
    const endY = targetRect ? (targetRect.top + targetRect.height / 2) : (window.innerHeight * 0.3);
    const startX = startCenter ? startCenter.x : (window.innerWidth / 2);
    const startY = startCenter ? startCenter.y : (window.innerHeight / 2);

    if (!els.morphLayer) {
      if (onLand) onLand();
      return;
    }

    els.morphLayer.innerHTML = `
      <div id="morph-actor" class="morph-actor">
        <div class="morph-card-face">${buildPolicyArticleSvg(party)}</div>
      </div>
    `;
    els.morphLayer.classList.remove('hidden');

    const actor = document.getElementById('morph-actor');
    const isRotated = document.body.classList.contains('table-landscape-forced');
    const baseRot = isRotated ? 90 : 0;
    const slotDim = isRotated ? (targetRect ? targetRect.height : 90) : (targetRect ? targetRect.width : 90);
    const targetScale = Math.max(0.28, Math.min(0.88, slotDim / 176));

    actor.style.transform = `translate3d(${startX.toFixed(1)}px, ${startY.toFixed(1)}px, 0) rotate(${baseRot}deg) scale(1)`;

    const durationMs = 1400;
    const t0 = performance.now();

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function tick(now) {
      const t = Math.min(1, (now - t0) / durationMs);
      const e = easeInOutCubic(t);

      const arcOffset = Math.sin(t * Math.PI) * -42;
      const curX = startX + (endX - startX) * e + (isRotated ? -arcOffset : 0);
      const curY = startY + (endY - startY) * e + (isRotated ? 0 : arcOffset);
      const curScale = 1 + (targetScale - 1) * e + Math.sin(t * Math.PI) * 0.08;
      const spin = baseRot + Math.sin(t * Math.PI) * -8;

      actor.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${spin.toFixed(1)}deg) scale(${curScale.toFixed(3)})`;

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        els.morphLayer.innerHTML = `
          <div class="morph-impact-ring ${isLib ? 'ring-liberal' : 'ring-fascist'}" style="left:${endX.toFixed(1)}px;top:${endY.toFixed(1)}px;"></div>
        `;
        AudioEngine.playStarLockSound(party);
        triggerHaptic(24);
        if (onLand) onLand();

        state.legTimers.push(setTimeout(() => {
          els.morphLayer.classList.add('hidden');
          els.morphLayer.innerHTML = '';
        }, 620));
      }
    }

    requestAnimationFrame(tick);
  }

  function enactPolicySequence(enactedParty, { sessionDiscards = [], isChaos = false } = {}) {
    if (!state.game) return;
    clearLegTimers();

    if (sessionDiscards.length > 0) {
      state.game.discardPile.push(...sessionDiscards);
    }
    state.game.electionTracker = 0;

    const isLib = enactedParty === 'liberal';
    const nextSlotNum = isLib ? (state.game.liberalEnacted + 1) : (state.game.fascistEnacted + 1);
    const headline = isChaos ? '¡CAOS EN EL PAÍS!' : 'UNA POLÍTICA HA SIDO ELEGIDA';
    const startSub = isChaos ? 'Se revela la carta superior del mazo...' : 'Bajando al centro de la mesa...';

    // 5-Second Dramatic Enactment Choreography over Live Board:
    // 0.00s -> 1.15s: "?" card descends onto the live board (translucent dim backdrop)
    // 1.15s -> 1.80s: Background deepens darker for tense focus
    // 1.80s -> 2.65s: 3D Flip reveals Blue LIBERAL / Red FASCISTA Article card + pulse + SFX
    // 2.65s -> 3.95s: Hold clearly so everyone sees the card; backdrop begins lifting at 3.55s
    // 3.95s -> 5.00s: Card morphs into a glowing Star while flying straight to its exact target slot!
    openLegStage('Política Elegida', `
      <div class="enact-stage">
        <h2 class="enact-headline">${escapeHtml(headline)}</h2>
        <div id="enact-card-drop" class="enact-card-drop">
          <div class="enact-card-perspective">
            <div id="enact-flip-card" class="flip-card face-back-active">
              <div class="flip-face flip-back enact-flip-back">
                ${buildMysteryPolicySvg()}
              </div>
              <div id="enact-flip-front" class="flip-face flip-front enact-flip-front"></div>
            </div>
          </div>
        </div>
        <p id="enact-sub" class="enact-sub">${escapeHtml(startSub)}</p>
      </div>
    `, { canCancel: false, hideHeader: true });

    // Ensure the live tabletop board is rendered right underneath the darkened overlay!
    state.game.tableTab = 'board';
    renderTableDashboard();
    els.legOverlay.classList.add('is-enact-mode');
    els.legOverlay.classList.remove('is-dark-focus', 'is-lifting');

    const dropEl = document.getElementById('enact-card-drop');
    const flipCard = document.getElementById('enact-flip-card');
    const flipFront = document.getElementById('enact-flip-front');
    const subEl = document.getElementById('enact-sub');

    // ~10-Second Dramatic Enactment Choreography over Live Board:
    // 0.08s -> 2.40s: Mystery gray "?" card descends slowly onto the live board + rising neutral tension audio
    // 2.40s -> 4.20s: Deepening dark-focus hover around the card
    // 4.20s -> 5.45s: Slow 1.25s 3D flip reveals Blue LIBERAL / Red FASCISTA Article card + intensified unique audio
    // 5.45s -> 8.20s: Dramatic revealed hold so the whole table sees and reacts
    // 8.20s -> 8.60s: Backdrop gently lifts back up
    // 8.60s -> 10.0s: Graceful 1.4s flight onto the exact target Blue Dove / Liberal Card / Fascist Card slot!
    state.legTimers.push(setTimeout(() => {
      if (dropEl) dropEl.classList.add('at-center');
      AudioEngine.playPolicyDescentTension();
    }, 80));

    state.legTimers.push(setTimeout(() => {
      els.legOverlay.classList.add('is-dark-focus');
      if (subEl) subEl.textContent = 'Revelando política...';
    }, 2400));

    state.legTimers.push(setTimeout(() => {
      AudioEngine.playRevealCommitSound(false);
      animateFlipCard(flipCard, {
        fromDeg: 0,
        toDeg: 180,
        durationMs: 1250,
        mountAtDeg: 90,
        onMountFront: () => {
          flipFront.className = `flip-face flip-front enact-flip-front ${isLib ? 'enact-front-liberal' : 'enact-front-fascist'}`;
          flipFront.innerHTML = buildPolicyArticleSvg(enactedParty);
        },
        onDone: () => {
          els.legFxFlash.className = 'leg-fx-flash';
          void els.legFxFlash.offsetWidth;
          els.legFxFlash.classList.add(isLib ? 'fx-liberal' : 'fx-fascist');
          AudioEngine.playPolicyFlipSound(enactedParty);
          triggerHaptic(isLib ? [20, 40, 20] : [55, 35, 55]);
          if (subEl) {
            subEl.textContent = isLib ? '¡POLÍTICA LIBERAL!' : '¡POLÍTICA FASCISTA!';
            subEl.classList.add(isLib ? 'sub-liberal' : 'sub-fascist');
          }
        }
      });
    }, 4200));

    state.legTimers.push(setTimeout(() => {
      els.legOverlay.classList.remove('is-dark-focus');
      els.legOverlay.classList.add('is-lifting');
    }, 8200));

    state.legTimers.push(setTimeout(() => {
      const cardRect = dropEl ? dropEl.getBoundingClientRect() : null;
      const startCenter = cardRect
        ? { x: cardRect.left + cardRect.width / 2, y: cardRect.top + cardRect.height / 2 }
        : { x: window.innerWidth / 2, y: window.innerHeight / 2 };

      closeLegOverlay();

      runCardToStarMorphFlight(enactedParty, nextSlotNum, startCenter, () => {
        if (!state.game) return;
        if (isLib) {
          state.game.liberalEnacted += 1;
          state.game.lastEnactedInfo = { party: 'liberal', slotNum: state.game.liberalEnacted };
        } else {
          state.game.fascistEnacted += 1;
          state.game.lastEnactedInfo = { party: 'fascist', slotNum: state.game.fascistEnacted };
        }
        renderTableDashboard();

        if (state.game.liberalEnacted >= 5) {
          state.legTimers.push(setTimeout(() => triggerPolicyVictory('liberal'), 720));
          return;
        }
        if (state.game.fascistEnacted >= 6) {
          state.legTimers.push(setTimeout(() => triggerPolicyVictory('fascist'), 720));
          return;
        }
        if (!isLib && !isChaos) {
          const powerKey = getFascistPowerForSlot(state.game.players.length, state.game.fascistEnacted);
          if (powerKey) {
            state.legTimers.push(setTimeout(() => autoTriggerPresidentialPower(powerKey), 760));
          }
        }
      });
    }, 8600));
  }

  function autoTriggerPresidentialPower(powerKey) {
    if (!state.game || state.game.gameOver) return;
    if (powerKey === 'peek') {
      openPolicyPeekModal();
    } else if (powerKey === 'investigate') {
      if (state.game.investigateUsed < state.game.investigateMax) {
        openInvestigateModal();
      }
    } else if (powerKey === 'execute') {
      if (state.game.executeUsed < state.game.executeMax) {
        openExecutePicker();
      }
    } else if (powerKey === 'special') {
      openPowerDetailModal('special');
    }
  }

  function triggerPolicyVictory(party) {
    if (!state.game) return;
    const isLib = party === 'liberal';
    state.game.gameOver = true;
    state.game.winner = party;
    state.game.winReason = isLib
      ? 'Se aprobaron 5 políticas liberales'
      : 'Se aprobaron 6 políticas fascistas';

    if (isLib) AudioEngine.playHitlerVictory();
    else AudioEngine.playFascistVictory();
    triggerHaptic([40, 40, 80]);

    els.legFxFlash.className = 'leg-fx-flash';
    void els.legFxFlash.offsetWidth;
    els.legFxFlash.classList.add(isLib ? 'fx-liberal' : 'fx-fascist');

    openLegStage('Fin de la Partida', `
      <div class="policy-victory-stage ${isLib ? 'win-liberal' : 'win-fascist'}">
        <div class="policy-victory-ico">${isLib ? ROLE_EMBLEMS.liberal : ROLE_EMBLEMS.fascist}</div>
        <span class="policy-victory-eyebrow">${isLib ? '5 POLÍTICAS LIBERALES' : '6 POLÍTICAS FASCISTAS'}</span>
        <h2 class="policy-victory-title">${isLib ? '¡GANAN LOS LIBERALES!' : '¡GANAN LOS FASCISTAS!'}</h2>
        <p class="policy-victory-sub">${escapeHtml(state.game.winReason)}.</p>
      </div>
      <div class="leg-bottom-actions">
        <button id="btn-policy-win-done" class="btn btn-primary btn-lg" type="button">Continuar</button>
      </div>
    `, { canCancel: false, hideHeader: true });

    document.getElementById('btn-policy-win-done').addEventListener('click', () => {
      closeLegOverlay();
      renderTableDashboard();
    });

    renderTableDashboard();
  }

  // Election / Chaos Tracker Controls (+1 No -> 3 triggers Chaos top-card flip ignoring powers!)
  function advanceElectionTracker() {
    if (!state.game || state.game.gameOver) return;
    state.game.electionTracker = Math.min(3, state.game.electionTracker + 1);
    renderVerticalBoard();
    triggerHaptic(14);

    if (state.game.electionTracker >= 3) {
      // Chaos! Flip top card of drawPile (only reshuffle if 0 cards remain) and enact ignoring powers!
      ensureDeckBeforeDraw(1, () => {
        const topCard = state.game.drawPile.shift();
        renderVerticalBoard();
        enactPolicySequence(topCard, { sessionDiscards: [], isChaos: true });
      });
    }
  }

  function undoElectionTracker() {
    if (!state.game || state.game.gameOver || state.game.electionTracker <= 0) return;
    state.game.electionTracker -= 1;
    renderVerticalBoard();
    triggerHaptic(8);
  }

  // Real Digital "Ver 3 Políticas" Tool (auto-reshuffles first ONLY if < 3 cards remain, peeks top 3 without changing order!)
  function openPolicyPeekModal() {
    if (!state.game || state.game.gameOver) return;

    ensureDeckBeforeDraw(3, () => {
      openLegStage('Ver 3 Políticas', `
        <div class="leg-handoff-stage">
          <button id="btn-leg-float-close" class="leg-float-close" type="button" aria-label="Cancelar">✕</button>
          <div class="leg-sealed-box">
            <div class="leg-sealed-visual">
              ${buildHandoffVisualHtml(3, 'SIN CAMBIAR ORDEN')}
            </div>
            <div class="leg-sealed-copy">
              <span class="leg-role-badge">SOLO PRESIDENTE • PODER</span>
              <h2 class="leg-sealed-title">VER 3 POLÍTICAS</h2>
              <p class="leg-sealed-sub">Mira las 3 cartas superiores del mazo en su orden exacto.</p>
            </div>
          </div>
          <div class="leg-bottom-actions">
            ${makeLegSliderMarkup('DESLIZA PARA VER LAS 3')}
          </div>
        </div>
      `, { canCancel: true, onCancel: closeLegOverlay, hideHeader: true });

      const floatClose = document.getElementById('btn-leg-float-close');
      if (floatClose) floatClose.addEventListener('click', closeLegOverlay);

      const sliderEl = els.legBody.querySelector('.leg-slider');
      createSliderController(
        sliderEl,
        () => {
          AudioEngine.playRevealCommitSound(true);
          const top3 = state.game.drawPile.slice(0, 3);
          const tags = ['1.ª (ARRIBA)', '2.ª', '3.ª'];

          openLegStage('Ver 3 Políticas', `
            <div class="leg-pick-stage">
              <div class="leg-pick-header">
                <h2 class="leg-pick-prompt">PRÓXIMAS 3 POLÍTICAS</h2>
                <p class="leg-pick-sub">Se devuelven arriba del mazo sin cambiar el orden.</p>
              </div>
              <div id="leg-peek-grid" class="leg-hand-grid count-3">
                ${top3.map((party, idx) => renderPolicyCardHtml(party, { idx, readOnly: true, topTag: tags[idx] })).join('')}
              </div>
              <div class="leg-bottom-actions">
                <button id="btn-peek-done" class="btn btn-dark btn-lg" type="button">Ocultar y devolver al mazo</button>
              </div>
            </div>
          `, { canCancel: false, hideHeader: true });

          animateSequentialPolicyDeal(document.getElementById('leg-peek-grid'));

          document.getElementById('btn-peek-done').addEventListener('click', () => {
            closeLegOverlay();
          });
        },
        (p, snap) => {
          if (snap) AudioEngine.stopSlideCharge();
          else AudioEngine.updateSlideCharge(p);
        },
        () => AudioEngine.stopSlideCharge()
      );
    });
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
      : `<div class="photo-pick-fallback"><span class="photo-pick-initial">${initial}</span></div>`;
    const badgeHtml = statusTag ? `<span class="photo-pick-status">${escapeHtml(statusTag)}</span>` : '';
    return `
      <button class="photo-pick-card" type="button" ${dataAttr}="${p.id}" ${disabled ? 'disabled' : ''}>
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

        const backAvatarHtml = renderAvatarHtml(target.name, target.photo, 'avatar-back-hero');

        openModal('Investigar jugador', `
          <div class="flip-scene inv-flip-scene">
            <div id="inv-flip-card" class="flip-card face-back-active">
              <div class="flip-face flip-back">
                <div class="card-back-inner">
                  <div class="back-turn-header">
                    <span class="back-turn-label">SOLO PRESIDENTE • INVESTIGANDO</span>
                    <h2 class="back-turn-name">${escapeHtml(target.name)}</h2>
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
                    <span class="inv-target-name">${escapeHtml(target.name)}</span>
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
            ${renderAvatarHtml(target.name, target.photo, 'avatar-xl')}
            ${DEAD_X_SVG}
          </div>
        </div>
      `;

      if (target.role === 'hitler') {
        state.game.gameOver = true;
        state.game.winner = 'liberal';
        state.game.winReason = `Hitler (${target.name}) fue eliminado`;
        state.game.eliminatedHitlerName = target.name;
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
          <img class="victory-hitler-bg" src="${ROLE_PORTRAITS.hitler}" alt="" aria-hidden="true" />
          <div class="victory-content">
            ${deadFaceHtml}
            <div class="reptile-badge-row">
              <span class="victory-eyebrow">★ ERA HITLER ★</span>
            </div>
            <h2 class="exec-dead-name exec-hitler-name">${escapeHtml(target.name)}</h2>
            <div class="victory-rule-line"></div>
            <h3>¡FELICIDADES,<br>EQUIPO LIBERAL!</h3>
          </div>
        `;
      } else {
        els.execOverlay.classList.remove('full-liberal-win');
        els.execResultCard.className = 'exec-result-card';
        els.execResultCard.innerHTML = `
          ${deadFaceHtml}
          <h2 class="exec-dead-name">${escapeHtml(target.name)}</h2>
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
  // Quick Board Menu Drawer (opened by floating ☰ button — clean game controls only!)
  function openBoardMenuModal() {
    if (!state.game) return;
    const { players, config } = state.game;
    const aliveCount = players.filter((p) => p.alive).length;

    openModal('Menú de Partida', `
      <div class="board-menu-meta">
        <span class="meta-chip">${aliveCount}/${players.length} vivos • ${config.liberals}L / ${config.fascists}F / 1H</span>
        <span class="meta-chip">Tablero ${config.track}j</span>
      </div>

      <div class="board-menu-list">
        <button class="btn btn-secondary" type="button" id="bm-home">Ir al inicio</button>
        <div class="board-menu-divider"></div>
        <button class="btn btn-secondary" type="button" id="bm-restart">Reiniciar (mismos jugadores)</button>
        <button class="btn btn-primary" type="button" id="bm-new">Nueva Partida (desde 0)</button>
      </div>
    `, { locked: false, fullscreen: false });

    document.getElementById('bm-home').addEventListener('click', () => {
      closeModal(true);
      showScreen('home');
    });
    document.getElementById('bm-restart').addEventListener('click', () => {
      closeModal(true);
      confirmSafeReset('restart');
    });
    document.getElementById('bm-new').addEventListener('click', () => {
      closeModal(true);
      confirmSafeReset('new');
    });
  }

  function openPowerDetailModal(powerKey) {
    if (powerKey === 'investigate') {
      openInvestigateModal();
      return;
    }
    if (powerKey === 'execute') {
      openExecutePicker();
      return;
    }
    if (powerKey === 'peek') {
      if (state.tableMode === 'board') {
        openPolicyPeekModal();
        return;
      }
      // In 'powers' (physical-board companion) mode, fall through to classic rules card!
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

      const modeOptions = [
        {
          id: 'board',
          title: 'Tablero completo',
          desc: 'Tablero digital, mazo de políticas y sesión legislativa en el teléfono'
        },
        {
          id: 'powers',
          title: 'Solo poderes (Compañero)',
          desc: 'Para jugar con tu tablero y cartas físicas en la mesa'
        }
      ];

      const modeListHtml = modeOptions.map((opt) => {
        const active = state.tableMode === opt.id;
        return `
          <button class="ambience-option ${active ? 'active' : ''}" type="button" data-table-mode="${opt.id}">
            <div>
              <strong>${opt.title}</strong>
              <small>${opt.desc}</small>
            </div>
            <span class="ambience-check">${active ? '✓' : ''}</span>
          </button>
        `;
      }).join('');

      const orientOptions = [
        {
          id: 'horizontal',
          title: 'Horizontal (por defecto)',
          desc: 'Tablero siempre en horizontal (gira 90° automáticamente en teléfono vertical)'
        },
        {
          id: 'vertical',
          title: 'Vertical',
          desc: 'Mantiene la orientación vertical al sostener el teléfono de pie'
        }
      ];

      const orientListHtml = orientOptions.map((opt) => {
        const active = state.boardOrientation === opt.id;
        return `
          <button class="ambience-option ${active ? 'active' : ''}" type="button" data-board-orient="${opt.id}">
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
          <h4 class="settings-block-title">Modo de partida</h4>
          <div class="ambience-list">${modeListHtml}</div>
        </div>

        <div class="settings-block ${state.tableMode === 'powers' ? 'hidden' : ''}">
          <h4 class="settings-block-title">Orientación del tablero</h4>
          <div class="ambience-list">${orientListHtml}</div>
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

      els.modalBody.querySelectorAll('[data-table-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.tableMode = btn.getAttribute('data-table-mode');
          applyUiTheme();
          savePrefs();
          if (state.game && state.screen === 'table') {
            renderTableDashboard();
          }
          renderAmbience();
        });
      });

      els.modalBody.querySelectorAll('[data-board-orient]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.boardOrientation = btn.getAttribute('data-board-orient');
          syncTableOrientation();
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

    // Preload crisp illustrated role portraits so roulette flashes at 60fps with zero flicker
    Object.values(ROLE_PORTRAITS).forEach((src) => {
      const im = new Image();
      im.src = src;
    });

    // Global first-gesture iOS Safari Web Audio unlock + firearm sample preload
    const unlockOnce = () => {
      AudioEngine.unlock();
      syncAmbienceForScreen();
    };
    document.addEventListener('pointerdown', unlockOnce, { once: true, passive: true });
    document.addEventListener('touchstart', unlockOnce, { once: true, passive: true });
    document.addEventListener('keydown', unlockOnce, { once: true, passive: true });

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
      if (state.game && state.game.rolesFinished && !state.game.gameOver) confirmSafeReset('new');
      else startFreshFromZero();
    });
    els.btnResumeGame.addEventListener('click', () => {
      if (state.game && state.game.rolesFinished && !state.game.gameOver) showScreen('table');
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

    // Floating Option A Board Controls (grouped on right: ⚙ Ajustes, ? Reglas, ☰ Menú)
    if (els.btnBoardMenu) els.btnBoardMenu.addEventListener('click', openBoardMenuModal);
    if (els.btnBoardSettings) els.btnBoardSettings.addEventListener('click', openAmbienceModal);
    if (els.btnBoardRules) els.btnBoardRules.addEventListener('click', () => openGuideModal('intro'));

    window.addEventListener('resize', syncTableOrientation);
    window.addEventListener('orientationchange', syncTableOrientation);

    // Vertical Board Actions (ROBAR opens Legislative Session; DESCARTES intentionally does NOTHING on tap!)
    els.btnDrawDeck.addEventListener('click', openLegislativeSession);
    els.btnEtAdd.addEventListener('click', advanceElectionTracker);
    els.btnEtUndo.addEventListener('click', undoElectionTracker);

    // Tapping any empty power slot (or the larger "+ VETO" badge on slot 5) displays its official rule!
    els.fascistSlots.addEventListener('click', (e) => {
      const vetoBtn = e.target.closest('button[data-slot-rule="veto"]');
      if (vetoBtn) {
        e.stopPropagation();
        openSlotRuleModal('veto');
        return;
      }
      const btn = e.target.closest('[data-slot-rule]');
      if (!btn) return;
      openSlotRuleModal(btn.getAttribute('data-slot-rule'));
    });

    // Legislative Overlay Close (only active before President commits slide)
    els.btnLegClose.addEventListener('click', () => {
      if (typeof state.legCancelFn === 'function') {
        const fn = state.legCancelFn;
        state.legCancelFn = null;
        fn();
      }
    });

    els.powersGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-power]');
      if (!tile) return;
      openPowerDetailModal(tile.getAttribute('data-power'));
    });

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
