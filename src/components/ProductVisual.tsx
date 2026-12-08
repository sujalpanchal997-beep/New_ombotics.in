import { type ShopProduct } from '../data/nexobotData';
import { ResilientImage } from './ResilientImage';

interface ProductVisualProps {
  product: ShopProduct;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  if (product.svgSchematic === 'chassis') {
    return (
      <div className={`bg-[#F5F0E4] flex items-center justify-center p-6 ${className}`}>
        <svg viewBox="0 0 280 200" className="w-full h-full max-w-[230px]" aria-hidden="true">
          <rect x="45" y="42" width="190" height="116" rx="14" fill="#181715" stroke="#181715" strokeWidth="2" />
          <rect x="65" y="64" width="44" height="22" rx="3" fill="#FAF7F0" />
          <rect x="171" y="64" width="44" height="22" rx="3" fill="#FAF7F0" />
          <rect x="65" y="114" width="44" height="22" rx="3" fill="#FAF7F0" />
          <rect x="171" y="114" width="44" height="22" rx="3" fill="#FAF7F0" />
          <circle cx="140" cy="100" r="14" fill="#292524" stroke="#A8A29E" strokeWidth="1.5" />
          <circle cx="62" cy="54" r="3.5" fill="#A8A29E" />
          <circle cx="218" cy="54" r="3.5" fill="#A8A29E" />
          <circle cx="62" cy="146" r="3.5" fill="#A8A29E" />
          <circle cx="218" cy="146" r="3.5" fill="#A8A29E" />
          <text x="140" y="178" textAnchor="middle" fill="#5C574E" fontSize="10" fontFamily="monospace">
            2WD POWDER-COATED STEEL FRAME
          </text>
        </svg>
      </div>
    );
  }

  if (product.svgSchematic === 'wire-stripper') {
    return (
      <div className={`bg-[#F5F0E4] flex items-center justify-center p-6 ${className}`}>
        <svg viewBox="0 0 280 200" className="w-full h-full max-w-[230px]" aria-hidden="true">
          <path d="M55 140 L135 92 L160 55 L146 46 L118 82 L42 126 Z" fill="#1E3A8A" stroke="#172554" strokeWidth="1.5" />
          <path d="M55 58 L135 106 L160 144 L146 153 L118 117 L42 72 Z" fill="#1E3A8A" stroke="#172554" strokeWidth="1.5" />
          <path d="M148 92 L222 86 L222 100 L148 104 Z" fill="#57534E" stroke="#292524" strokeWidth="1.5" />
          <path d="M148 108 L222 114 L222 100 L148 96 Z" fill="#78716C" stroke="#292524" strokeWidth="1.5" />
          <circle cx="144" cy="99" r="7" fill="#181715" />
          <text x="140" y="178" textAnchor="middle" fill="#5C574E" fontSize="10" fontFamily="monospace">
            10–24 AWG PRECISION STRIPPER
          </text>
        </svg>
      </div>
    );
  }

  if (product.svgSchematic === 'ic-555') {
    return (
      <div className={`bg-[#F5F0E4] flex items-center justify-center p-6 ${className}`}>
        <svg viewBox="0 0 280 200" className="w-full h-full max-w-[230px]" aria-hidden="true">
          {[76, 108, 140, 172].map((x) => (
            <g key={x}>
              <rect x={x} y="46" width="12" height="16" rx="2" fill="#78716C" />
              <rect x={x} y="138" width="12" height="16" rx="2" fill="#78716C" />
            </g>
          ))}
          <rect x="64" y="62" width="152" height="76" rx="6" fill="#181715" stroke="#292524" strokeWidth="2" />
          <circle cx="80" cy="100" r="8" fill="#292524" />
          <text x="145" y="96" textAnchor="middle" fill="#FAF7F0" fontSize="14" fontWeight="bold" fontFamily="monospace">
            LM555CN
          </text>
          <text x="145" y="114" textAnchor="middle" fill="#D6D3D1" fontSize="9.5" fontFamily="monospace">
            8-PIN DIP TIMER IC
          </text>
          <text x="140" y="178" textAnchor="middle" fill="#5C574E" fontSize="10" fontFamily="monospace">
            PACK OF 5 · BREADBOARD READY
          </text>
        </svg>
      </div>
    );
  }

  if (product.svgSchematic === 'solar-tracker') {
    return (
      <div className={`bg-[#F5F0E4] flex items-center justify-center p-6 ${className}`}>
        <svg viewBox="0 0 280 200" className="w-full h-full max-w-[235px]" aria-hidden="true">
          <circle cx="222" cy="40" r="16" fill="#D97706" />
          <line x1="140" y1="126" x2="140" y2="168" stroke="#57534E" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="140" cy="170" rx="40" ry="8" fill="#44403C" />
          <g transform="translate(140, 112) rotate(-18)">
            <rect x="-72" y="-32" width="144" height="64" rx="4" fill="#FFFFFF" stroke="#181715" strokeWidth="1.5" />
            <rect x="-66" y="-26" width="132" height="52" rx="2" fill="#1E3A8A" />
            <g stroke="#93C5FD" strokeWidth="1" opacity="0.65">
              <line x1="-22" y1="-26" x2="-22" y2="26" />
              <line x1="22" y1="-26" x2="22" y2="26" />
              <line x1="-66" y1="0" x2="66" y2="0" />
            </g>
            <circle cx="-54" cy="-16" r="4" fill="#FDE68A" />
            <circle cx="54" cy="-16" r="4" fill="#FDE68A" />
          </g>
          <text x="140" y="192" textAnchor="middle" fill="#5C574E" fontSize="9.5" fontFamily="monospace">
            DUAL-AXIS LDR SUN TRACKER
          </text>
        </svg>
      </div>
    );
  }

  if (product.svgSchematic === 'solar-microgrid') {
    return (
      <div className={`bg-[#F5F0E4] flex items-center justify-center p-6 ${className}`}>
        <svg viewBox="0 0 280 200" className="w-full h-full max-w-[235px]" aria-hidden="true">
          <rect x="30" y="42" width="84" height="58" rx="4" fill="#1E3A8A" stroke="#181715" strokeWidth="1.5" />
          <line x1="58" y1="42" x2="58" y2="100" stroke="#93C5FD" strokeWidth="1" />
          <line x1="86" y1="42" x2="86" y2="100" stroke="#93C5FD" strokeWidth="1" />
          <path d="M114 71 L156 71" stroke="#181715" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x="156" y="40" width="94" height="72" rx="6" fill="#FFFFFF" stroke="#181715" strokeWidth="1.5" />
          <rect x="170" y="54" width="66" height="24" rx="2" fill="#181715" />
          <text x="203" y="70" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily="monospace">
            24.8V · 4.2A
          </text>
          <rect x="170" y="88" width="66" height="12" rx="2" fill="#1E3A8A" />
          <text x="140" y="168" textAnchor="middle" fill="#5C574E" fontSize="9.5" fontFamily="monospace">
            MPPT + ESP32 TELEMETRY NODE
          </text>
        </svg>
      </div>
    );
  }

  return (
    <ResilientImage
      src={product.image}
      alt={product.name}
      fallbackLabel={product.name}
      className={className}
    />
  );
}
