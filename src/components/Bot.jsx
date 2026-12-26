/* eslint-disable react/prop-types */
// The site's AI agent. Drawn around (0, 0), about 150 units tall, for use inside any <svg>.
const Bot = ({ id = "bot" }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-shell`} x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.6" stopColor="#E9F2FF" />
        <stop offset="1" stopColor="#B4D3FA" />
      </linearGradient>
      <linearGradient id={`${id}-visor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#22304F" />
        <stop offset="1" stopColor="#0C1428" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#5AA9FF" stopOpacity="0.75" />
        <stop offset="1" stopColor="#5AA9FF" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cy="84" rx="62" ry="17" fill={`url(#${id}-glow)`} />
    <g className="bob">
      <path d="M0 -62 V-80" stroke="#8FB6E8" strokeWidth="5" strokeLinecap="round" />
      <circle cy="-85" r="8" fill="#0A62F0" />
      <circle cy="-87" cx="-2.5" r="2.5" fill="#BFE0FF" />
      <rect x="-76" y="-28" width="16" height="36" rx="8" fill="#8FB6E8" />
      <rect x="60" y="-28" width="16" height="36" rx="8" fill="#8FB6E8" />
      <path d="M-34 46 H34 Q30 76 0 76 Q-30 76 -34 46Z" fill={`url(#${id}-shell)`} stroke="#A9C8F0" strokeWidth="1.5" />
      <circle cy="60" r="6" fill="#0A62F0" />
      <rect x="-66" y="-64" width="132" height="106" rx="46" fill={`url(#${id}-shell)`} stroke="#A9C8F0" strokeWidth="1.5" />
      <path d="M-44 -46 Q-30 -57 -6 -57" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
      <rect x="-51" y="-41" width="102" height="62" rx="29" fill={`url(#${id}-visor)`} />
      <g className="eyes" fill="#7CC4FF">
        <rect x="-28" y="-22" width="15" height="21" rx="7.5" />
        <rect x="13" y="-22" width="15" height="21" rx="7.5" />
      </g>
      <path d="M-9 7 Q0 14 9 7" stroke="#7CC4FF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M-38 -26 Q-32 -35 -20 -36" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  </g>
);

export default Bot;
