'use client'

import { memo } from 'react'

export type DuoExpression =
  | 'curious'
  | 'delighted'
  | 'yummy'
  | 'satisfied'
  | 'excited'

interface FoodieDuoAvatarsProps {
  expression: DuoExpression
  compact?: boolean
}

function CharacterFace({
  expression,
  skinShadow,
}: {
  expression: DuoExpression
  skinShadow: string
}) {
  const blushOpacity =
    expression === 'excited' || expression === 'yummy' ? 0.72 : 0.48
  const pupilShift = expression === 'curious' ? 2.2 : 0.8

  return (
    <g>
      {/* Bold Rosy Cheeks */}
      <ellipse cx="33.5" cy="56" rx="5.5" ry="3" fill="#D95E6A" opacity={blushOpacity} />
      <ellipse cx="66.5" cy="56" rx="5.5" ry="3" fill="#D95E6A" opacity={blushOpacity} />

      {/* Cute Nose */}
      <path
        d="M49 49.5 Q51.5 52.5 49 53.8"
        fill="none"
        stroke={skinShadow}
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Eyes by Expression */}
      {expression === 'yummy' && (
        <g stroke="#240F2E" strokeWidth="2.8" strokeLinecap="round" fill="none">
          <path d="M32 47 Q38.5 39.5 44.5 47" />
          <path d="M55.5 47 Q61.5 39.5 68 47" />
        </g>
      )}

      {expression === 'satisfied' && (
        <g stroke="#240F2E" strokeWidth="2.7" strokeLinecap="round" fill="none">
          <path d="M32.5 45.5 Q38.5 51 44.5 45.5" />
          <path d="M55.5 45.5 Q61.5 51 67.5 45.5" />
        </g>
      )}

      {(expression === 'curious' ||
        expression === 'delighted' ||
        expression === 'excited') && (
        <g className="foodie-blink">
          {/* Left Eye */}
          <ellipse cx="38.5" cy="46" rx="5.5" ry="5.9" fill="#FFFFFF" stroke="#240F2E" strokeWidth="1.4" />
          <circle cx={38.8 + pupilShift} cy="46.2" r="4.1" fill="#321742" />
          <circle cx={38.8 + pupilShift} cy="46.5" r="2.1" fill="#14071C" />
          <circle cx={37.1 + pupilShift * 0.4} cy="44" r="1.5" fill="#FFFFFF" />
          {expression === 'excited' && (
            <circle cx="40.9" cy="48.5" r="0.95" fill="#FFFFFF" />
          )}

          {/* Right Eye */}
          <ellipse cx="61.5" cy="46" rx="5.5" ry="5.9" fill="#FFFFFF" stroke="#240F2E" strokeWidth="1.4" />
          <circle cx={61.8 + pupilShift} cy="46.2" r="4.1" fill="#321742" />
          <circle cx={61.8 + pupilShift} cy="46.5" r="2.1" fill="#14071C" />
          <circle cx={60.1 + pupilShift * 0.4} cy="44" r="1.5" fill="#FFFFFF" />
          {expression === 'excited' && (
            <circle cx="63.9" cy="48.5" r="0.95" fill="#FFFFFF" />
          )}
        </g>
      )}

      {/* Bold Eyebrows */}
      {expression === 'curious' && (
        <g stroke="#240F2E" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M32.5 37.5 Q38.5 34.5 44 37.5" />
          <path d="M56 34.2 Q61.5 30.5 67.5 35.5" />
        </g>
      )}
      {expression === 'delighted' && (
        <g stroke="#240F2E" strokeWidth="2.1" strokeLinecap="round" fill="none">
          <path d="M33 36.8 Q38.5 33.8 44 36.8" />
          <path d="M56 36.8 Q61.5 33.8 67 36.8" />
        </g>
      )}
      {(expression === 'yummy' || expression === 'satisfied') && (
        <g stroke="#240F2E" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M33.5 38.2 Q38.5 35.8 43.5 38.2" />
          <path d="M56.5 38.2 Q61.5 35.8 66.5 38.2" />
        </g>
      )}
      {expression === 'excited' && (
        <g stroke="#240F2E" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M32 35.5 Q38.5 30.8 44.5 35.5" />
          <path d="M55.5 35.5 Q61.5 30.8 68 35.5" />
        </g>
      )}

      {/* Expressive Mouths */}
      {expression === 'curious' && (
        <ellipse
          cx="50.5"
          cy="60.2"
          rx="3.4"
          ry="4.1"
          fill="#8C283B"
          stroke="#240F2E"
          strokeWidth="1.6"
        />
      )}
      {expression === 'delighted' && (
        <g>
          <path
            d="M41 58 Q50 67.5 59 58 Z"
            fill="#B83B4E"
            stroke="#240F2E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M44 59.3 H56" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {expression === 'yummy' && (
        <g>
          <path
            d="M42 58 Q50 64.5 58 58"
            fill="none"
            stroke="#240F2E"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M52 60.5 Q56 66.5 58.5 59.8"
            fill="#E05B70"
            stroke="#240F2E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      )}
      {expression === 'satisfied' && (
        <path
          d="M43 58.5 Q50 64.5 57 58.5"
          fill="none"
          stroke="#240F2E"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      )}
      {expression === 'excited' && (
        <g>
          <path
            d="M40 56.5 Q50 70.5 60 56.5 Z"
            fill="#B83B4E"
            stroke="#240F2E"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M43 58 H57" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
        </g>
      )}
    </g>
  )
}

function getPose(expression: DuoExpression, role: 'top' | 'bottom'): string {
  switch (expression) {
    case 'curious':
      return role === 'top'
        ? 'rotate(7deg) translate3d(4px, 0, 0)'
        : 'rotate(8deg) translate3d(5px, 1px, 0)'
    case 'delighted':
      return role === 'top'
        ? 'rotate(-3deg) translate3d(0, -2px, 0)'
        : 'rotate(3deg) translate3d(0, -2px, 0)'
    case 'yummy':
      return role === 'top'
        ? 'rotate(-6deg) translate3d(-1px, -2px, 0)'
        : 'rotate(4deg) translate3d(1px, -2px, 0)'
    case 'satisfied':
      return 'rotate(0deg) translate3d(0, 2px, 0)'
    case 'excited':
      return role === 'top'
        ? 'rotate(-5deg) translate3d(0, -6px, 0) scale(1.04)'
        : 'rotate(5deg) translate3d(0, -6px, 0) scale(1.04)'
  }
}

function FoodieDuoAvatars({ expression, compact = false }: FoodieDuoAvatarsProps) {
  return (
    <div
      className={`relative select-none ${
        compact
          ? 'w-[180px] h-[132px] flex-shrink-0'
          : 'w-full max-w-[300px] aspect-[220/172]'
      }`}
    >
      <svg
        viewBox="0 0 220 172"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label={`Rita and Sakshi reacting with a ${expression} expression`}
      >
        {/* Bold Lavender Backdrop Glow */}
        <ellipse cx="110" cy="126" rx="96" ry="38" fill="#C7A6DF" opacity="0.52" />

        {/* Dynamic Bold Doodles (Crown, Rays, Floating Mood Accent) */}
        <g transform="translate(0, 0)">
          <g className="foodie-float-slow">
            {/* Bold Gold Crown */}
            <path
              d="M34 20 L38 10 L44 17 L50 8 L54 19 Z"
              fill="#E5B94C"
              stroke="#8C6214"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Bold Deep Plum Accent Rays */}
            <g stroke="#46275C" strokeWidth="2.8" strokeLinecap="round">
              <line x1="112" y1="22" x2="120" y2="12" />
              <line x1="118" y1="30" x2="129" y2="26" />
              <line x1="117" y1="39" x2="127" y2="42" />
            </g>

            {/* Animated Mood Icon Top-Right */}
            <g transform="translate(168, 16)">
              <path
                d="M0 15 C0 6 10 0 21 0 C32 0 40 6 40 15 C40 23 32 29 21 29 C16 29 12 27.5 9 25 L2 30 L5 22 C2 20 0 17.5 0 15 Z"
                fill="#FFFFFF"
                stroke="#46275C"
                strokeWidth="2"
              />
              {expression === 'curious' && (
                <text
                  x="16.5"
                  y="20"
                  fontSize="16"
                  fontWeight="800"
                  fill="#46275C"
                  fontFamily="serif"
                >
                  ?
                </text>
              )}
              {(expression === 'delighted' || expression === 'satisfied') && (
                <path
                  d="M20 10.5 C20 8 15.5 6.5 14 9.5 C12.5 12.5 20 19.5 20 19.5 C20 19.5 27.5 12.5 26 9.5 C24.5 6.5 20 8 20 10.5 Z"
                  fill="#46275C"
                />
              )}
              {expression === 'yummy' && (
                <path
                  d="M20 10.5 C20 8 15.5 6.5 14 9.5 C12.5 12.5 20 19.5 20 19.5 C20 19.5 27.5 12.5 26 9.5 C24.5 6.5 20 8 20 10.5 Z"
                  fill="#D63B59"
                />
              )}
              {expression === 'excited' && (
                <path
                  d="M20 5.5 L22.6 12 L29 14.5 L22.6 17 L20 23.5 L17.4 17 L11 14.5 L17.4 12 Z"
                  fill="#C98D1E"
                />
              )}
            </g>
          </g>
        </g>

        {/* ── Character 1: Rita (Left — Bold Deep Plum Sweater & Spoon) ── */}
        {/* IMPORTANT: Outer <g> holds ONLY SVG translate; CSS animation runs on inner <g> so CSS transform never overrides translate! */}
        <g transform="translate(6, 18)">
          <g className="foodie-float-a">
            <g
              style={{
                transformBox: 'fill-box',
                transformOrigin: '50% 85%',
                transform: getPose(expression, 'top'),
                transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Dark Chocolate Wavy Hair Back */}
              <path
                d="M15 48 C12 18 29 4 52 4 C73 4 87 20 85 48 C89 69 86 97 75 107 L23 107 C12 97 9 69 15 48 Z"
                fill="#261217"
                stroke="#180A0D"
                strokeWidth="1.5"
              />
              {/* Bold Plum Sweater */}
              <path
                d="M21 124 C23 94 35 83 50 83 C65 83 77 94 79 124 Z"
                fill="#4E236E"
                stroke="#2D1142"
                strokeWidth="1.8"
              />
              {/* Subtle Sweater Highlight */}
              <path
                d="M36 91 Q50 100 64 91"
                fill="none"
                stroke="#7A44A3"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Neck */}
              <rect x="44" y="69" width="12" height="17" rx="6" fill="#DBA07D" />
              {/* Bold Gold Hoop Earrings */}
              <circle cx="23.5" cy="54" r="4.8" fill="none" stroke="#C98D1E" strokeWidth="2.5" />
              <circle cx="76.5" cy="54" r="4.8" fill="none" stroke="#C98D1E" strokeWidth="2.5" />
              {/* Face */}
              <rect
                x="24"
                y="18"
                width="52"
                height="55"
                rx="25"
                fill="#EBB28F"
                stroke="#3D1F28"
                strokeWidth="1.5"
              />
              {/* Side-Swept Dark Hair Bangs */}
              <path
                d="M23 40 C24 17 39 9 55 10 C71 11 78 23 77 40 C68 28 57 25 46 29 C35 33 28 36 23 40 Z"
                fill="#261217"
              />
              <path
                d="M33 22 Q48 16 62 21"
                fill="none"
                stroke="#4B2830"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              <CharacterFace expression={expression} skinShadow="#B67754" />

              {/* Left Resting / Waving Arm & Hand (Bright Contrasting Skin + Dark Outline) */}
              <g>
                <path
                  d="M27 95 Q16 104 23 114"
                  fill="none"
                  stroke="#3D1F28"
                  strokeWidth="9.2"
                  strokeLinecap="round"
                />
                <path
                  d="M27 95 Q16 104 23 114"
                  fill="none"
                  stroke="#F7CAA8"
                  strokeWidth="6.2"
                  strokeLinecap="round"
                />
                <circle
                  cx="24"
                  cy="115"
                  r="5.6"
                  fill="#F7CAA8"
                  stroke="#3D1F28"
                  strokeWidth="1.6"
                />
              </g>

              {/* Tasting Spoon + Visible Outlined Forearm & Hand */}
              <g className="foodie-spoon">
                <path
                  d="M72 96 Q86 83 77 70"
                  fill="none"
                  stroke="#3D1F28"
                  strokeWidth="9.2"
                  strokeLinecap="round"
                />
                <path
                  d="M72 96 Q86 83 77 70"
                  fill="none"
                  stroke="#F7CAA8"
                  strokeWidth="6.2"
                  strokeLinecap="round"
                />
                <line
                  x1="59"
                  y1="67"
                  x2="92"
                  y2="55"
                  stroke="#B87E14"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="94"
                  cy="54.5"
                  rx="6"
                  ry="3.5"
                  transform="rotate(-18 94 54.5)"
                  fill="#E5B94C"
                  stroke="#8C6214"
                  strokeWidth="1.2"
                />
                <circle
                  cx="76"
                  cy="70"
                  r="6.2"
                  fill="#F7CAA8"
                  stroke="#3D1F28"
                  strokeWidth="1.6"
                />
              </g>
            </g>
          </g>
        </g>

        {/* ── Character 2: Sakshi (Right — Bold Gold Sweater & Deep Plum Headband) ── */}
        {/* Outer <g> holds ONLY SVG translate; inner <g> runs CSS float animation */}
        <g transform="translate(110, 44)">
          <g className="foodie-float-b">
            <g
              style={{
                transformBox: 'fill-box',
                transformOrigin: '50% 85%',
                transform: getPose(expression, 'bottom'),
                transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Dark Espresso Hair Back */}
              <path
                d="M14 44 C12 18 29 5 50 5 C71 5 88 18 86 44 C89 67 87 93 76 103 L24 103 C13 93 11 67 14 44 Z"
                fill="#2B161A"
                stroke="#180A0D"
                strokeWidth="1.5"
              />
              {/* Bold Warm Gold Sweater with Deep Plum Collar */}
              <path
                d="M21 116 C23 90 35 79 50 79 C65 79 77 90 79 116 Z"
                fill="#D49A2A"
                stroke="#7A520D"
                strokeWidth="1.8"
              />
              <path
                d="M36 82 Q50 93 64 82"
                fill="none"
                stroke="#3D2050"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Neck */}
              <rect x="44" y="67" width="12" height="15" rx="6" fill="#E3AD8E" />
              {/* Face */}
              <rect
                x="24"
                y="18"
                width="52"
                height="53"
                rx="24.5"
                fill="#F3C5A8"
                stroke="#3D1F28"
                strokeWidth="1.5"
              />
              {/* Parted Wavy Hair */}
              <path
                d="M23 39 C24 18 37 9 50 9 C63 9 76 18 77 39 C68 27 57 25 50 28 C43 25 32 27 23 39 Z"
                fill="#2B161A"
              />
              {/* Deep Plum Headband */}
              <path
                d="M26 26 Q50 15 74 26"
                fill="none"
                stroke="#46275C"
                strokeWidth="4.2"
                strokeLinecap="round"
              />

              <CharacterFace expression={expression} skinShadow="#BD8162" />

              {/* Bold Reactive Hand Poses (Outlined Clearly Against Sweater & Hair) */}
              {expression === 'excited' ? (
                <g>
                  <path d="M26 94 Q15 79 20 65" fill="none" stroke="#3D1F28" strokeWidth="9.2" strokeLinecap="round" />
                  <path d="M26 94 Q15 79 20 65" fill="none" stroke="#F8D2B8" strokeWidth="6.2" strokeLinecap="round" />
                  <circle cx="20" cy="64" r="5" fill="#F8D2B8" stroke="#3D1F28" strokeWidth="1.6" />
                  <path d="M74 94 Q85 79 80 65" fill="none" stroke="#3D1F28" strokeWidth="9.2" strokeLinecap="round" />
                  <path d="M74 94 Q85 79 80 65" fill="none" stroke="#F8D2B8" strokeWidth="6.2" strokeLinecap="round" />
                  <circle cx="80" cy="64" r="5" fill="#F8D2B8" stroke="#3D1F28" strokeWidth="1.6" />
                </g>
              ) : expression === 'curious' ? (
                <g>
                  <path d="M68 92 Q73 77 60 70" fill="none" stroke="#3D1F28" strokeWidth="9.2" strokeLinecap="round" />
                  <path d="M68 92 Q73 77 60 70" fill="none" stroke="#F8D2B8" strokeWidth="6.2" strokeLinecap="round" />
                  <circle cx="59" cy="69" r="5.2" fill="#F8D2B8" stroke="#3D1F28" strokeWidth="1.6" />
                </g>
              ) : (
                <g>
                  <path d="M31 92 Q29 76 38 70" fill="none" stroke="#3D1F28" strokeWidth="9.2" strokeLinecap="round" />
                  <path d="M31 92 Q29 76 38 70" fill="none" stroke="#F8D2B8" strokeWidth="6.2" strokeLinecap="round" />
                  <circle cx="39" cy="69" r="5" fill="#F8D2B8" stroke="#3D1F28" strokeWidth="1.6" />
                  <path d="M69 92 Q71 76 62 70" fill="none" stroke="#3D1F28" strokeWidth="9.2" strokeLinecap="round" />
                  <path d="M69 92 Q71 76 62 70" fill="none" stroke="#F8D2B8" strokeWidth="6.2" strokeLinecap="round" />
                  <circle cx="61" cy="69" r="5" fill="#F8D2B8" stroke="#3D1F28" strokeWidth="1.6" />
                </g>
              )}
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}

export default memo(FoodieDuoAvatars)
