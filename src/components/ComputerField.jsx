// Isometric line drawing of computers and circuits behind every page. Decorative.
const C = 0.866;
const P = (x, y, z = 0) => [800 + (x - y) * C, -120 + (x + y) * 0.5 - z];
const pts = (list) => list.map((p) => P(...p).map((n) => n.toFixed(1)).join(',')).join(' ');
const path = (list) => `M${pts(list).split(' ').join('L')}`;

const Box = ({ x, y, z = 0, w, d, h }) => (
  <g className="iso">
    <polygon points={pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} />
    <polygon points={pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} />
    <polygon points={pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} />
  </g>
);
const Line = ({ p, className = 'wire' }) => <path className={className} d={path(p)} />;

const Computer = ({ x, y }) => (
  <g>
    <Box x={x} y={y} w={120} d={130} h={8} />
    <Box x={x + 14} y={y + 14} z={8} w={34} d={40} h={6} />
    <Box x={x + 24} y={y + 28} z={14} w={8} d={12} h={26} />
    <Box x={x + 20} y={y - 6} z={36} w={12} d={108} h={78} />
    <Line className="detail" p={[[x + 32, y + 4, 46], [x + 32, y + 92, 46], [x + 32, y + 92, 104], [x + 32, y + 4, 104], [x + 32, y + 4, 46]]} />
    {[60, 74, 88].map((z, i) => <Line key={z} className="detail" p={[[x + 32, y + 14, z], [x + 32, y + 40 + i * 16, z]]} />)}
    <Box x={x + 66} y={y + 6} z={8} w={40} d={92} h={7} />
    {[76, 86, 96].map((i) => <Line key={i} className="detail" p={[[x + i, y + 12, 15], [x + i, y + 92, 15]]} />)}
    <Box x={x + 76} y={y + 106} z={8} w={24} d={16} h={8} />
  </g>
);
const Server = ({ x, y, h = 120 }) => (
  <g>
    <Box x={x} y={y} w={70} d={70} h={h} />
    {Array.from({ length: Math.floor(h / 22) }, (_, i) => (
      <g key={i}>
        <Line className="detail" p={[[x + 70, y + 8, 18 + i * 22], [x + 70, y + 62, 18 + i * 22]]} />
        <Line className="detail" p={[[x + 10, y + 70, 18 + i * 22], [x + 42, y + 70, 18 + i * 22]]} />
      </g>
    ))}
  </g>
);
const Chip = ({ x, y }) => (
  <g>
    {[14, 34, 54, 74].map((i) => (
      <g key={i}>
        <Line className="detail" p={[[x + i, y - 16], [x + i, y + 106]]} />
        <Line className="detail" p={[[x - 16, y + i], [x + 106, y + i]]} />
      </g>
    ))}
    <Box x={x} y={y} w={90} d={90} h={14} />
    <Box x={x + 24} y={y + 24} z={14} w={42} d={42} h={7} />
  </g>
);

// data science pieces
const Database = ({ x, y }) => {
  const [cx, cy] = P(x, y);
  return (
    <g className="drum">
      {[0, 34, 68].map((z) => (
        <g key={z}>
          <path d={`M${cx - 46} ${cy - z - 28}v26a46 24 0 0 0 92 0v-26`} />
          <ellipse cx={cx} cy={cy - z - 28} rx="46" ry="24" />
          <circle className="node" cx={cx - 30} cy={cy - z - 1} r="2.5" />
        </g>
      ))}
    </g>
  );
};
const Bars = ({ x, y }) => (
  <g>
    <Box x={x} y={y} w={60} d={170} h={8} />
    {[34, 62, 48, 92, 120].map((h, i) => <Box key={i} x={x + 16} y={y + 136 - i * 31} z={8} w={28} d={20} h={h} />)}
    <Line className="trendline" p={[[x + 46, y + 146, 62], [x + 46, y + 115, 92], [x + 46, y + 84, 80], [x + 46, y + 53, 124], [x + 46, y + 22, 154]]} />
  </g>
);
// an upright chart panel facing front-right
const Panel = ({ x, y, children }) => (
  <g>
    <Box x={x - 14} y={y - 8} w={34} d={166} h={7} />
    <Box x={x} y={y} z={7} w={8} d={150} h={112} />
    <Line className="detail" p={[[x + 8, y + 134, 100], [x + 8, y + 134, 24], [x + 8, y + 16, 24]]} />
    {children((u, v) => [x + 8, y + 134 - u, 24 + v])}
  </g>
);
const dot = (at, u, v) => { const [cx, cy] = P(...at(u, v)); return <circle key={`${u}-${v}`} className="node" cx={cx} cy={cy} r="3" />; };
const Scatter = ({ x, y }) => (
  <Panel x={x} y={y}>{(at) => (
    <>
      {[[12, 14], [24, 26], [34, 20], [46, 40], [58, 34], [70, 52], [82, 48], [94, 68], [106, 62]].map(([u, v]) => dot(at, u, v))}
      <Line className="trendline" p={[at(8, 10), at(112, 74)]} />
    </>
  )}</Panel>
);
const Network = ({ x, y }) => {
  const layers = [[14, 38, 62], [8, 28, 48, 68], [22, 54]];
  return (
    <Panel x={x} y={y}>{(at) => (
      <>
        {layers.slice(0, -1).flatMap((l, i) => l.flatMap((a) => layers[i + 1].map((b) => <Line key={`${i}-${a}-${b}`} className="detail" p={[at(18 + i * 44, a), at(62 + i * 44, b)]} />)))}
        {layers.flatMap((l, i) => l.map((v) => dot(at, 18 + i * 44, v)))}
      </>
    )}</Panel>
  );
};
const Table = ({ x, y }) => (
  <g>
    <Box x={x} y={y} w={110} d={140} h={10} />
    {[22, 44, 66, 88].map((i) => <Line key={i} className="detail" p={[[x + i, y, 10], [x + i, y + 140, 10]]} />)}
    {[35, 70, 105].map((i) => <Line key={i} className="detail" p={[[x, y + i, 10], [x + 110, y + i, 10]]} />)}
  </g>
);
const data = [
  [Database, 760, 50], [Database, 240, 520], [Database, 1040, 600], [Bars, 600, 210], [Bars, 280, 300], [Bars, 960, 760],
  [Scatter, 900, 240], [Scatter, 460, 520], [Network, 660, 420], [Network, 280, 40], [Table, 1090, 400], [Table, 620, 660],
];

// drawn back to front
const computers = [[520, 60], [410, 310], [900, 540], [480, 710], [1180, 280]];
const servers = [[420, -70, 90], [110, 250, 70], [1010, 110, 110], [1180, 740, 130]];
const chips = [[180, 150], [790, 700], [750, 210]];
const wires = [
  [[60, 60], [520, 60], [520, 90]], [[300, 165], [330, 165]], [[420, 165], [760, 165]], [[640, 165], [640, 330], [700, 330]],
  [[225, 260], [225, 480]], [[270, 525], [500, 525], [500, 510]], [[450, 395], [545, 395], [545, 420]], [[590, 465], [640, 465], [640, 520]],
  [[820, 365], [980, 365], [980, 320]], [[825, 610], [825, 620], [900, 620]], [[1020, 685], [1120, 685], [1120, 550]], [[640, 705], [720, 705], [720, 790]],
];
const items = [
  ...computers.map(([x, y]) => [x + y, <Computer key={`c${x}-${y}`} x={x} y={y} />]),
  ...servers.map(([x, y, h]) => [x + y, <Server key={`s${x}-${y}`} x={x} y={y} h={h} />]),
  ...chips.map(([x, y]) => [x + y, <Chip key={`h${x}-${y}`} x={x} y={y} />]),
  ...data.map(([Piece, x, y]) => [x + y, <Piece key={`d${x}-${y}`} x={x} y={y} />]),
].sort((a, b) => a[0] - b[0]);
const frames = [[90, 130, 300, 130], [930, 90, 330, 150], [1100, 560, 280, 160], [240, 690, 340, 130]];

export default function ComputerField() {
  return (
    <svg className="field" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {wires.map((w, i) => <Line key={i} p={w} />)}
      {items.map(([, el]) => el)}
      {wires.map((w, i) => {
        const [x, y] = P(...w[0]);
        return (
          <g key={i}>
            <circle className="node" cx={x} cy={y} r="3.5" />
            <circle className="packet" r="3.5"><animateMotion dur={`${5 + (i % 4)}s`} repeatCount="indefinite" path={path(w)} /></circle>
          </g>
        );
      })}
      {frames.map(([x, y, w, h]) => (
        <g key={x}>
          <rect className="frame" x={x} y={y} width={w} height={h} />
          {[[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => <rect key={`${a}-${b}`} className="handle" x={a - 4} y={b - 4} width="8" height="8" />)}
        </g>
      ))}
    </svg>
  );
}
