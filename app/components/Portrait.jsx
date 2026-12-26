import { base } from '@/utils/profile'
// Match the edges of the original portrait in its 638 × 801 reference frame.
export default function Portrait() {
  return (
    <div className="art">
      <svg
        className="portrait"
        viewBox="0 0 620 555"
        role="img"
        aria-label="Peter Adel"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="person">
            <path d="M4 588Q4 546 32 500L49 468 77 425Q95 376 119 344Q133 315 163 299L163 287 168 282 162 281Q164 265 173 265L232 263 276 216Q286 207 294 234L300 214 296 196Q288 204 284 182Q278 139 293 150L294 143Q279 100 301 69Q318 36 351 35Q387 29 414 47Q438 55 434 77Q450 91 440 149Q456 136 448 173L440 194Q435 201 429 196L412 247Q423 248 434 284Q472 298 491 320Q515 354 517 412L519 431 514 437 510 486Q527 550 526 593L528 634 530 664 162 660 156 646 170 635 171 592 165 485 147 499 143 530 127 552 119 559 116 578 149 606 160 625 29 627Z" />
          </clipPath>
          <pattern id="dots" width="3" height="3" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r=".66" fill="#111" />
          </pattern>
          <pattern
            id="bluegrain"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.5" cy="1.5" r=".68" fill="white" />
          </pattern>
        </defs>
        <circle cx="325" cy="304" r="230" fill="#224cff" />
        <circle
          cx="325"
          cy="304"
          r="230"
          fill="url(#bluegrain)"
          opacity=".32"
        />
        <g transform="translate(-3 -21) scale(1.01)" clipPath="url(#person)">
          <image
            width="638"
            height="801"
            href={base + '/work/portrait.webp'}
            style={{ filter: 'grayscale(1) contrast(1.16) brightness(1.08)' }}
          />
          <rect width="638" height="801" fill="url(#dots)" opacity=".19" />
        </g>
        <g
          className="sketch"
          fill="none"
          stroke="#141517"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M181 90q-11-22-13-38m-10 56-35-28m19 54-43-7" />
          <path
            d="M520 145q23 2 29-38 1 39 26 39-22 2-29 38 0-35-26-39Z"
            fill="#fff"
          />
        </g>
        <path
          d="M514 203q14 0 18-23 0 23 15 24-12 1-18 24 0-23-15-25Z"
          fill="#141517"
        />
      </svg>
    </div>
  )
}
