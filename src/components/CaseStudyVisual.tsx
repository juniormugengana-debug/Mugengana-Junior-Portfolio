import React from 'react';

interface CaseStudyVisualProps {
  projectId: string;
}

export const CaseStudyVisual: React.FC<CaseStudyVisualProps> = ({ projectId }) => {
  if (projectId === 'buyer-persona-nike') {
    return (
      <svg
        viewBox="0 0 420 210"
        className="w-full h-auto rounded-lg border border-white/12 bg-[#161714]"
        role="img"
        aria-label="Buyer persona analytical framework diagram"
      >
        <rect width="420" height="210" fill="#161714" rx="8" />
        {/* Concentric audience focus rings */}
        <circle cx="115" cy="105" r="68" fill="none" stroke="rgba(239,247,168,0.16)" strokeWidth="1" />
        <circle cx="115" cy="105" r="46" fill="none" stroke="rgba(239,247,168,0.28)" strokeWidth="1" />
        <circle cx="115" cy="105" r="24" fill="rgba(239,247,168,0.14)" stroke="#eff7a8" strokeWidth="1.2" />
        <text x="115" y="109" textAnchor="middle" fill="#eff7a8" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CORE
        </text>

        {/* Connector lines to 3 insight pillars */}
        <line x1="162" y1="74" x2="215" y2="52" stroke="rgba(255,254,240,0.28)" strokeWidth="1" />
        <line x1="183" y1="105" x2="215" y2="105" stroke="rgba(255,254,240,0.28)" strokeWidth="1" />
        <line x1="162" y1="136" x2="215" y2="158" stroke="rgba(255,254,240,0.28)" strokeWidth="1" />

        {/* Insight boxes */}
        <rect x="215" y="34" width="176" height="36" rx="4" fill="#1f211c" stroke="rgba(255,254,240,0.16)" />
        <text x="227" y="50" fill="#eff7a8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">01 DEMOGRAPHICS</text>
        <text x="227" y="63" fill="#d8d9cc" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Active lifestyle &amp; context</text>

        <rect x="215" y="87" width="176" height="36" rx="4" fill="#1f211c" stroke="rgba(255,254,240,0.16)" />
        <text x="227" y="103" fill="#eff7a8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">02 PSYCHOGRAPHICS</text>
        <text x="227" y="116" fill="#d8d9cc" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Goals, values &amp; motivation</text>

        <rect x="215" y="140" width="176" height="36" rx="4" fill="#1f211c" stroke="rgba(255,254,240,0.16)" />
        <text x="227" y="156" fill="#eff7a8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">03 BUYING BEHAVIOR</text>
        <text x="227" y="169" fill="#d8d9cc" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Triggers &amp; channel habits</text>
      </svg>
    );
  }

  if (projectId === 'digital-marketing-strategy') {
    return (
      <svg
        viewBox="0 0 420 210"
        className="w-full h-auto rounded-lg border border-white/12 bg-[#161714]"
        role="img"
        aria-label="Three-stage customer journey map diagram"
      >
        <rect width="420" height="210" fill="#161714" rx="8" />
        {/* Stage 1 */}
        <rect x="26" y="42" width="108" height="126" rx="6" fill="#1f211c" stroke="rgba(255,254,240,0.16)" />
        <text x="40" y="68" fill="#eff7a8" fontSize="10" fontFamily="JetBrains Mono, monospace">STAGE 01</text>
        <text x="40" y="88" fill="#fffef0" fontSize="13" fontFamily="Fraunces, Georgia, serif">Awareness</text>
        <line x1="40" y1="102" x2="120" y2="102" stroke="rgba(255,254,240,0.12)" />
        <text x="40" y="121" fill="#c9cabb" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Social &amp; search</text>
        <text x="40" y="136" fill="#c9cabb" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">discovery</text>

        {/* Arrow 1 */}
        <line x1="138" y1="105" x2="152" y2="105" stroke="#eff7a8" strokeWidth="1.2" />

        {/* Stage 2 */}
        <rect x="156" y="42" width="108" height="126" rx="6" fill="#1f211c" stroke="rgba(239,247,168,0.4)" />
        <text x="170" y="68" fill="#eff7a8" fontSize="10" fontFamily="JetBrains Mono, monospace">STAGE 02</text>
        <text x="170" y="88" fill="#fffef0" fontSize="13" fontFamily="Fraunces, Georgia, serif">Consideration</text>
        <line x1="170" y1="102" x2="250" y2="102" stroke="rgba(255,254,240,0.12)" />
        <text x="170" y="121" fill="#c9cabb" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Helpful content</text>
        <text x="170" y="136" fill="#c9cabb" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">&amp; clarity</text>

        {/* Arrow 2 */}
        <line x1="268" y1="105" x2="282" y2="105" stroke="#eff7a8" strokeWidth="1.2" />

        {/* Stage 3 */}
        <rect x="286" y="42" width="108" height="126" rx="6" fill="#1f211c" stroke="rgba(255,254,240,0.16)" />
        <text x="300" y="68" fill="#eff7a8" fontSize="10" fontFamily="JetBrains Mono, monospace">STAGE 03</text>
        <text x="300" y="88" fill="#fffef0" fontSize="13" fontFamily="Fraunces, Georgia, serif">Conversion</text>
        <line x1="300" y1="102" x2="380" y2="102" stroke="rgba(255,254,240,0.12)" />
        <text x="300" y="121" fill="#c9cabb" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Clear next step</text>
        <text x="300" y="136" fill="#c9cabb" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">&amp; trust check</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-auto rounded-lg border border-white/12 bg-[#161714]"
      role="img"
      aria-label="Website usability structure and navigation evaluation diagram"
    >
      <rect width="420" height="210" fill="#161714" rx="8" />
      {/* Browser frame wireframe */}
      <rect x="34" y="28" width="352" height="154" rx="6" fill="#1b1d18" stroke="rgba(255,254,240,0.18)" />
      <line x1="34" y1="54" x2="386" y2="54" stroke="rgba(255,254,240,0.14)" />
      <circle cx="52" cy="41" r="3" fill="rgba(255,254,240,0.35)" />
      <circle cx="64" cy="41" r="3" fill="rgba(255,254,240,0.35)" />
      <circle cx="76" cy="41" r="3" fill="rgba(255,254,240,0.35)" />
      <rect x="260" y="36" width="110" height="10" rx="3" fill="rgba(239,247,168,0.22)" />

      {/* Content & task flow wireframes */}
      <rect x="52" y="72" width="160" height="18" rx="3" fill="rgba(255,254,240,0.12)" />
      <rect x="52" y="98" width="132" height="10" rx="2" fill="rgba(255,254,240,0.08)" />
      <rect x="52" y="114" width="112" height="10" rx="2" fill="rgba(255,254,240,0.08)" />
      <rect x="52" y="138" width="94" height="24" rx="12" fill="#eff7a8" />
      <text x="99" y="153" textAnchor="middle" fill="#11120f" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Task Action
      </text>

      {/* Evaluation callout column */}
      <rect x="238" y="72" width="128" height="90" rx="4" fill="#141512" stroke="rgba(239,247,168,0.35)" />
      <text x="250" y="92" fill="#eff7a8" fontSize="9" fontFamily="JetBrains Mono, monospace">UX CHECKLIST</text>
      <text x="250" y="112" fill="#d8d9cc" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">• Scannable hierarchy</text>
      <text x="250" y="129" fill="#d8d9cc" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">• Predictable nav labels</text>
      <text x="250" y="146" fill="#d8d9cc" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">• Friction-free task path</text>
    </svg>
  );
};
