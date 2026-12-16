// A hand-drawn vector illustration instead of a photo: black messy hair,
// mustache and goatee, black OSSC hoodie with lanyard.
export default function Avatar() {
  const skin = '#C98D63'
  const skinShade = '#B27650'
  const hair = '#151312'

  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Illustrated avatar of Yashas" className="avatar">
      <defs>
        <clipPath id="av-clip">
          <circle cx="200" cy="200" r="200" />
        </clipPath>
        <radialGradient id="av-bg" cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor="#FFF9E6" />
          <stop offset="1" stopColor="#FFE7A3" />
        </radialGradient>
        <linearGradient id="av-orange" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC21A" />
          <stop offset="1" stopColor="#F07A00" />
        </linearGradient>
      </defs>

      <g clipPath="url(#av-clip)">
        <rect width="400" height="400" fill="url(#av-bg)" />
        {/* soft code glyphs in the background */}
        <text x="52" y="120" fontFamily="JetBrains Mono, monospace" fontSize="30" fontWeight="700" fill="#F5C64A" opacity=".55">{'</>'}</text>
        <text x="300" y="96" fontFamily="JetBrains Mono, monospace" fontSize="26" fontWeight="700" fill="#F5C64A" opacity=".55">{'{ }'}</text>

        <g transform="translate(-44 -2) scale(1.22)">
        {/* neck */}
        <path d="M172 232 h56 v58 c-10 14 -46 14 -56 0 z" fill={skinShade} />

        <g transform="translate(0 -14)">
        {/* hoodie body */}
        <path d="M30 420 C36 330 96 296 160 284 L200 318 L240 284 C304 296 364 330 370 420 Z" fill="#141414" />
        {/* hood collar */}
        <path d="M146 284 C150 330 250 330 254 284 C240 300 160 300 146 284 Z" fill="#1F1F1F" />
        <path d="M152 282 C170 318 230 318 248 282" fill="none" stroke="#2A2A2A" strokeWidth="6" strokeLinecap="round" />

        {/* drawstrings */}
        <path d="M184 312 C182 340 186 360 184 388" stroke="#0C0C0C" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M216 312 C218 340 214 360 216 388" stroke="#0C0C0C" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* lanyard */}
        <path d="M166 290 L194 410" stroke="#0A0A0A" strokeWidth="13" />
        <path d="M234 290 L206 410" stroke="#0A0A0A" strokeWidth="13" />
        <text x="0" y="0" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7.5" fontWeight="800" fill="#fff" letterSpacing="1" transform="translate(173 318) rotate(76)">OSSC CLUB</text>
        <text x="0" y="0" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7.5" fontWeight="800" fill="#fff" letterSpacing="1" transform="translate(230 312) rotate(104)">OSSC CLUB</text>
        <circle cx="171" cy="306" r="2.4" fill="#F59E0B" />
        <circle cx="229" cy="306" r="2.4" fill="#F59E0B" />
        <circle cx="185" cy="372" r="2.4" fill="#F59E0B" />
        <circle cx="215" cy="372" r="2.4" fill="#F59E0B" />

        {/* chest logo */}
        <g transform="translate(296 352)">
          <circle r="22" fill="none" stroke="url(#av-orange)" strokeWidth="3.5" />
          <ellipse cx="0" cy="4" rx="9" ry="12" fill="#F4F1EA" />
          <ellipse cx="0" cy="-8" rx="7" ry="7" fill="#F4F1EA" />
          <ellipse cx="0" cy="6" rx="5.5" ry="8" fill="#141414" opacity=".15" />
          <circle cx="-2.4" cy="-9" r="1.2" fill="#141414" />
          <circle cx="2.4" cy="-9" r="1.2" fill="#141414" />
          <path d="M-2.5 -5 L2.5 -5 L0 -2.5 Z" fill="#F59E0B" />
          <text x="-19" y="-4" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700" fill="#F59E0B">{'</'}</text>
          <text x="12" y="-4" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700" fill="#F59E0B">{'>'}</text>
        </g>

        </g>

        {/* ears */}
        <ellipse cx="139" cy="178" rx="11" ry="19" fill={skinShade} />
        <ellipse cx="261" cy="178" rx="11" ry="19" fill={skinShade} />

        {/* face */}
        <path d="M140 160 C140 110 166 96 200 96 C234 96 260 110 260 160 C260 212 236 252 200 254 C164 252 140 212 140 160 Z" fill={skin} />

        {/* hair: thick, messy, swept up */}
        <path
          d="M134 176 C124 130 134 92 164 74 C170 62 188 54 206 58 C222 50 246 56 256 70 C276 82 284 108 276 134 C274 150 270 166 264 178
             C262 156 258 140 250 128 C244 134 232 132 224 126 C214 134 196 132 186 124 C176 130 162 128 156 122 C148 136 142 156 134 176 Z"
          fill={hair}
        />
        <path d="M168 70 C172 52 190 44 200 46 C196 54 198 60 206 58 C212 44 236 44 242 54 C232 54 230 60 236 64 C252 58 270 70 272 86" fill={hair} />
        <path d="M150 92 C142 80 146 66 156 60 C156 70 160 76 168 78 Z" fill={hair} />

        {/* eyebrows */}
        <path d="M156 150 C166 142 180 142 190 148" stroke={hair} strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M210 148 C220 142 234 142 244 150" stroke={hair} strokeWidth="6" strokeLinecap="round" fill="none" />

        {/* eyes */}
        <ellipse cx="174" cy="166" rx="10" ry="6.5" fill="#FBF7F0" />
        <ellipse cx="226" cy="166" rx="10" ry="6.5" fill="#FBF7F0" />
        <circle cx="174" cy="166" r="5" fill="#3B2315" />
        <circle cx="226" cy="166" r="5" fill="#3B2315" />
        <circle cx="175.5" cy="164.5" r="1.5" fill="#fff" />
        <circle cx="227.5" cy="164.5" r="1.5" fill="#fff" />
        <path d="M163 161 C170 156 180 156 185 161" stroke="#2A1A10" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M215 161 C220 156 230 156 237 161" stroke="#2A1A10" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* nose */}
        <path d="M200 172 C198 186 192 196 190 202 C196 208 204 208 210 202" stroke={skinShade} strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* mustache */}
        <path d="M178 216 C186 206 196 208 200 212 C204 208 214 206 222 216 C214 214 206 214 200 216 C194 214 186 214 178 216 Z" fill="#1E1714" />
        {/* lips */}
        <path d="M186 222 C194 226 206 226 214 222 C208 230 192 230 186 222 Z" fill="#8F5745" />
        {/* goatee */}
        <path d="M184 236 C192 250 208 250 216 236 C212 244 206 246 200 246 C194 246 188 244 184 236 Z" fill="#1E1714" />
        </g>
      </g>
    </svg>
  )
}
