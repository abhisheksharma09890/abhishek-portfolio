import s from './temple.module.css';

/** A stylised meditating figure. Not a likeness of a real person. */
export const Priest = () => (
  <svg width="340" height="356" viewBox="0 0 220 230">
    <defs>
      <radialGradient id="aura">
        <stop offset="0" stopColor="#FFE3A3" stopOpacity=".95" />
        <stop offset="1" stopColor="#FFE3A3" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="saffron" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F7B54A" />
        <stop offset="1" stopColor="#E0861F" />
      </linearGradient>
    </defs>
    <circle className={s.aura} cx="110" cy="74" r="64" fill="url(#aura)" />
    <path d="M14 208Q110 160 206 208 206 228 110 228 14 228 14 208Z" fill="#fff" stroke="#E4D6BE" />
    <path d="M40 206Q110 186 180 206M60 214Q110 200 160 214" fill="none" stroke="#E4D6BE" strokeWidth="1.5" />
    <g className={s.torso}>
      <path d="M62 112Q110 98 158 112L164 192Q110 204 56 192Z" fill="#C98E5E" />
      <path d="M150 108Q118 140 80 196L60 194 58 150Q62 116 74 110 110 100 150 108Z" fill="url(#saffron)" />
      <path d="M150 108 162 190Q140 196 120 196 132 150 150 108Z" fill="#E0861F" opacity=".85" />
      <path
        d="M78 130Q96 150 100 176M92 124Q110 150 108 180"
        fill="none"
        stroke="rgba(160,90,20,.45)"
        strokeWidth="1.5"
      />
      <path d="M62 114Q44 150 70 192 90 200 104 196L100 188Q82 186 76 178 66 150 74 122Z" fill="#C98E5E" />
      <path
        d="M158 114Q176 150 150 192 130 200 116 196L120 188Q138 186 144 178 154 150 146 122Z"
        fill="#C98E5E"
      />
      <ellipse cx="110" cy="192" rx="16" ry="7" fill="#C98E5E" stroke="#B07A4E" />
      <rect x="100" y="88" width="20" height="18" rx="6" fill="#B98152" />
      <circle cx="110" cy="70" r="25" fill="#C98E5E" />
      <path d="M85 66Q88 40 110 40 132 40 135 66 130 52 110 50 90 52 85 66Z" fill="#1E1611" />
      <path
        d="M98 72Q102 75 106 72M114 72Q118 75 122 72"
        fill="none"
        stroke="#3A2A1C"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M104 84Q110 87 116 84" fill="none" stroke="#7A4A2C" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M110 55V63" stroke="#E0861F" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </svg>
);
