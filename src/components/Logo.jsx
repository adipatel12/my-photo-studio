export default function Logo({ height = 36, className = '', style = {} }) {
  const numericHeight = typeof height === 'number' ? height : 36;
  const proportionalWidth = Math.round(numericHeight * (3952 / 819));

  return (
    <img
      src="/mp-logo-1-white.png"
      alt="Memories Photo Studio"
      width={proportionalWidth}
      height={numericHeight}
      decoding="async"
      fetchPriority="high"
      className={className}
      style={{
        display: 'block',
        width: 'auto',
        maxWidth: '100%',
        objectFit: 'contain',
        ...style,
      }}
    />
  );
}
