/* eslint-disable react/prop-types */
// Looping illustrations for the service cards, all on a 480 x 300 canvas.
const T = { fontSize: 14, fontWeight: 600, fill: "#1D1D1F" };
const S = { fontSize: 12, fill: "#62626A" };
const box = { fill: "#fff", stroke: "#DCE5F2" };
const Tick = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="10" fill="#0A62F0" />
    <path d="M-4 0 L-1 3.5 L4.5 -3" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Agents = () => (
  <>
    <path className="flow" d="M150 150 H206 M274 150 C310 150 296 66 332 66 M274 150 H332 M274 150 C310 150 296 234 332 234" stroke="#0A62F0" strokeWidth="2" fill="none" />
    <rect x="24" y="118" width="126" height="64" rx="16" {...box} />
    <text x="42" y="146" {...T}>New request</text>
    <text x="42" y="165" {...S}>From your inbox</text>
    <rect x="206" y="116" width="68" height="68" rx="22" fill="#0A62F0" />
    <text x="240" y="157" textAnchor="middle" fontSize="22" fontWeight="600" fill="#fff">AI</text>
    {[["Record updated", 66, "0s"], ["Reply drafted", 150, "0.8s"], ["Meeting booked", 234, "1.6s"]].map(([label, y, d]) => (
      <g key={label} className="turn" style={{ "--d": d }}>
        <rect x="332" y={y - 24} width="134" height="48" rx="14" {...box} />
        <text x="346" y={y + 5} fontSize="12.5" fontWeight="600" fill="#1D1D1F">{label}</text>
        <Tick x={466} y={y - 22} />
      </g>
    ))}
  </>
);

const Evals = () => (
  <>
    <rect x="50" y="28" width="380" height="244" rx="20" {...box} />
    <text x="76" y="64" {...T}>Same test, three models</text>
    {[["Model A", 142, "0s"], ["Model B", 236, "0.6s"], ["Model C", 98, "1.2s"]].map(([name, width, d], i) => (
      <g key={name} transform={`translate(0 ${i * 58})`}>
        {i === 1 && <rect x="62" y="84" width="356" height="50" rx="14" fill="#E3EFFF" />}
        <text x="76" y="114" fontSize="13.5" fontWeight="600" fill="#1D1D1F">{name}</text>
        <rect x="144" y="103" width="236" height="12" rx="6" fill={i === 1 ? "#fff" : "#F4F7FC"} />
        <rect className="turn" style={{ "--d": d }} x="144" y="103" width={width} height="12" rx="6" fill={i === 1 ? "#0A62F0" : "#8CC4FF"} />
        {i === 1 && <Tick x={400} y={109} />}
      </g>
    ))}
  </>
);

const Rag = () => (
  <>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${36 + i * 20} ${40 + i * 18})`}>
        <rect width="150" height="178" rx="14" {...box} />
        {[28, 48, 68, 88, 108, 128, 148].map((y, k) => (
          <rect key={y} x="18" y={y} width={[104, 114, 82, 110, 96, 114, 60][k]} height="7" rx="3.5" fill="#E3E8F0" />
        ))}
        {i === 2 && <rect className="turn" x="13" y="82" width="124" height="38" rx="8" fill="#8CC4FF" fillOpacity="0.55" />}
      </g>
    ))}
    <path className="flow" d="M214 178 C246 178 238 130 268 130" stroke="#0A62F0" strokeWidth="2" fill="none" />
    <rect x="268" y="66" width="188" height="150" rx="18" {...box} />
    <text x="286" y="98" {...T}>How long is the warranty?</text>
    <g className="turn" style={{ "--d": "0.7s" }}>
      <text x="286" y="130" fontSize="13.5" fill="#1D1D1F">Two years from delivery,</text>
      <text x="286" y="150" fontSize="13.5" fill="#1D1D1F">parts included.</text>
      <rect x="286" y="170" width="116" height="28" rx="14" fill="#E3EFFF" />
      <text x="300" y="189" fontSize="12.5" fontWeight="600" fill="#0846B4">Source: page 4</text>
    </g>
  </>
);

const Vision = () => (
  <>
    <clipPath id="photo"><rect x="60" y="28" width="360" height="244" rx="20" /></clipPath>
    <g clipPath="url(#photo)">
      <rect x="60" y="28" width="360" height="244" fill="#CFE5FF" />
      <circle cx="350" cy="84" r="26" fill="#FFD8BF" />
      <path d="M60 190 L150 104 L226 176 L286 128 L420 214 V272 H60Z" fill="#8CC4FF" />
      <path d="M60 214 Q240 178 420 226 V272 H60Z" fill="#3E8EF2" />
      <g fill="#1D3B70"><circle cx="164" cy="152" r="15" /><path d="M140 232 Q140 172 164 172 Q188 172 188 232Z" /></g>
      <g stroke="#1D1D1F" strokeWidth="5" fill="none"><circle cx="286" cy="222" r="21" /><circle cx="348" cy="222" r="21" /><path d="M286 222 L304 186 H338 L348 222 M304 186 L322 222 L338 186 M298 178 H312 M338 186 L334 172 H346" strokeWidth="4" strokeLinejoin="round" /></g>
      <g className="scan"><rect x="60" y="28" width="64" height="244" fill="#fff" fillOpacity="0.28" /><path d="M124 28 V272" stroke="#fff" strokeWidth="2.5" /></g>
    </g>
    {[["person", 130, 128, 68, 112, "0.3s"], ["bicycle", 256, 160, 122, 92, "1.1s"]].map(([name, x, y, w, h, d]) => (
      <g key={name} className="turn" style={{ "--d": d }}>
        <rect x={x} y={y} width={w} height={h} rx="8" fill="none" stroke="#F9683A" strokeWidth="3" />
        <rect x={x - 1.5} y={y - 27} width={name.length * 8 + 18} height="24" rx="8" fill="#F9683A" />
        <text x={x + 8} y={y - 10} fontSize="13" fontWeight="600" fill="#1D1D1F">{name}</text>
      </g>
    ))}
  </>
);

const Ship = () => (
  <>
    <rect x="34" y="34" width="300" height="212" rx="18" {...box} />
    <path d="M34 66 H334" stroke="#DCE5F2" />
    {[54, 70, 86].map((x) => <circle key={x} cx={x} cy="50" r="4.5" fill="#D3DCEA" />)}
    <rect x="58" y="90" width="150" height="16" rx="8" fill="#1D1D1F" />
    <rect x="58" y="114" width="112" height="16" rx="8" fill="#1D1D1F" />
    <rect x="58" y="146" width="130" height="8" rx="4" fill="#E3E8F0" />
    <rect x="58" y="162" width="100" height="8" rx="4" fill="#E3E8F0" />
    <rect x="58" y="188" width="78" height="30" rx="15" fill="#0A62F0" />
    <g>
      <rect x="250" y="104" width="196" height="166" rx="20" {...box} />
      <path d="M250 142 V124 A20 20 0 0 1 270 104 H426 A20 20 0 0 1 446 124 V142Z" fill="#0A62F0" />
      <text x="270" y="129" fontSize="14" fontWeight="600" fill="#fff">Ask anything</text>
      <g className="turn"><rect x="318" y="156" width="112" height="30" rx="15" fill="#E3EFFF" /><text x="332" y="176" fontSize="12.5" fill="#0846B4">Is it in stock?</text></g>
      <g className="turn" style={{ "--d": "1s" }}><rect x="266" y="198" width="150" height="54" rx="16" fill="#F4F7FC" /><text x="280" y="220" fontSize="12.5" fill="#1D1D1F">Yes, in two colours.</text><text x="280" y="238" fontSize="12.5" fill="#1D1D1F">Want to see them?</text></g>
    </g>
  </>
);

const ART = { agents: Agents, evals: Evals, rag: Rag, vision: Vision, ship: Ship };

const ServiceArt = ({ id }) => {
  const Art = ART[id];
  return <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true"><Art /></svg>;
};

export default ServiceArt;
