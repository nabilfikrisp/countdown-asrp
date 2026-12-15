const colors = ['#f6d64a', '#f47c68', '#65b9db', '#80c995', '#b17bd2'];

export function Confetti() {
  const pieces = Array.from({ length: 38 }, (_, index) => ({
    index,
    left: index % 2 === 0 ? `${(index * 11 + 2) % 19}%` : `${81 + ((index * 11) % 19)}%`,
    delay: `${(index % 9) * 0.06}s`,
    color: colors[index % colors.length],
    rotate: `${(index * 43) % 360}deg`,
  }));

  return <div className="confetti" aria-hidden="true">{pieces.map((piece) => (
    <i key={piece.index} style={{ left: piece.left, animationDelay: piece.delay, background: piece.color, rotate: piece.rotate }} />
  ))}</div>;
}
