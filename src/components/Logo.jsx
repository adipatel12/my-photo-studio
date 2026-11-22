export default function Logo({ height = 36, className = '', style = {} }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 216 50"
      height={height}
      className={className}
      style={{
        display: 'block',
        width: 'auto',
        overflow: 'visible',
        ...style
      }}
      aria-label="Memories Photo Studio"
    >
      <defs>
        <path id="memories_blade" d="M 0,-10.8 A 10.8 10.8 0 0 1 9.35,-5.4 L 3.2,1.8 A 3.6 3.6 0 0 0 0,3.5 Z" />
      </defs>

      {/* M */}
      <path d="M 4,30 L 4,11 L 8.5,11 L 13.8,24 L 19,11 L 23.5,11 L 23.5,30 L 19.5,30 L 19.5,17.5 L 15.2,28 L 12.3,28 L 8,17.5 L 8,30 Z" fill="#FFFFFF" />

      {/* E */}
      <path d="M 27,11 L 40,11 L 42.5,13.5 L 42.5,15.5 L 31.5,15.5 L 31.5,18.8 L 39.5,18.8 L 39.5,22.2 L 31.5,22.2 L 31.5,25.5 L 42.5,25.5 L 42.5,27.5 L 40,30 L 27,30 Z" fill="#FFFFFF" />

      {/* M */}
      <path d="M 46,30 L 46,11 L 50.5,11 L 55.8,24 L 61,11 L 65.5,11 L 65.5,30 L 61.5,30 L 61.5,17.5 L 57.2,28 L 54.3,28 L 50,17.5 L 50,30 Z" fill="#FFFFFF" />

      {/* CAMERA (O) */}
      <g transform="translate(89, 20.5)">
        {/* Camera body silhouette */}
        <path d="M -15.5,-10 L -12.5,-13 L -5.5,-13 L -3.5,-15.5 L 3.5,-15.5 L 5.5,-13 L 10.5,-13 L 10.5,-15 L 13.5,-15 L 13.5,-13 L 15.5,-10 L 15.5,10 C 15.5,11.5 14,12.5 12.5,12.5 L -12.5,12.5 C -14,12.5 -15.5,11.5 -15.5,10 Z" fill="none" stroke="#E2E8F0" strokeWidth="1.5" strokeLinejoin="round" />
        
        {/* Lens outer bezel */}
        <circle cx="0" cy="0" r="12" fill="#141414" stroke="#94A3B8" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="10.8" fill="#09090B" />

        {/* 6 Rainbow Aperture Blades */}
        <use href="#memories_blade" fill="#FF4338" />
        <use href="#memories_blade" fill="#E83E8C" transform="rotate(60)" />
        <use href="#memories_blade" fill="#8E24AA" transform="rotate(120)" />
        <use href="#memories_blade" fill="#00C853" transform="rotate(180)" />
        <use href="#memories_blade" fill="#0091EA" transform="rotate(240)" />
        <use href="#memories_blade" fill="#FFB300" transform="rotate(300)" />

        {/* Aperture center hole */}
        <circle cx="0" cy="0" r="3.2" fill="#000000" />
      </g>

      {/* R */}
      <path d="M 108.5,30 L 108.5,11 L 121,11 C 123.8,11 125.8,12.8 125.8,15.5 L 125.8,18.5 C 125.8,20.8 124.2,22.2 122,22.8 L 126.5,30 L 121.5,30 L 117.5,23.5 L 113,23.5 L 113,30 Z M 113,19.5 L 120.5,19.5 C 121.5,19.5 122,18.8 122,18 L 122,16 C 122,15.2 121.5,14.8 120.5,14.8 L 113,14.8 Z" fill="#FFFFFF" />

      {/* I */}
      <path d="M 130,11 L 134.5,11 L 134.5,30 L 130,30 Z" fill="#FFFFFF" />

      {/* E */}
      <path d="M 139,11 L 152,11 L 154.5,13.5 L 154.5,15.5 L 143.5,15.5 L 143.5,18.8 L 151.5,18.8 L 151.5,22.2 L 143.5,22.2 L 143.5,25.5 L 154.5,25.5 L 154.5,27.5 L 152,30 L 139,30 Z" fill="#FFFFFF" />

      {/* S */}
      <path d="M 158.5,27 L 160.5,30 L 173,30 C 175,30 176.5,28.8 176.5,27 L 176.5,22 C 176.5,20.2 175,19 173,19 L 164.5,19 L 164.5,15.2 L 176,15.2 L 176,11 L 162.5,11 C 160.5,11 159,12.2 159,14 L 159,19 C 159,20.8 160.5,22 162.5,22 L 171,22 L 171,25.8 L 158.5,25.8 Z" fill="#FFFFFF" />

      {/* PHOTO STUDIO */}
      <text x="91" y="42" textAnchor="middle" fontFamily="'Arial Narrow', 'Oswald', 'Jost', sans-serif" fontWeight="700" fontSize="7.5" letterSpacing="3.2" fill="#C4C9CE">PHOTO STUDIO</text>
    </svg>
  );
}
