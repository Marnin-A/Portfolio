/** Small architectural drawings on the same isometric footprint as the route markers. */
export type Site = "campus" | "studio" | "workshop" | "factory" | "construction" | "office" | "platform";

function Tower({ x, y, w, floors }: { x: number; y: number; w: number; floors: number }) {
  const height = floors * 8 + 5;
  const half = w / 2;
  return (
    <g transform={`translate(${x} ${y - height})`}>
      <path fill="var(--wall)" d={`M0 0l${-w} ${-half}v${height}l${w} ${half}Z`} />
      <path fill="var(--shade)" d={`M0 0l${w} ${-half}v${height}l${-w} ${half}Z`} />
      <path fill="var(--roof)" d={`M0 0l${w} ${-half}L0 ${-w}l${-w} ${half}Z`} />
      {Array.from({ length: floors }, (_, i) => (
        <g key={i} transform={`translate(0 ${5 + 8 * i})`} strokeWidth="2.6" strokeDasharray="3 2">
          <path d={`M-3 -1.5L${3 - w} ${1.5 - half}`} />
          <path opacity=".65" d={`M3 -1.5L${w - 3} ${1.5 - half}`} />
        </g>
      ))}
    </g>
  );
}

const drawings = {
  campus: (
    <>
      <path fill="var(--shade)" d="M18 65 57 47 102 64V86L64 105 18 84Z" />
      <path fill="var(--wall)" d="M18 65 64 85V105L18 84Z" />
      <path fill="var(--roof)" d="M15 63 53 45 104 62 65 83Z" />
      <path fill="var(--wall)" d="M15 63 39 54 65 83 15 68Z" />
      <path fill="var(--shade)" d="M39 54 76 36 104 62 65 83Z" />
      <path d="M19 65 38 59 56 76ZM13 86 64 109 105 89M15 90 64 112 104 93M39 54V23l15 4v10l-15-4" />
      {[22,32,42,52,61].map(x => <path key={x} strokeWidth="3.5" d={`M${x} ${69 + (x-18)*.39}v15`} />)}
      <path strokeWidth="4" strokeDasharray="4 5" d="M69 89 98 75M69 97 98 83" />
    </>
  ),
  studio: (
    <>
      <Tower x={72} y={96} w={29} floors={3} />
      <path fill="var(--wall)" d="M14 38 73 62V105L14 80Z" />
      <path fill="var(--roof)" d="M14 38 19 35 78 59 73 62ZM73 62 78 59V102L73 105Z" />
      <path d="M14 49 73 73M19 45l2 1m3 1 2 1m3 1 2 1" />
      <path fill="var(--shade)" d="M21 58 43 67V84L21 75Z" />
      <path d="M21 75 28 68 34 74 38 73 43 82M50 71l16 7m-16 0 12 5m-12 2 16 7" />
    </>
  ),
  workshop: (
    <>
      <Tower x={76} y={94} w={24} floors={5} />
      <Tower x={42} y={94} w={23} floors={2} />
      <path fill="var(--wall)" d="M29 40 84 63V104L29 80Z" />
      <path fill="var(--roof)" d="M29 40 35 37 90 60 84 63ZM84 63 90 60V101L84 104Z" />
      <path d="M29 50 84 73M34 46l4 2m3 1 3 1" />
      <path strokeWidth="2.6" d="m48 65-9 4 9 10m17-7 9 11-9 3m-5-20-7 19" />
    </>
  ),
  factory: (
    <>
      <path fill="var(--shade)" d="M65 68 68 26 78 29 80 71ZM83 70 86 40 96 43 98 77Z" />
      <path d="m68 32 10 3m-11 2 11 3m8 6 10 3m-11 2 11 3" />
      <path fill="var(--roof)" d="M15 83V54l17 18V60l17 18V66l17 18 36-17V86L66 105Z" />
      <path fill="var(--wall)" d="M15 54 51 37 68 55 32 72ZM32 60 68 43 85 61 49 78ZM49 66 85 49 102 67 66 84Z" />
      <path fill="var(--shade)" d="M66 84 102 67V86L66 105Z" />
      <path strokeWidth="5" strokeDasharray="5 4" d="M20 74 62 92M71 90 99 77" />
    </>
  ),
  construction: (
    <>
      <Tower x={49} y={104} w={27} floors={3} />
      <path fill="var(--shade)" d="M76 93V25h9v64Z" />
      <path d="M76 89 85 76 76 68 85 57 76 47 85 36 76 29M18 39 80 11 105 23M80 11V30M27 45V62q0 6 5 1" />
      <path fill="var(--roof)" d="M15 38 106 21V29L15 46Z" />
      <path d="m20 39 8 5 8-9 8 6 8-9 8 6 8-9 8 6 8-9 8 6 8-9" />
      <path fill="var(--wall)" d="M66 37 82 34V47L66 50Z" />
    </>
  ),
  office: (
    <>
      <Tower x={39} y={91} w={21} floors={4} />
      <Tower x={72} y={97} w={26} floors={7} />
      <Tower x={48} y={105} w={20} floors={2} />
      <path d="m60 15 12 6 12-6M72 21V7" />
    </>
  ),
  platform: (
    <>
      <Tower x={58} y={84} w={27} floors={6} />
      <Tower x={31} y={94} w={19} floors={3} />
      <Tower x={84} y={96} w={20} floors={4} />
      <Tower x={55} y={108} w={19} floors={2} />
      <path d="M58 16V4M50 12q-5-5 0-10m16 0q5 5 0 10M42 17Q34 9 40 2M76 2Q82 9 74 17" />
      <circle fill="currentColor" cx="58" cy="6" r="2" />
    </>
  ),
};

export default function CareerLandmark({ site }: { site: Site }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
      <path fill="var(--shade)" d="M3 86 60 58 117 86V91L60 119 3 91Z" />
      <path fill="var(--wall)" d="M3 86 60 58 117 86 60 114Z" />
      {drawings[site]}
    </svg>
  );
}
