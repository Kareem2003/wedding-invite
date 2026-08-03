// A hand-torn paper edge used to divide sections, echoing a physical
// invitation card torn open. `fill` is the colour of the section that
// sits ON TOP of (in front of) this edge. `flip` mirrors it vertically
// so the same shape can cap the top or bottom of a block.
const POINTS = [
  [0, 26], [38, 12], [74, 30], [110, 8], [150, 24], [192, 40],
  [228, 10], [270, 22], [312, 38], [352, 6], [396, 28], [438, 16],
  [480, 36], [520, 14], [562, 30], [604, 20], [646, 42], [688, 12],
  [730, 26], [772, 18], [814, 38], [856, 10], [898, 28], [940, 20],
  [982, 40], [1024, 14], [1066, 30], [1108, 22], [1150, 36], [1200, 18],
];

export default function TornEdge({ fill, flip = false, style }) {
  const d =
    `M0,${POINTS[0][1]} ` +
    POINTS.slice(1).map(([x, y]) => `L${x},${y}`).join(" ") +
    ` L1200,60 L0,60 Z`;

  return (
    <svg
      className="torn-edge"
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: flip ? "scaleY(-1)" : undefined,
        ...style,
      }}
      aria-hidden="true"
    >
      <path d={d} fill={fill} />
    </svg>
  );
}
