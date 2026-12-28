import { useEffect, useRef } from 'react';

// Original illustration. Layers move by different amounts so the head appears to turn.
const LABEL = 'Illustration of a young woman with a laptop, surrounded by small data charts.';

export default function Character() {
  // Some phone browsers repaint inline drawings in their forced dark mode, so touch screens get a picture.
  const touch = matchMedia('(pointer: coarse)').matches;
  const root = useRef(null);
  useEffect(() => {
    if (touch || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const svg = root.current;
    const layers = [...svg.querySelectorAll('[data-layer]')];
    let tx = 0, ty = 0, x = 0, y = 0, vx = 0, vy = 0, raf = 0;
    const clamp = (v) => Math.max(-1, Math.min(1, v));
    const T = {
      head: () => `translate(${x * 7} ${y * 5}) rotate(${x * 4} 300 390)`,
      back: () => `translate(${-x * 10} ${y * 2}) rotate(${x * 2} 300 390)`,
      ears: () => `translate(${-x * 13} 0)`,
      face: () => `translate(${x * 17} ${y * 10}) translate(300 0) scale(${1 - Math.abs(x) * 0.07} 1) translate(-300 0)`,
      hair: () => `translate(${x * 9} ${y * 4})`,
      eyes: () => `translate(${x * 7} ${y * 5})`,
      near: () => `translate(${x * 16} ${y * 12})`,
      far: () => `translate(${-x * 12} ${-y * 9})`,
    };
    const tick = () => {
      vx = (vx + (tx - x) * 0.08) * 0.78; vy = (vy + (ty - y) * 0.08) * 0.78;
      x += vx; y += vy;
      layers.forEach((l) => l.setAttribute('transform', T[l.dataset.layer]()));
      raf = Math.abs(vx) + Math.abs(vy) + Math.abs(tx - x) + Math.abs(ty - y) > 0.004 ? requestAnimationFrame(tick) : 0;
    };
    const aim = (a, b) => { tx = a; ty = b; if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => {
      const r = svg.getBoundingClientRect();
      aim(clamp((e.clientX - r.left - r.width / 2) / (r.width * 0.7)), clamp((e.clientY - r.top - r.height * 0.4) / (r.height * 0.7)));
    };
    const rest = () => aim(0, 0);
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', rest);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', rest); cancelAnimationFrame(raf); };
  }, []);

  const eye = (cx, dir) => (
    <g className="blink">
      <clipPath id={`eye${cx}`}><ellipse cx={cx} cy="272" rx="27" ry="18" /></clipPath>
      <ellipse cx={cx} cy="272" rx="27" ry="18" fill="#fffaf5" />
      <g clipPath={`url(#eye${cx})`}>
        <g data-layer="eyes">
          <circle cx={cx} cy="273" r="14.500" fill="url(#iris)" />
          <circle cx={cx} cy="273" r="6.500" fill="#120a07" />
          <circle cx={cx + 5} cy="267" r="4.500" fill="#fff" />
          <circle cx={cx - 5} cy="279" r="2" fill="#fff" opacity=".8" />
        </g>
      </g>
      <path d={`M${cx - 28} 268Q${cx} 244 ${cx + 28} 268`} fill="none" stroke="#2a1a15" strokeWidth="6" strokeLinecap="round" />
      <path d={`M${cx + dir * 25} 263l${dir * 10} -7M${cx + dir * 17} 257l${dir * 6} -9`} stroke="#2a1a15" strokeWidth="3" strokeLinecap="round" />
      <path d={`M${cx - 20} 286Q${cx} 295 ${cx + 20} 286`} fill="none" stroke="#b4785c" strokeWidth="2" opacity=".6" />
    </g>
  );
  const card = (x, y, layer, delay, children, w = 108, fill = '#FFFFFF') => (
    <g transform={`translate(${x} ${y})`}>
      <g data-layer={layer}>
        <g className="float" style={{ animationDelay: delay }}>
          <rect x="3" y="6" width={w} height="78" rx="16" fill="#2F35B5" opacity=".10" />
          <rect width={w} height="78" rx="16" fill={fill} stroke="#292625" strokeWidth="1.500" />
          {children}
        </g>
      </g>
    </g>
  );

  if (touch) return <img className="character" src="/images/character.png" width="900" height="990" alt={LABEL} />;

  return (
    <svg ref={root} className="character" viewBox="0 0 600 660" role="img" aria-label="Illustration of a young woman with a laptop, surrounded by small data charts. Her head follows your cursor.">
      <defs>
        {[['skin', '#f7d2b3', '#d99f7c'], ['hair', '#553a31', '#1d1311'], ['knit', '#3E4A72', '#1E2644'], ['iris', '#8a563b', '#2a1710']].map(([id, a, b]) => (
          <radialGradient key={id} id={id} cx="42%" cy="28%" r="80%"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient>
        ))}
      </defs>
      <path d="M58 250C40 110 190 24 330 44C480 40 586 160 556 320C598 470 470 640 300 616C140 650 26 520 60 400C42 350 66 300 58 250Z" fill="#B4B9DC" />
      <circle cx="300" cy="286" r="206" fill="#D5D8EE" />
      <circle className="spin" cx="300" cy="286" r="238" fill="none" stroke="#2F35B5" strokeWidth="1.500" strokeDasharray="2 12" strokeLinecap="round" />

      <g data-layer="back">
        <path d="M300 92C190 92 156 180 160 270C163 350 118 420 130 510C160 560 215 560 250 515L350 515C388 562 448 552 472 506C484 420 437 350 440 268C444 178 410 92 300 92Z" fill="url(#hair)" />
        <path d="M178 250C170 340 148 420 156 500M196 330C204 400 178 450 190 520M422 250C432 340 456 420 446 505M404 340C396 410 422 455 410 525" fill="none" stroke="#7a574a" strokeWidth="3" strokeLinecap="round" opacity=".5" />
      </g>

      <g className="breathe">
        <path d="M128 660C132 520 182 452 262 434L338 434C420 452 470 520 474 660Z" fill="url(#knit)" />
        <path d="M172 660C176 570 190 520 214 494M430 660C426 570 412 520 388 494" fill="none" stroke="#141A33" strokeWidth="4" strokeLinecap="round" opacity=".55" />
        <path d="M266 360V436C270 468 330 468 334 436V360Z" fill="url(#skin)" />
        <path d="M266 390C285 416 318 418 334 392V374H266Z" fill="#b9775a" opacity=".32" />
        <path d="M256 431C270 482 330 482 344 431" fill="none" stroke="#141A33" strokeWidth="14" strokeLinecap="round" />
        <path d="M262 446l8-6M272 458l7-8M286 466l4-10M300 469v-11M314 466l-4-10M328 458l-7-8M338 446l-8-6" stroke="#3E4A72" strokeWidth="2" strokeLinecap="round" />
        <path d="M278 455Q300 490 322 455" fill="none" stroke="#C5C9F4" strokeWidth="2" />
        <circle cx="300" cy="475" r="5.500" fill="#C5C9F4" />
      </g>

      <g data-layer="head">
        <g data-layer="ears">
          {[198, 402].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="280" r="22" fill="url(#skin)" />
              <circle cx={cx} cy="308" r="7" fill="none" stroke="#e8bf55" strokeWidth="3.500" />
            </g>
          ))}
        </g>
        <path d="M300 130C226 130 198 188 201 260C204 338 250 400 300 402C350 400 396 338 399 260C402 188 374 130 300 130Z" fill="url(#skin)" />
        <g data-layer="face">
          <ellipse cx="240" cy="318" rx="24" ry="13" fill="#d98b78" opacity=".26" />
          <ellipse cx="360" cy="318" rx="24" ry="13" fill="#d98b78" opacity=".26" />
          {eye(254, -1)}
          {eye(346, 1)}
          <path d="M226 237Q252 219 281 232M319 232Q348 219 374 237" fill="none" stroke="#3b271f" strokeWidth="6.500" strokeLinecap="round" />
          <path d="M298 290Q291 320 302 324Q308 326 313 321" fill="none" stroke="#bd7d5e" strokeWidth="3.500" strokeLinecap="round" />
          <path d="M273 350Q288 340 300 346Q312 340 327 350Q315 373 300 373Q285 373 273 350Z" fill="#a9645f" />
          <path d="M273 350Q300 358 327 350" fill="none" stroke="#7d4440" strokeWidth="2.500" strokeLinecap="round" />
          <path d="M290 364q10 4 20 0" fill="none" stroke="#d59a92" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g data-layer="hair">
          <path d="M196 276C180 160 232 106 306 108C384 108 426 168 406 278C396 228 388 204 372 186C338 214 270 232 222 226C208 240 201 256 196 276Z" fill="url(#hair)" />
          <path d="M202 232C184 310 196 372 176 430C214 412 224 360 214 300ZM398 232C416 310 404 372 424 430C386 412 376 360 386 300Z" fill="url(#hair)" />
          <path d="M236 146Q290 114 354 143M224 196Q282 200 340 162M240 214Q300 208 356 176" fill="none" stroke="#8a675a" strokeWidth="3.500" strokeLinecap="round" opacity=".55" />
        </g>
      </g>

      <rect x="150" y="470" width="300" height="172" rx="16" fill="#292625" />
      <rect x="161" y="481" width="278" height="150" rx="8" fill="#F4F4F1" />
      <circle cx="175" cy="494" r="3.500" fill="#6C72E8" /><circle cx="186" cy="494" r="3.500" fill="#C5C9F4" /><circle cx="197" cy="494" r="3.500" fill="#94A6B5" />
      <text x="177" y="520" fontSize="17" fontWeight="700" fill="#2F35B5">&gt; kezia.analyse()</text>
      {[['#94A6B5', 22], ['#B4B9DC', 36], ['#C6CAD3', 30], ['#6C72E8', 52], ['#2F35B5', 68]].map(([c, h], i) => (
        <rect key={c} className="bar" style={{ animationDelay: `${i * 0.18}s` }} x={188 + i * 47} y={616 - h} width="30" height={h} rx="5" fill={c} />
      ))}
      <path className="trend" pathLength="1" d="M203 578L250 560L297 566L344 540L391 522" fill="none" stroke="#292625" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M116 642H484L470 658Q467 660 462 660H138Q133 660 130 658Z" fill="#57504b" />
      <path d="M150 560q-22 4-20 20t20 14M150 584q-20 6-14 22t16 10M450 560q22 4 20 20t-20 14M450 584q20 6 14 22t-16 10" fill="#e9b693" stroke="#c4896b" strokeWidth="2" />

      {card(24, 118, 'near', '0s', <><circle cx="38" cy="39" r="22" fill="none" stroke="#B4B9DC" strokeWidth="11" /><path d="M38 17a22 22 0 0 1 19 33" fill="none" stroke="#2F35B5" strokeWidth="11" /><path d="M72 30h24M72 44h16" stroke="#292625" strokeWidth="4" strokeLinecap="round" /></>)}
      {card(462, 78, 'far', '-1.4s', [[18, 58], [30, 50], [42, 55], [53, 39], [66, 43], [78, 28], [91, 20]].map(([a, b], i) => <circle key={a} cx={a} cy={b} r="4.500" fill={i % 2 ? '#6C72E8' : '#2F35B5'} />), 108, '#F2F3F7')}
      {card(478, 340, 'near', '-2.6s', <text x="54" y="50" textAnchor="middle" fontFamily="monospace" fontSize="28" fill="#292625">&lt;/&gt;</text>, 108, '#E6E9EF')}
      {card(14, 372, 'far', '-3.1s', <><path d="M12 62C30 60 34 30 50 30S66 56 78 44 90 20 98 16" fill="none" stroke="#2F35B5" strokeWidth="3.500" strokeLinecap="round" /><path d="M12 66H98" stroke="#292625" strokeWidth="1.500" /></>, 110, '#ECEDF1')}
      <g transform="translate(84 40)"><g data-layer="far"><g className="float"><rect width="84" height="34" rx="17" fill="#2F35B5" /><text x="42" y="22" textAnchor="middle" fontSize="15" fontWeight="600" fill="#F4F4F1">Python</text></g></g></g>
      <g transform="translate(486 232)"><g data-layer="far"><g className="float" style={{ animationDelay: '-2s' }}><rect width="66" height="34" rx="17" fill="#C5C9F4" stroke="#292625" /><text x="33" y="22" textAnchor="middle" fontSize="15" fontWeight="600" fill="#292625">SQL</text></g></g></g>
    </svg>
  );
}
