import React from 'react';

export const SongHyIcon = ({ size = 38, color = '#B21E1E', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Traditional Crisp Song Hỷ (Double Happiness) */}
    <g fill={color}>
      {/* Left 喜 */}
      <rect x="6" y="10" width="22" height="3.8" rx="0.5" />
      <rect x="15" y="4" width="4" height="20" rx="0.5" />
      <rect x="8" y="18" width="18" height="3.5" rx="0.5" />
      <path d="M9 25H25V34H9V25ZM12.5 28V31H21.5V28H12.5Z" />
      <rect x="6" y="37" width="22" height="3.8" rx="0.5" />
      <rect x="10" y="40" width="3.5" height="6" />
      <rect x="20.5" y="40" width="3.5" height="6" />
      <path d="M9 46H25V58H9V46ZM12.5 49.5V54.5H21.5V49.5H12.5Z" />
      {/* Right 喜 */}
      <rect x="36" y="10" width="22" height="3.8" rx="0.5" />
      <rect x="45" y="4" width="4" height="20" rx="0.5" />
      <rect x="38" y="18" width="18" height="3.5" rx="0.5" />
      <path d="M39 25H55V34H39V25ZM42.5 28V31H51.5V28H42.5Z" />
      <rect x="36" y="37" width="22" height="3.8" rx="0.5" />
      <rect x="40" y="40" width="3.5" height="6" />
      <rect x="50.5" y="40" width="3.5" height="6" />
      <path d="M39 46H55V58H39V46ZM42.5 49.5V54.5H51.5V49.5H42.5Z" />
      {/* Connecting bridges */}
      <rect x="26" y="18.2" width="12" height="3.2" />
      <rect x="26" y="37.2" width="12" height="3.2" />
    </g>
  </svg>
);

export const OrnamentDivider = () => (
  <svg width="240" height="16" viewBox="0 0 240 16" fill="none" aria-hidden="true" className="hydo-ornament-divider">
    <line x1="16" y1="8" x2="224" y2="8" stroke="#9AA6BD" strokeWidth="1" />
    <path d="M6 8C6 5.5 9 4 12 6.5C14 8 12 11 9 10.5" stroke="#8D9BB8" strokeWidth="1.1" strokeLinecap="round" fill="none" />
    <circle cx="16" cy="8" r="1.5" fill="#8D9BB8" />
    <path d="M234 8C234 5.5 231 4 228 6.5C226 8 228 11 231 10.5" stroke="#8D9BB8" strokeWidth="1.1" strokeLinecap="round" fill="none" />
    <circle cx="224" cy="8" r="1.5" fill="#8D9BB8" />
  </svg>
);

export const OutlineHeartsRow = ({ align = 'left' }) => (
  <div className={`hydo-hearts-row align-${align}`} aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <svg key={i} width="22" height="20" viewBox="0 0 24 22" fill="none">
        <path
          d="M12 20.2C12 20.2 2.5 13.8 2.5 7.2C2.5 4.2 4.9 2 7.8 2C9.7 2 11.3 3 12 4.5C12.7 3 14.3 2 16.2 2C19.1 2 21.5 4.2 21.5 7.2C21.5 13.8 12 20.2 12 20.2Z"
          stroke="#B85C5C"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ))}
  </div>
);

export const HeartCircleSvg = () => (
  <svg viewBox="0 0 40 36" className="hydo-cal-heart-svg" aria-hidden="true">
    <path
      d="M20 32.5C18.5 31.2 4.5 21 4.5 11.8C4.5 6.8 8.3 3.5 12.8 3.5C15.9 3.5 18.6 5.2 20 7.6C21.4 5.2 24.1 3.5 27.2 3.5C31.7 3.5 35.5 6.8 35.5 11.8C35.5 21 21.5 31.2 20 32.5Z"
      fill="none"
      stroke="#E28484"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BotanicalBranchTape = () => (
  <svg width="150" height="175" viewBox="0 0 150 175" fill="none" aria-hidden="true" className="hydo-botanical-svg">
    {/* Delicate dried wildflower stem */}
    <path d="M74 166C76 130 82 94 94 52C98 38 104 26 112 14" stroke="#6B725A" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M84 114C66 102 52 88 38 76" stroke="#6B725A" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M89 88C104 76 118 66 130 50" stroke="#6B725A" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M78 134C62 126 50 118 42 106" stroke="#6B725A" strokeWidth="1" strokeLinecap="round" />
    <path d="M96 50C86 36 80 24 78 12" stroke="#6B725A" strokeWidth="1" strokeLinecap="round" />
    <path d="M104 34C116 28 128 24 138 22" stroke="#6B725A" strokeWidth="1" strokeLinecap="round" />
    {/* Tiny white-cream florets */}
    {[
      [112, 14], [104, 18], [118, 22], [78, 12], [85, 16], [71, 20],
      [138, 22], [130, 17], [132, 30], [130, 50], [122, 46], [136, 56],
      [38, 76], [32, 70], [44, 68], [28, 82], [42, 106], [35, 102], [48, 98],
    ].map(([cx, cy], idx) => (
      <g key={idx}>
        <circle cx={cx} cy={cy} r="2.6" fill="#F8F5EE" stroke="#858C75" strokeWidth="0.7" />
        <circle cx={cx} cy={cy} r="0.9" fill="#9BA389" />
      </g>
    ))}
    {/* Olive-green masking tape */}
    <path
      d="M44 137L102 135L100 152L42 153L44 137Z"
      fill="#9AA96B"
      fillOpacity="0.88"
    />
    <path
      d="M52 140L88 130L92 144L56 155L52 140Z"
      fill="#8A995B"
      fillOpacity="0.72"
    />
  </svg>
);

export const DualHeartsIcon = () => (
  <svg width="46" height="38" viewBox="0 0 46 38" fill="none" aria-hidden="true">
    <path
      d="M17.5 31C17.5 31 4 21.5 4 12.2C4 7.4 7.7 4 12.2 4C14.9 4 17.2 5.4 18.2 7.5C19.5 5.3 21.9 4 24.5 4C28.8 4 32 7.5 32 12.2C32 21.2 17.5 31 17.5 31Z"
      fill="#A62121"
      transform="rotate(-12 18 18)"
    />
    <path
      d="M36 28.5C36 28.5 29.5 24 29.5 19.6C29.5 17.3 31.3 15.6 33.4 15.6C34.7 15.6 35.8 16.3 36.3 17.3C36.9 16.3 38 15.6 39.3 15.6C41.4 15.6 43 17.3 43 19.6C43 24 36 28.5 36 28.5Z"
      fill="#C63232"
      transform="rotate(8 36 22)"
    />
  </svg>
);

export const GiftBoxIllustration = () => (
  <svg width="118" height="114" viewBox="0 0 120 116" fill="none" aria-hidden="true" className="hydo-gift-svg">
    {/* Bow */}
    <path
      d="M60 32C46 14 26 14 28 28C29.5 36 46 36 60 32Z"
      fill="#F5D372"
      stroke="#7C3F47"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M60 32C74 14 94 14 92 28C90.5 36 74 36 60 32Z"
      fill="#F5D372"
      stroke="#7C3F47"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M60 22C56 17 48 18 48 25C48 31 60 36 60 36C60 36 72 31 72 25C72 18 64 17 60 22Z"
      fill="#ECA1AF"
      stroke="#7C3F47"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Box Lid */}
    <rect x="16" y="34" width="88" height="20" rx="4" fill="#EFABB7" stroke="#7C3F47" strokeWidth="3.2" />
    {/* Box Body */}
    <rect x="22" y="54" width="76" height="48" rx="4" fill="#ECA1AF" stroke="#7C3F47" strokeWidth="3.2" />
    {/* Gold Vertical Ribbon */}
    <rect x="52" y="34" width="16" height="68" fill="#F5D372" stroke="#7C3F47" strokeWidth="3" />
    {/* Subtle shading */}
    <rect x="24" y="56" width="12" height="44" fill="#E18D9D" opacity="0.45" />
  </svg>
);

export const ThankYouCoupleIllustration = () => (
  <svg width="175" height="210" viewBox="0 0 180 215" fill="none" aria-hidden="true" className="hydo-thankyou-svg">
    {/* Top Crimson Song Hỷ */}
    <g transform="translate(52, 8) scale(1.18)">
      <SongHyIcon size={64} color="#A62121" />
    </g>
    {/* Left Red Curtain */}
    <path
      d="M28 96C38 112 42 146 38 198L56 198C56 154 52 114 44 92L28 96Z"
      fill="#A62121"
      stroke="#5C1313"
      strokeWidth="1.5"
    />
    {/* Right Red Curtain */}
    <path
      d="M152 96C142 112 138 146 142 198L124 198C124 154 128 114 136 92L152 96Z"
      fill="#A62121"
      stroke="#5C1313"
      strokeWidth="1.5"
    />
    {/* Bride (Left) */}
    <g>
      <circle cx="72" cy="112" r="9.5" fill="#FCE7DF" stroke="#2D2D35" strokeWidth="1.6" />
      <path d="M62 110C62 103 68 99 73 99C78 99 82 103 82 110" fill="#2D2D35" />
      {/* Veil */}
      <path d="M65 104C58 114 55 130 58 142" stroke="#D1D5DB" strokeWidth="2" fill="none" />
      {/* Wedding Dress */}
      <path
        d="M65 123L79 123L89 198L55 198L65 123Z"
        fill="#FFFFFF"
        stroke="#2D2D35"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M66 148L72 198M75 148L81 198" stroke="#E5E7EB" strokeWidth="1.1" />
      {/* Bouquet */}
      <circle cx="62" cy="144" r="5" fill="#F9A8D4" stroke="#2D2D35" strokeWidth="1.2" />
    </g>
    {/* Groom (Right) */}
    <g>
      <circle cx="105" cy="103" r="10" fill="#FCE7DF" stroke="#2D2D35" strokeWidth="1.6" />
      <path d="M95 101C95 93 101 90 107 90C113 90 116 94 115 101" fill="#1F1F27" />
      {/* Suit */}
      <path
        d="M93 116L117 116L119 156L91 156L93 116Z"
        fill="#27272A"
        stroke="#18181B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Shirt V & Bowtie */}
      <path d="M100 116L105 132L110 116Z" fill="#FFFFFF" />
      <path d="M102 118L108 121L108 115L102 118Z" fill="#A62121" />
      <path d="M108 118L102 121L102 115L108 118Z" fill="#A62121" />
      {/* Trousers */}
      <rect x="93" y="156" width="11" height="42" fill="#27272A" />
      <rect x="106" y="156" width="11" height="42" fill="#27272A" />
    </g>
  </svg>
);
