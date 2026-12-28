// Abstract cover art, used until real screenshots are added. Not a picture of the app.
const ink = '#292625', wine = '#2F35B5', paper = '#FFFFFF';
const art = {
  colleges: <>{[0, 1, 2].map((i) => <g key={i} transform={`translate(70 ${34 + i * 46})`}><rect width="260" height="36" rx="10" fill={paper} /><circle cx="22" cy="18" r="10" fill={['#94A6B5', '#B4B9DC', '#C6CAD3'][i]} /><rect x="42" y="10" width={120 - i * 18} height="6" rx="3" fill={ink} /><rect x="42" y="22" width="80" height="4" rx="2" fill={ink} opacity=".3" /><rect x="200" y="14" width={46 - i * 10} height="8" rx="4" fill={wine} /></g>)}</>,
  code: <><rect x="80" y="30" width="240" height="140" rx="14" fill={ink} />{[[100, 80, '#B4B9DC'], [116, 130, '#C5C9F4'], [116, 70, '#94A6B5'], [132, 110, '#D5D8EE'], [100, 50, '#B4B9DC']].map(([x, w, c], i) => <rect key={i} x={x} y={52 + i * 22} width={w} height="7" rx="3.500" fill={c} />)}<circle cx="284" cy="132" r="22" fill="none" stroke={paper} strokeWidth="6" /><path d="M300 148l22 22" stroke={paper} strokeWidth="8" strokeLinecap="round" /></>,
  xray: <><rect x="120" y="22" width="160" height="156" rx="16" fill={ink} /><path d="M200 42v118" stroke={paper} strokeWidth="6" strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M196 ${62 + i * 20}q-42 -10 -52 22M204 ${62 + i * 20}q42 -10 52 22`} fill="none" stroke={paper} strokeWidth="4" strokeLinecap="round" opacity=".75" />)}</>,
  wave: <>{Array.from({ length: 21 }, (_, i) => { const h = 20 + Math.abs(Math.sin(i * 0.9)) * 90; return <rect key={i} x={74 + i * 12.5} y={100 - h / 2} width="6" height={h} rx="3" fill={i % 3 ? wine : ink} />; })}</>,
  bars: <><rect x="66" y="30" width="268" height="140" rx="14" fill={paper} />{[38, 62, 48, 86, 70, 104].map((h, i) => <rect key={i} x={88 + i * 40} y={154 - h} width="24" height={h} rx="5" fill={['#94A6B5', '#B4B9DC', '#C6CAD3', '#6C72E8', '#94A6B5', wine][i]} />)}</>,
  weather: <><circle cx="170" cy="82" r="38" fill="#C5C9F4" /><path d="M162 146a30 30 0 0 1 8-58a42 42 0 0 1 80 8a26 26 0 0 1-2 50Z" fill={paper} stroke={ink} strokeWidth="2" /><path d="M180 160l-6 14M208 160l-6 14M236 160l-6 14" stroke={wine} strokeWidth="5" strokeLinecap="round" /></>,
};
export default function ProjectArt({ kind }) {
  return <svg viewBox="0 0 400 200" aria-hidden="true">{art[kind]}</svg>;
}
