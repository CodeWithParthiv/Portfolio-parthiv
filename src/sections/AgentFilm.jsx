/* eslint-disable react/prop-types */
import { gsap, useMotion } from "../motion";
import Bot from "../components/Bot";

// A scroll-driven film. The agent flies along one path through a wide drawing while the
// camera follows, then pulls back to show the whole journey.
const WORLD = { w: 6000, h: 1500 };
const PATH =
  "M300 760 C520 760 560 900 800 900 S1180 620 1500 620 S2060 700 2300 720 S2900 1010 3300 900 S3900 560 4260 640 S4900 900 5250 800";

const CAPTIONS = [
  { until: 0.17, title: "A customer asks", text: "The message arrives on a Sunday night." },
  { until: 0.37, title: "The agent makes a plan", text: "It works out what it needs to know first." },
  { until: 0.59, title: "It uses your tools", text: "Orders, couriers and calendars, each with limited access." },
  { until: 0.86, title: "It checks itself", text: "A wrong date is caught before anyone reads it." },
  { until: 1.01, title: "The customer gets an answer", text: "And your team sees every step it took." },
];

const clamp = gsap.utils.clamp(0, 1);
const FLIGHT = [0.1, 0.8]; // part of the scroll in which the agent flies
const PULL = [0.82, 0.95]; // part in which the camera pulls back

const animate = (root) => {
  const $ = (s) => root.querySelector(s);
  const svg = $("[data-svg]");
  const camera = $("[data-camera]");
  const bot = $("[data-bot]");
  const trail = $("[data-trail]");
  const frame = $("[data-frame]");
  const end = $("[data-end]");
  const captions = [...root.querySelectorAll("[data-caption]")];
  const props = [...root.querySelectorAll("[data-at]")].map((el) => ({ el, at: +el.dataset.at }));
  const strike = $("[data-strike]");
  const length = trail.getTotalLength();
  trail.style.strokeDasharray = length;
  const ease = gsap.parseEase("power2.inOut");
  const lerp = gsap.utils.interpolate;

  const render = (p) => {
    const { clientWidth: vw, clientHeight: vh } = svg;
    if (!vw) return;
    const flight = clamp((p - FLIGHT[0]) / (FLIGHT[1] - FLIGHT[0]));
    const pull = ease(clamp((p - PULL[0]) / (PULL[1] - PULL[0])));
    const at = trail.getPointAtLength(length * flight);
    const ahead = trail.getPointAtLength(Math.min(length, length * flight + 40));

    // Screen pixels per drawing unit while following, then for the closing shot.
    // Phones are too narrow for the whole journey, so there the film ends on the answer.
    const phone = vw < 700;
    const close = vh / 1250;
    const far = phone ? close * 0.8 : (vw * 0.76) / 5700;
    const zoom = lerp(close, far, pull);
    const lead = phone ? 90 + 135 * clamp(1 - flight / 0.1) + 180 * clamp((flight - 0.85) / 0.15) : 130;
    const cx = lerp(at.x + lead, phone ? 5450 : 3030, pull);
    const cy = lerp(at.y * 0.15 + 545, phone ? 600 : 640, pull);
    camera.setAttribute("transform", `translate(${vw / 2 - cx * zoom} ${vh * lerp(0.5, 0.4, pull) - cy * zoom}) scale(${zoom})`);

    const tilt = clamp((ahead.y - at.y + 40) / 80) * 24 - 12;
    bot.setAttribute("transform", `translate(${at.x} ${at.y - 20}) rotate(${flight < 1 ? tilt : 0}) scale(${lerp(1.15, phone ? 1.15 : 2, pull)})`);
    trail.style.strokeDashoffset = length * (1 - flight);

    props.forEach(({ el, at: from }) => {
      const t = ease(clamp((flight - from) / 0.045));
      el.style.opacity = t;
      el.style.transform = `translateY(${(1 - t) * 40}px)`;
    });
    strike.style.transform = `scaleX(${clamp((flight - 0.71) / 0.04)})`;

    // The window opens to full screen, then closes again
    const inset = 1 - ease(clamp(p / 0.08)) + ease(clamp((p - 0.88) / 0.1));
    frame.style.clipPath = `inset(${inset * 9}% ${inset * (vw < 700 ? 4 : 9)}% ${inset * 6}% round ${inset * 28}px)`;

    const now = CAPTIONS.findIndex(({ until }) => flight < until);
    captions.forEach((el, i) => {
      const on = i === now && p > 0.05 && pull < 0.1;
      el.style.opacity = on ? 1 : 0;
      el.style.transform = on ? "none" : "translateY(16px)";
    });
    end.style.opacity = clamp((pull - 0.6) / 0.4);
    end.style.visibility = pull > 0.6 ? "visible" : "hidden";
  };

  const state = { p: 0 };
  gsap.to(state, {
    p: 1,
    ease: "none",
    onUpdate: () => render(state.p),
    scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6, onRefresh: () => render(state.p) },
  });
  render(0);
};

const card = { fill: "#fff", stroke: "#D5E1F2", strokeWidth: 2 };
const big = { fontSize: 34, fontWeight: 600, fill: "#1D1D1F", letterSpacing: "-0.6" };
const small = { fontSize: 25, fill: "#62626A" };

const Tick = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="21" fill="#0A62F0" />
    <path d="M-8 0 L-2 7 L9 -6" stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Phone = ({ x, y, children }) => (
  <g transform={`translate(${x} ${y}) scale(0.85)`}>
    <rect width="440" height="800" rx="66" fill="#1D1D1F" />
    <rect x="14" y="14" width="412" height="772" rx="54" fill="#F7FAFF" />
    <rect x="160" y="32" width="120" height="30" rx="15" fill="#1D1D1F" />
    <text x="220" y="122" textAnchor="middle" fontSize="28" fontWeight="600" fill="#1D1D1F">Your shop</text>
    <path d="M14 150 H426" stroke="#DFE7F2" strokeWidth="2" />
    {children}
  </g>
);

const Tool = ({ at, x, y, name, result }) => (
  <g data-at={at}>
    <rect x={x} y={y} width="430" height="130" rx="30" {...card} />
    <text x={x + 38} y={y + 57} {...big}>{name}</text>
    <text x={x + 38} y={y + 95} {...small}>{result}</text>
    <Tick x={x + 384} y={y + 65} />
  </g>
);

const World = ({ id }) => (
  <>
    <path d={PATH} stroke="#A9CBF5" strokeWidth="5" strokeDasharray="4 18" strokeLinecap="round" fill="none" />
    <path data-trail d={PATH} stroke="#0A62F0" strokeWidth="7" strokeLinecap="round" fill="none" />

    {/* 1. the question */}
    <Phone x={420} y={150}>
      <g data-at="-0.1">
        <rect x="80" y="196" width="322" height="172" rx="34" fill="#0A62F0" />
        <text x="112" y="250" fontSize="30" fill="#fff">Can you move my</text>
        <text x="112" y="292" fontSize="30" fill="#fff">delivery to Friday?</text>
        <text x="112" y="334" fontSize="30" fill="#fff">I am away Thursday.</text>
      </g>
      <text data-at="0.05" x="80" y="430" {...small}>Assistant is on it</text>
    </Phone>

    {/* 2. the plan */}
    <circle cx="1620" cy="600" r="420" fill="#D5E8FF" fillOpacity="0.55" />
    <circle cx="1620" cy="600" r="290" fill="#fff" fillOpacity="0.55" />
    {[["Find the order", 310, 0.17], ["Ask the courier", 790, 0.21], ["Reply in writing", 925, 0.25]].map(([label, y, at], i) => (
      <g key={label} data-at={at}>
        <rect x={1530 + i * 40} y={y} width="450" height="112" rx="30" {...card} />
        <circle cx={1592 + i * 40} cy={y + 56} r="25" fill="#E3EFFF" />
        <text x={1592 + i * 40} y={y + 66} textAnchor="middle" fontSize="28" fontWeight="600" fill="#0846B4">{i + 1}</text>
        <text x={1638 + i * 40} y={y + 68} {...big}>{label}</text>
      </g>
    ))}

    {/* 3. the tools */}
    <g data-at="0.38">
      <path className="flow" d="M2420 735 C2580 735 2500 235 2700 235 M2420 735 C2580 735 2520 395 2700 395 M2420 735 C2580 735 2560 555 2700 555" stroke="#0A62F0" strokeWidth="4" fill="none" />
    </g>
    <Tool at="0.41" x={2700} y={170} name="Orders" result="1 parcel, arriving Thursday" />
    <Tool at="0.45" x={2700} y={330} name="Courier" result="Friday, 10 to 12 is free" />
    <Tool at="0.49" x={2700} y={490} name="Calendar" result="Delivery moved" />

    {/* 4. the check */}
    <g data-at="0.61">
      <rect x="3800" y="190" width="720" height="250" rx="40" {...card} />
      <text x="3850" y="256" {...small}>First draft</text>
      <text x="3850" y="322" fontSize="40" fontWeight="600" fill="#1D1D1F">Your order arrives Thursday.</text>
      <g data-strike style={{ transformBox: "fill-box", transformOrigin: "left" }}><path d="M3846 309 H4356" stroke="#F9683A" strokeWidth="8" strokeLinecap="round" /></g>
      <text x="3850" y="390" fontSize="27" fill="#B5400F">Does not match the calendar</text>
    </g>
    <g data-at="0.75">
      <rect x="4580" y="190" width="700" height="220" rx="40" fill="#1D1D1F" />
      <text x="4630" y="258" fontSize="25" fill="#B9C6DA">Checked reply</text>
      <text x="4630" y="322" fontSize="40" fontWeight="600" fill="#fff">Friday, between 10 and 12.</text>
      <Tick x={5210} y={250} />
    </g>

    {/* 5. the answer */}
    <Phone x={5390} y={230}>
      <g>
        <rect x="80" y="196" width="322" height="172" rx="34" fill="#0A62F0" />
        <text x="112" y="250" fontSize="30" fill="#fff">Can you move my</text>
        <text x="112" y="292" fontSize="30" fill="#fff">delivery to Friday?</text>
        <text x="112" y="334" fontSize="30" fill="#fff">I am away Thursday.</text>
      </g>
      <g data-at="0.88">
        <rect x="38" y="398" width="338" height="172" rx="34" fill="#E3EFFF" />
        <text x="70" y="452" fontSize="30" fill="#1D1D1F">Done. It arrives on</text>
        <text x="70" y="494" fontSize="30" fill="#1D1D1F">Friday, between</text>
        <text x="70" y="536" fontSize="30" fill="#1D1D1F">10 and 12.</text>
      </g>
    </Phone>
    <g data-bot transform="translate(300 740) scale(1.15)"><Bot id={id} /></g>
  </>
);

const AgentFilm = () => {
  const root = useMotion(animate);

  return (
    <section ref={root} aria-label="How an AI agent handles one request" className="relative h-[620vh] motion-reduce:h-auto">
      <div className="sticky top-0 h-[100svh] overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <div data-frame className="absolute inset-0 bg-[linear-gradient(120deg,#CFE4FF_0%,#EAF3FF_45%,#FFE9DC_100%)] motion-reduce:static">
          {/* Without motion there is no camera, so the whole drawing is shown at once */}
          <svg data-svg className="h-full w-full motion-reduce:hidden" aria-hidden="true">
            <g data-camera><World id="film-bot" /></g>
          </svg>
          <svg viewBox={`0 0 ${WORLD.w} ${WORLD.h}`} className="hidden w-full motion-reduce:block" aria-hidden="true"><World id="still-bot" /></svg>
        </div>
        <ol className="motion-reduce:wrap motion-reduce:grid motion-reduce:gap-6 motion-reduce:py-12">
          {CAPTIONS.map(({ title, text }) => (
            <li
              key={title}
              data-caption
              className="rounded-3xl bg-ink px-6 py-5 text-white transition duration-300 motion-safe:absolute motion-safe:bottom-8 motion-safe:left-5 motion-safe:right-5 motion-safe:opacity-0 motion-safe:sm:left-10 motion-safe:sm:right-auto motion-safe:sm:max-w-sm"
            >
              <h2 className="text-2xl md:text-3xl">{title}</h2>
              <p className="mt-2 text-white/75">{text}</p>
            </li>
          ))}
        </ol>
        <div data-end className="invisible absolute inset-x-5 bottom-[13%] text-center opacity-0 motion-reduce:hidden">
          <h2 className="text-[clamp(2rem,4.4vw,3.75rem)]">One request, handled end to end.</h2>
          <a href="#projects" className="btn-dark mt-6">See what I have built</a>
        </div>
      </div>
    </section>
  );
};

export default AgentFilm;
