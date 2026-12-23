const grove = (side, heights) => (
  <div className={`grove ${side}`}>
    {heights.map((h) => <i key={h} style={{ height: h, width: h * 0.55 }} />)}
  </div>
);

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      {grove("left", [100, 145, 115])}
      <div className="boat" />
      {grove("right", [110, 140, 90])}
    </div>
  );
}