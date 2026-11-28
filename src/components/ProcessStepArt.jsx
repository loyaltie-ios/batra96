import '../sections/process-art.css';

const STEP_LABELS = ['01', '02', '03', '04', '05', '06'];

export default function ProcessStepArt({ step }) {
  const num = STEP_LABELS[step] || '01';

  return (
    <div className="process-step-art" aria-hidden="true">
      <span className="process-step-num">{num}</span>

      {step === 0 && (
        /* 01 — Знакомство и материалы: план, рендер и бриф собираются вместе */
        <svg className="process-step-svg" viewBox="0 0 240 92" fill="none">
          <g className="psa-float-a">
            <rect x="44" y="24" width="58" height="44" rx="9" fill="#ffffff" stroke="#d9e3f0" strokeWidth="1.2" />
            <path d="M54 38h20v18H54zM74 38h18v10H74zM74 48h18v8H74z" stroke="#9db2cc" strokeWidth="1.1" />
          </g>
          <g className="psa-float-b">
            <rect x="138" y="20" width="58" height="44" rx="9" fill="#ffffff" stroke="#d9e3f0" strokeWidth="1.2" />
            <path d="M148 52l11-12 9 8 7-6 11 10" stroke="#2c6bed" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="155" cy="32" r="3" fill="#2c6bed" fillOpacity="0.35" />
          </g>
          <g className="psa-float-c">
            <rect x="86" y="16" width="68" height="54" rx="11" fill="#ffffff" stroke="#2c6bed" strokeOpacity="0.4" strokeWidth="1.3" />
            <rect x="96" y="27" width="26" height="5" rx="2.5" fill="#2c6bed" fillOpacity="0.75" />
            <rect x="96" y="38" width="46" height="4" rx="2" fill="#dce4ef" />
            <rect x="96" y="47" width="36" height="4" rx="2" fill="#e8edf5" />
            <circle cx="141" cy="29.5" r="3.5" fill="#2c6bed" fillOpacity="0.2" />
            <circle cx="141" cy="29.5" r="1.5" fill="#2c6bed" />
          </g>
        </svg>
      )}

      {step === 1 && (
        /* 02 — Прототип и тексты: каркас страницы с живыми блоками */
        <svg className="process-step-svg" viewBox="0 0 240 92" fill="none">
          <rect x="48" y="12" width="144" height="68" rx="12" fill="#ffffff" stroke="#d9e3f0" strokeWidth="1.2" />
          <line x1="48" y1="26" x2="192" y2="26" stroke="#edf1f7" strokeWidth="1.2" />
          <circle cx="59" cy="19" r="2" fill="#cbd5e4" />
          <circle cx="67" cy="19" r="2" fill="#cbd5e4" />
          <circle cx="75" cy="19" r="2" fill="#cbd5e4" />

          <g className="psa-wire-1">
            <rect x="59" y="34" width="54" height="7" rx="3.5" fill="#001c2e" fillOpacity="0.16" />
            <rect x="59" y="45" width="44" height="4.5" rx="2.25" fill="#d4deec" />
            <rect x="59" y="53" width="34" height="4.5" rx="2.25" fill="#e4ebf4" />
          </g>

          <g className="psa-wire-2">
            <rect x="59" y="63" width="38" height="10" rx="5" fill="#2c6bed" fillOpacity="0.82" />
          </g>

          <g className="psa-wire-3">
            <rect x="124" y="34" width="56" height="39" rx="7" fill="#f2f6fc" stroke="#2c6bed" strokeOpacity="0.3" strokeWidth="1.1" strokeDasharray="3 3" />
            <path d="M138 59l9-10 7 6 6-5 8 9" stroke="#2c6bed" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      )}

      {step === 2 && (
        /* 03 — Визуальное направление: веер палитры и типографики */
        <svg className="process-step-svg" viewBox="0 0 240 92" fill="none">
          <g className="psa-fan-left">
            <rect x="64" y="20" width="48" height="54" rx="10" fill="#eef3fb" stroke="#cddbf2" strokeWidth="1.2" />
            <circle cx="88" cy="39" r="10" fill="#2c6bed" fillOpacity="0.22" />
            <rect x="74" y="56" width="28" height="4" rx="2" fill="#b7c9e6" />
          </g>
          <g className="psa-fan-right">
            <rect x="128" y="20" width="48" height="54" rx="10" fill="#0d2236" fillOpacity="0.9" />
            <circle cx="152" cy="39" r="9" fill="#2c6bed" />
            <rect x="139" y="56" width="26" height="4" rx="2" fill="#ffffff" fillOpacity="0.35" />
          </g>
          <g className="psa-float-c">
            <rect x="93" y="13" width="54" height="62" rx="11" fill="#ffffff" stroke="#2c6bed" strokeOpacity="0.35" strokeWidth="1.3" />
            <text x="120" y="45" textAnchor="middle" fill="#001c2e" fontSize="21" fontWeight="600" fontFamily="'TikTok Sans', sans-serif">Aa</text>
            <rect x="104" y="55" width="14" height="8" rx="4" fill="#2c6bed" />
            <rect x="122" y="55" width="14" height="8" rx="4" fill="#dce6f7" />
          </g>
        </svg>
      )}

      {step === 3 && (
        /* 04 — Дизайн сайта: ПК + планшет + телефон с бегущим фокусом */
        <svg className="process-step-svg" viewBox="0 0 240 92" fill="none">
          {/* Desktop */}
          <rect x="44" y="18" width="84" height="56" rx="9" fill="#ffffff" stroke="#d5e0ee" strokeWidth="1.2" />
          <rect x="52" y="26" width="68" height="22" rx="5" fill="#f1f5fb" />
          <rect x="52" y="53" width="30" height="13" rx="4" fill="#e8eef7" />
          <rect x="86" y="53" width="34" height="13" rx="4" fill="#2c6bed" fillOpacity="0.16" />

          {/* Tablet */}
          <rect x="136" y="24" width="34" height="50" rx="7" fill="#ffffff" stroke="#2c6bed" strokeOpacity="0.4" strokeWidth="1.2" />
          <rect x="142" y="31" width="22" height="16" rx="4" fill="#2c6bed" fillOpacity="0.14" />
          <rect x="142" y="51" width="22" height="16" rx="4" fill="#f1f5fb" />

          {/* Phone */}
          <rect x="178" y="32" width="20" height="42" rx="6" fill="#ffffff" stroke="#d5e0ee" strokeWidth="1.2" />
          <rect x="182" y="38" width="12" height="14" rx="3" fill="#2c6bed" fillOpacity="0.72" />
          <rect x="182" y="55" width="12" height="12" rx="3" fill="#edf2f9" />

          {/* Gliding blue highlight beam */}
          <rect className="psa-scan" x="48" y="15" width="28" height="62" rx="8" fill="#2c6bed" fillOpacity="0.08" stroke="#2c6bed" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      )}

      {step === 4 && (
        /* 05 — Сборка и подключения: узел сайта + живые потоки к CRM/метрикам */
        <svg className="process-step-svg" viewBox="0 0 240 92" fill="none">
          <path className="psa-flow" d="M88 46 H150" stroke="#2c6bed" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
          <path className="psa-flow" d="M120 46 C128 46 130 25 148 25" stroke="#2c6bed" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
          <path className="psa-flow" d="M120 46 C128 46 130 67 148 67" stroke="#2c6bed" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />

          {/* Left core node */}
          <g className="psa-node-pulse">
            <rect x="48" y="28" width="44" height="36" rx="10" fill="#ffffff" stroke="#2c6bed" strokeOpacity="0.45" strokeWidth="1.3" />
            <path d="M64 41l-5 5 5 5M76 41l5 5-5 5M72 39l-4 14" stroke="#2c6bed" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Right service pills */}
          <rect x="148" y="16" width="44" height="18" rx="9" fill="#ffffff" stroke="#d5e0ee" strokeWidth="1.1" />
          <text x="170" y="28" textAnchor="middle" fill="#435466" fontSize="8" fontWeight="500" fontFamily="'JetBrains Mono', monospace">CRM</text>

          <rect x="148" y="37" width="44" height="18" rx="9" fill="#2c6bed" fillOpacity="0.1" stroke="#2c6bed" strokeOpacity="0.35" strokeWidth="1.1" />
          <text x="170" y="49" textAnchor="middle" fill="#2c6bed" fontSize="8" fontWeight="500" fontFamily="'JetBrains Mono', monospace">SSL</text>

          <rect x="148" y="58" width="44" height="18" rx="9" fill="#ffffff" stroke="#d5e0ee" strokeWidth="1.1" />
          <text x="170" y="70" textAnchor="middle" fill="#435466" fontSize="8" fontWeight="500" fontFamily="'JetBrains Mono', monospace">API</text>
        </svg>
      )}

      {step === 5 && (
        /* 06 — Проверка и публикация: радар запуска и галочка готовности */
        <svg className="process-step-svg" viewBox="0 0 240 92" fill="none">
          <circle className="psa-ring-1" cx="120" cy="46" r="22" stroke="#2c6bed" strokeOpacity="0.32" strokeWidth="1.2" />
          <circle className="psa-ring-2" cx="120" cy="46" r="22" stroke="#2c6bed" strokeOpacity="0.28" strokeWidth="1.2" />
          <circle className="psa-ring-3" cx="120" cy="46" r="22" stroke="#2c6bed" strokeOpacity="0.24" strokeWidth="1.2" />

          <circle cx="120" cy="46" r="19" fill="#ffffff" stroke="#2c6bed" strokeOpacity="0.38" strokeWidth="1.4" />
          <circle cx="120" cy="46" r="13" fill="#2c6bed" fillOpacity="0.12" />
          <path d="M114.5 46.2l3.8 3.8 7.5-7.8" stroke="#2c6bed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="150" y="37" width="38" height="18" rx="9" fill="#ffffff" stroke="#d5e0ee" strokeWidth="1.1" />
          <circle cx="160" cy="46" r="2.5" fill="#16a34a" />
          <text x="175" y="49" textAnchor="middle" fill="#001c2e" fontSize="7.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">LIVE</text>
        </svg>
      )}
    </div>
  );
}

export function ProcessSupportArt() {
  return (
    <div className="process-support-art" aria-hidden="true">
      <svg viewBox="0 0 112 76" fill="none">
        {/* Soft architectural grid halo */}
        <circle cx="56" cy="38" r="32" fill="#2c6bed" fillOpacity="0.06" />
        <circle cx="56" cy="38" r="24" stroke="#2c6bed" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 3" />

        {/* Main layered project card with continuous growth bars */}
        <g className="psa-sup-orbit">
          <rect x="26" y="18" width="60" height="40" rx="11" fill="#ffffff" stroke="#d5e0ee" strokeWidth="1.2" />
          <rect x="34" y="25" width="22" height="4" rx="2" fill="#001c2e" fillOpacity="0.16" />

          {/* Rising evolution bars */}
          <rect className="psa-sup-bar-1" x="35" y="39" width="7" height="11" rx="3.5" fill="#dce6f7" />
          <rect className="psa-sup-bar-2" x="46" y="35" width="7" height="15" rx="3.5" fill="#9bbaf5" />
          <rect className="psa-sup-bar-3" x="57" y="30" width="7" height="20" rx="3.5" fill="#2c6bed" />

          {/* Live status indicator */}
          <circle className="psa-sup-dot" cx="75" cy="27" r="4" fill="#16a34a" fillOpacity="0.2" />
          <circle cx="75" cy="27" r="2" fill="#16a34a" />

          {/* Subtle curved arrow signifying ongoing support */}
          <path d="M69 47c4.2 0 7.5-3.3 7.5-7.5" stroke="#2c6bed" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M74 41.5l2.5-2.5 2.5 2.5" stroke="#2c6bed" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
