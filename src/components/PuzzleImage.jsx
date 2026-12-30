// Builds a square picture out of jigsaw pieces that fly in and snap together.
const N = 4; // pieces per side
const S = 100; // piece size in SVG units
const FULL = N * S;

// One side of a piece. bump: 1 = tab sticks out, -1 = slot, 0 = flat outer edge
function side([x0, y0], [x1, y1], bump) {
  if (!bump) return `L${x1} ${y1}`;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const at = (t, out) => `${x0 + dx * t + dy * out * bump} ${y0 + dy * t - dx * out * bump}`;
  return (
    `L${at(0.38, 0)}C${at(0.5, 0)} ${at(0.3, 0.24)} ${at(0.5, 0.24)}` +
    `C${at(0.7, 0.24)} ${at(0.5, 0)} ${at(0.62, 0)}L${x1} ${y1}`
  );
}

const tabRight = (r, c) => (c === N - 1 ? 0 : (r + c) % 2 ? 1 : -1);
const tabDown = (r, c) => (r === N - 1 ? 0 : (r * 2 + c) % 3 ? 1 : -1);

const pieces = Array.from({ length: N * N }, (_, i) => {
  const r = Math.floor(i / N);
  const c = i % N;
  const [x, y] = [c * S, r * S];
  const a = [x, y];
  const b = [x + S, y];
  const d = [x + S, y + S];
  const e = [x, y + S];
  const path =
    `M${x} ${y}` +
    side(a, b, r ? -tabDown(r - 1, c) : 0) +
    side(b, d, tabRight(r, c)) +
    side(d, e, tabDown(r, c)) +
    side(e, a, c ? -tabRight(r, c - 1) : 0) +
    'Z';
  const order = (i * 7) % (N * N); // looks shuffled, but is the same every time
  const angle = order * 2.4;
  return {
    path,
    style: {
      '--px': `${Math.round(Math.cos(angle) * 620)}px`,
      '--py': `${Math.round(Math.sin(angle) * 460)}px`,
      '--pr': `${(order % 2 ? 1 : -1) * (90 + order * 9)}deg`,
      '--pd': `${(1 + order * 0.14).toFixed(2)}s`,
      transformOrigin: `${x + S / 2}px ${y + S / 2}px`,
    },
  };
});

export default function PuzzleImage({ src }) {
  return (
    <svg className="puzzle" viewBox={`0 0 ${FULL} ${FULL}`} aria-hidden="true">
      <defs>
        {pieces.map((p, i) => (
          <clipPath id={`puzzle-${i}`} key={i}>
            <path d={p.path} />
          </clipPath>
        ))}
      </defs>
      {pieces.map((p, i) => (
        <g className="puzzle-piece" style={p.style} key={i}>
          <image href={src} width={FULL} height={FULL} clipPath={`url(#puzzle-${i})`} />
          <path className="puzzle-edge" d={p.path} />
        </g>
      ))}
      <image className="puzzle-done" href={src} width={FULL} height={FULL} />
    </svg>
  );
}
