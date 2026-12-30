// Squelette de la scène du terrier (cf. docs/maquette-terrier.html) : engine.ts le remplit.
export const TERRIER_MARKUP = `
    <svg id="svg" preserveAspectRatio="xMidYMid slice" aria-label="Plan du terrier de Gribouille vu du dessus">
      <defs>
        <radialGradient id="lg"><stop offset="0" stop-color="#ffd778" stop-opacity=".9"/><stop offset=".45" stop-color="#ffb84a" stop-opacity=".3"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>
        <radialGradient id="pg"><stop offset="0" stop-color="#e4f0ff" stop-opacity=".95"/><stop offset=".5" stop-color="#b8d4ff" stop-opacity=".35"/><stop offset="1" stop-color="#b8d4ff" stop-opacity="0"/></radialGradient>
        <radialGradient id="hole"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset=".55" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <radialGradient id="fhi"><stop offset="0" stop-color="#d9a46e" stop-opacity=".35"/><stop offset="1" stop-color="#d9a46e" stop-opacity="0"/></radialGradient>
        <linearGradient id="dayline" gradientUnits="userSpaceOnUse" x1="0" y1="1500" x2="0" y2="1150"><stop offset="0" stop-color="#fff6d2" stop-opacity=".95"/><stop offset=".55" stop-color="#ffe7a0" stop-opacity=".35"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></linearGradient>
        <mask id="lm" maskUnits="userSpaceOnUse" x="0" y="0" width="1800" height="1500">
          <rect width="1800" height="1500" fill="#fff"/>
          <g id="holes"></g>
          <circle id="gbHole" r="120" fill="url(#hole)"/>
        </mask>
      </defs>
      <g id="world">
        <rect width="1800" height="1500" fill="#3a2315"/>
        <g id="earth"></g>
        <g id="Lout"></g>
        <g id="Lrim"></g>
        <g id="Lfloor"></g>
        <g id="Lhi"></g>
        <g id="Lpeb"></g>
        <g id="Lfurn"></g>
        <g id="LrootO" stroke="#1a0d06" stroke-linecap="round" fill="none" pointer-events="none"></g>
        <g id="LrootF" stroke="#5e3920" stroke-linecap="round" fill="none" pointer-events="none"></g>
        <g id="LrootH" stroke="#7f5233" stroke-linecap="round" fill="none" transform="translate(-.8 -.8)" pointer-events="none"></g>
        <g id="Llamp" pointer-events="none"></g>
        <g id="Lfog" pointer-events="none"></g>
        <g id="gb"><g id="gbrot"></g></g>
        <rect width="1800" height="1500" fill="#060201" opacity=".72" mask="url(#lm)" pointer-events="none"/>
        <g id="Lglow" pointer-events="none" style="mix-blend-mode:screen"></g>
        <g id="Llab"></g>
        <g id="fx" pointer-events="none"></g>
        <g id="bub" opacity="0"><rect rx="11" fill="#fff8e6" stroke="#2a170c" stroke-width="2"/><path fill="#fff8e6" stroke="#2a170c" stroke-width="2" d="M-6 1.5L0 10L6 1.5Z"/><text text-anchor="middle" font-size="15" font-weight="800" fill="#2a170c" font-family="system-ui,sans-serif"></text></g>
      </g>
    </svg>
    <div class="hud"><span id="hudRooms">Pièces 1 / 7</span><span id="hudStars">★ 0</span><button id="follow" class="hide">🎯 Gribouille</button></div>
    <div class="fiche" id="fiche"></div>
    <div class="hint" id="hint">Termine une leçon pour creuser la pièce d'une matière. Glisse pour explorer le terrier.</div>
`;
