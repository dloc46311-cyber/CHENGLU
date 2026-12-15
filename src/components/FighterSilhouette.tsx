import React from 'react';
import { FighterJet } from '../data/fighters';

interface FighterSilhouetteProps {
  silhouetteId: FighterJet['silhouetteId'];
  className?: string;
  showGridCallouts?: boolean;
  lengthM?: number;
  wingspanM?: number;
  accentColor?: string;
}

/**
 * Custom top-down planform SVG silhouettes for each fighter aircraft.
 * ViewBox: 0 0 240 240 (Aircraft nose pointing UP at y=16, tail at y=224).
 */
export const FighterSilhouette: React.FC<FighterSilhouetteProps> = ({
  silhouetteId,
  className = 'w-full h-full',
  showGridCallouts = false,
  lengthM,
  wingspanM,
  accentColor = '#1e3a8a',
}) => {
  const renderPlanform = () => {
    switch (silhouetteId) {
      case 'f22':
        // F-22A Raptor: Wide chined nose, clipped diamond trapezoidal wings, canted twin tails, twin flat nozzles
        return (
          <g>
            {/* Main diamond airframe */}
            <path
              d="M120 14 L129 36 L136 58 L142 74 L208 134 L208 156 L154 164 L148 176 L176 202 L170 218 L138 212 L134 218 L124 218 L124 210 L116 210 L116 218 L106 218 L102 212 L70 218 L64 202 L92 176 L86 164 L32 156 L32 134 L98 74 L104 58 L111 36 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            {/* Canopy & Spine */}
            <ellipse cx="120" cy="54" rx="6.5" ry="18" fill="none" stroke="currentColor" strokeWidth="1.2" />
            {/* Canted twin tails */}
            <path d="M98 166 L82 212 M142 166 L158 212" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            {/* Wing panel lines */}
            <path d="M104 76 L104 166 M136 76 L136 166" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55" />
          </g>
        );

      case 'f35':
        // F-35A: Compact chined nose, DSI bumps, trapezoidal wing, twin tails, single large nozzle
        return (
          <g>
            <path
              d="M120 18 L130 42 L138 66 L142 82 L202 128 L202 152 L144 162 L142 178 L168 198 L164 214 L132 208 L128 220 L112 220 L108 208 L76 214 L72 198 L98 178 L96 162 L38 152 L38 128 L98 82 L102 66 L110 42 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <ellipse cx="120" cy="58" rx="6.5" ry="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
            {/* Single nozzle ring */}
            <path d="M111 214 L129 214" stroke="currentColor" strokeWidth="2" />
            {/* Twin tails */}
            <path d="M99 170 L84 212 M141 170 L156 212" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M105 84 L105 162 M135 84 L135 162" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55" />
          </g>
        );

      case 'su57':
        // Su-57: Wide flattened blended wing-body, LEVCONs ahead of main trapezoidal wing, wide spaced nacelles, stinger
        return (
          <g>
            <path
              d="M120 14 L128 40 L134 62 L148 76 L152 94 L208 136 L206 160 L156 164 L152 178 L180 202 L174 218 L146 212 L142 220 L128 220 L126 208 L120 222 L114 208 L112 220 L98 220 L94 212 L66 218 L60 202 L88 178 L84 164 L34 160 L32 136 L88 94 L92 76 L106 62 L112 40 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <ellipse cx="120" cy="54" rx="6" ry="17" fill="none" stroke="currentColor" strokeWidth="1.2" />
            {/* LEVCON pivot line */}
            <path d="M92 94 L104 98 M148 94 L136 98" stroke="currentColor" strokeWidth="1.2" />
            {/* Twin outward tails */}
            <path d="M96 170 L78 210 M144 170 L162 210" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            {/* Central weapons bay spine */}
            <rect x="111" y="96" width="18" height="84" fill="none" stroke="currentColor" strokeWidth="0.85" strokeDasharray="3 3" opacity="0.55" />
          </g>
        );

      case 'j20':
        // J-20: Very long fuselage, prominent forward canards, cropped delta main wings, canted twin tails + ventral fins
        return (
          <g>
            <path
              d="M120 10 L128 36 L133 56 L166 76 L162 92 L138 88 L142 114 L202 162 L198 184 L144 186 L140 218 L126 218 L123 206 L117 206 L114 218 L100 218 L96 186 L42 184 L38 162 L98 114 L102 88 L78 92 L74 76 L107 56 L112 36 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <ellipse cx="120" cy="48" rx="5.5" ry="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
            {/* Twin canted tails */}
            <path d="M102 178 L86 216 M138 178 L154 216" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M108 90 L108 186 M132 90 L132 186" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55" />
          </g>
        );

      case 'rafale':
        // Rafale: Close-coupled canards, sweeping compound delta wing, single fin, tight twin engines
        return (
          <g>
            <path
              d="M120 18 L128 48 L134 72 L162 84 L158 100 L136 98 L200 164 L196 186 L136 184 L132 216 L122 216 L120 208 L118 216 L108 216 L104 184 L44 186 L40 164 L104 98 L82 100 L78 84 L106 72 L112 48 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <ellipse cx="120" cy="58" rx="5.5" ry="15" fill="none" stroke="currentColor" strokeWidth="1.2" />
            {/* Single central vertical fin */}
            <path d="M120 144 L120 218" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            {/* Wingtip missile rails */}
            <path d="M40 160 L40 190 M200 160 L200 190" stroke="currentColor" strokeWidth="1.6" />
          </g>
        );

      case 'typhoon':
        // Eurofighter Typhoon: Long-coupled canards near nose, pure cropped delta wing, single vertical fin
        return (
          <g>
            <path
              d="M120 16 L128 40 L164 56 L160 72 L132 68 L134 104 L202 166 L200 186 L134 188 L132 218 L122 218 L120 210 L118 218 L108 218 L106 188 L40 186 L38 166 L106 104 L108 68 L80 72 L76 56 L112 40 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <ellipse cx="120" cy="64" rx="5.5" ry="15" fill="none" stroke="currentColor" strokeWidth="1.2" />
            {/* Single vertical tail */}
            <path d="M120 142 L120 218" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            {/* Wingtip EW pods */}
            <path d="M38 162 L38 192 M202 162 L202 192" stroke="currentColor" strokeWidth="1.6" />
          </g>
        );

      case 'su35':
        // Su-35S Flanker-E: Long swan-neck nose, sweeping LERX, swept wings, tailbooms, twin parallel tails, long stinger
        return (
          <g>
            <path
              d="M120 12 L127 42 L134 68 L142 88 L208 148 L206 168 L152 164 L152 178 L182 204 L176 218 L146 210 L144 218 L130 218 L126 196 L120 226 L114 196 L110 218 L96 218 L94 210 L64 218 L58 204 L88 178 L88 164 L34 168 L32 148 L98 88 L106 68 L113 42 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <ellipse cx="120" cy="50" rx="5.5" ry="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
            {/* Parallel vertical tails */}
            <path d="M98 168 L98 214 M142 168 L142 214" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            {/* Wingtip ECM pods */}
            <path d="M32 144 L32 174 M208 144 L208 174" stroke="currentColor" strokeWidth="1.6" />
          </g>
        );

      case 'gripen':
        // JAS 39E Gripen: Slender single-engine delta-canard, compact wingspan
        return (
          <g>
            <path
              d="M120 18 L127 46 L132 72 L158 84 L154 100 L134 98 L182 162 L178 184 L132 184 L128 218 L112 218 L108 184 L62 184 L58 162 L106 98 L86 100 L82 84 L108 72 L113 46 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <ellipse cx="120" cy="58" rx="5" ry="15" fill="none" stroke="currentColor" strokeWidth="1.2" />
            {/* Single fin */}
            <path d="M120 144 L120 218" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            {/* Wingtip rails */}
            <path d="M58 158 L58 188 M182 158 L182 188" stroke="currentColor" strokeWidth="1.5" />
          </g>
        );

      case 'kf21':
        // KF-21 Boramae: Chined nose, trapezoidal wing, twin outward canted tails, twin round nozzles
        return (
          <g>
            <path
              d="M120 16 L129 40 L136 66 L140 82 L202 134 L200 154 L144 162 L142 178 L170 202 L166 216 L134 210 L132 218 L122 218 L120 210 L118 218 L108 218 L106 210 L74 216 L70 202 L98 178 L96 162 L40 154 L38 134 L100 82 L104 66 L111 40 Z"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <ellipse cx="120" cy="56" rx="5.8" ry="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M100 168 L84 212 M140 168 L156 212" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M106 84 L106 162 M134 84 L134 162" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      style={{ color: accentColor }}
      role="img"
      aria-label="Sơ đồ hình chiếu bằng kiểu dáng khí động học máy bay"
    >
      {showGridCallouts && (
        <g stroke="#64748b" strokeWidth="0.7" opacity="0.6">
          {/* Centerline axis */}
          <line x1="120" y1="6" x2="120" y2="234" strokeDasharray="4 4" />
          {/* Wingspan axis */}
          <line x1="20" y1="150" x2="220" y2="150" strokeDasharray="4 4" />
          {/* Length dimension bar on left */}
          {lengthM && (
            <g>
              <line x1="16" y1="14" x2="16" y2="220" stroke="#1e3a8a" strokeWidth="0.9" />
              <line x1="12" y1="14" x2="20" y2="14" stroke="#1e3a8a" strokeWidth="0.9" />
              <line x1="12" y1="220" x2="20" y2="220" stroke="#1e3a8a" strokeWidth="0.9" />
              <text
                x="11"
                y="120"
                fill="#1e3a8a"
                stroke="none"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                textAnchor="middle"
                transform="rotate(-90 11 120)"
              >
                {`Dài ${lengthM.toFixed(2)} m`}
              </text>
            </g>
          )}
          {/* Wingspan dimension bar at bottom */}
          {wingspanM && (
            <g>
              <line x1="34" y1="230" x2="206" y2="230" stroke="#1e3a8a" strokeWidth="0.9" />
              <line x1="34" y1="226" x2="34" y2="234" stroke="#1e3a8a" strokeWidth="0.9" />
              <line x1="206" y1="226" x2="206" y2="234" stroke="#1e3a8a" strokeWidth="0.9" />
              <text
                x="120"
                y="238"
                fill="#1e3a8a"
                stroke="none"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                textAnchor="middle"
              >
                {`Sải cánh ${wingspanM.toFixed(2)} m`}
              </text>
            </g>
          )}
        </g>
      )}
      {renderPlanform()}
    </svg>
  );
};
