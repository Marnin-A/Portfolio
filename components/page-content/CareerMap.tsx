import { useId } from "react";
import styles from "./experience.module.css";

// Road centre points also anchor the interactive landmarks.
export const stops = [
  { site: "campus", x: 110, y: 650, name: "AFIT, Kaduna", work: "BSc Computer Science", id: "education" },
  { site: "studio", x: 452, y: 566, name: "EnoverLab Nigeria", work: "Prototyped an MVP with reusable UI", id: 5 },
  { site: "workshop", x: 155, y: 385, name: "Ihifix Technologies", work: "Built Next.js components", id: 4 },
  { site: "factory", x: 510, y: 159, name: "Kibo Inc.", work: "Automated workflows with Zapier", id: 3 },
  { site: "construction", x: 662, y: 404, name: "WhatBytes", work: "Intern · React migration to Vite", id: 2 },
  { site: "office", x: 985, y: 625, name: "WhatBytes", work: "Developer · FastAPI services", id: 1 },
  { site: "platform", x: 1090, y: 205, name: "NexDiscovery", work: "Automated testing and releases", id: 0 },
] as const;

const approach = [
  "",
  "H253 Q277 650 297 632 L350 582 Q368 566 391 566",
  "C554 566 537 498 475 463 L400 423 Q367 405 331 405 H227 Q199 405 169 391",
  "L95 360 C22 329 43 213 129 213 H324 Q350 213 370 196 L394 176 Q413 159 436 159",
  "H727 C806 159 819 229 746 253 L626 282 C534 305 570 404 645 404",
  "H779 Q811 404 830 429 L882 494 Q900 517 900 541 V567 Q900 625 960 625",
  "H1190 C1287 625 1342 571 1342 490 V452 Q1342 376 1265 376 H1138 C1024 376 994 309 1045 251",
];

const minorRoads = "M-10 78H332Q365 78 378 63L446 -5M-10 356H206Q234 356 250 333L277 294Q289 276 316 276H509Q561 276 561 219V-5M-10 523H197Q239 523 263 502L434 353Q455 334 480 334H520M272 -5V160Q272 183 248 183H-10M323 770V620Q323 591 347 579L547 467Q571 452 574 426V-5M728 -5V90Q728 119 755 133L887 200Q910 211 910 239V490M938 770V670Q938 644 915 625L864 579Q847 563 847 539V-5M997 -5V125Q997 152 1025 152H1410M1216 -5V412Q1216 453 1175 453H998M1410 280H1297Q1261 280 1261 313V527Q1261 560 1225 560H1077Q1043 560 1043 599V770M-10 702H620Q670 702 703 666L812 551M110 770V525Q110 499 144 499H530M417 770V650Q417 624 439 612L592 532Q616 520 641 520H1410M1310 770V674H1410";
const avenues = "M-10 449 H136 Q179 449 211 431L786 111Q838 83 894 83H1410M-10 131H164Q200 131 200 98V-5M197 770V569Q197 544 221 544H567Q592 544 617 531L987 321Q1030 297 1084 297H1410M433 -5V203Q433 239 467 239H741Q776 239 776 275V770M1134 -5V407Q1134 443 1096 443H964Q934 443 934 413V-5M-10 601H525Q557 601 588 620L692 680Q718 696 749 696H1410";

export default function CareerMap() {
  const prefix = useId();
  const blocks = `${prefix}-blocks`;
  const hatch = `${prefix}-hatch`;
  const route = stops.map(({ x, y }, i) => i ? `${approach[i]} L${x} ${y}` : `M${x} ${y}`);
  const road = `M${stops[1].x} ${stops[1].y} ${route.slice(2).join(" ")}`;
  return (
    <svg className={styles.plan} viewBox="0 0 1400 760" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <pattern id={hatch} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(37)">
          <path d="M0 0V5" stroke="currentColor" strokeWidth="2" />
        </pattern>
        <pattern id={blocks} width="368" height="254" patternUnits="userSpaceOnUse">
          <g stroke="currentColor" strokeWidth="1.1">
            <rect x="5" y="5" width="136" height="110" rx="8" />
            <rect x="5" y="125" width="136" height="124" rx="10" />
            <rect x="152" y="5" width="211" height="54" rx="6" />
            <path d="M5 60H141M73 5V115M5 177H67Q84 177 84 196V249M141 205H111Q100 205 100 192V125M152 230V77Q152 69 161 69H353Q363 69 363 80V239Q363 249 353 249H171Q152 249 152 230Z" />
            <path d="M152 135H289Q304 135 304 150V249M164 248V161Q164 149 177 149H279Q290 149 290 160V249M152 102H363M317 102V249M152 31H363M226 149V249M164 196H290M317 170H363" />
            {Array.from({length:9}, (_,i) => <path key={i} d={`M${17+i*14} 5V60 M${13+i*15} 60V115 M${165+i*22} 5V59 M${165+i*22} 69V102 M${162+i*17} 102V135 M${175+i*13} 150V196 M${175+i*13} 196V248`} />)}
            <path d="M18 125V177M34 125V177M52 125V177M69 125V177M5 194H84M5 211H84M5 228H84M100 141H141M100 160H141M100 177H141M104 205V249M122 205V249M317 126H363M317 149H363M317 190H363M317 210H363M317 229H363" />
          </g>
        </pattern>
      </defs>
      <g className={styles.streets}>
        <rect width="1400" height="760" fill={`url(#${blocks})`} opacity=".52" />
        <path d="M6 0H142V116H6ZM885 11H969V60H885ZM463 265H541V355H463ZM1080 550H1208V675H1080ZM550 632H612V735H550ZM1260 195H1363V285H1260Z" fill={`url(#${hatch})`} stroke="currentColor" />
        {[minorRoads, avenues].map((d,i) => (
          <g key={i} strokeLinejoin="round">
            <path d={d} stroke="currentColor" strokeWidth={i ? 11 : 7} />
            <path d={d} stroke="var(--paper)" strokeWidth={i ? 8 : 5} />
          </g>
        ))}
        <path d="M-10 733Q177 710 328 701C525 690 556 654 682 587S799 433 933 382C1039 342 1002 197 1098 105Q1167 42 1324 -18" stroke="currentColor" strokeWidth="35" />
        <path d="M-10 733Q177 710 328 701C525 690 556 654 682 587S799 433 933 382C1039 342 1002 197 1098 105Q1167 42 1324 -18" stroke="var(--paper)" strokeWidth="31" />
      </g>
      <g className={styles.road} strokeLinejoin="round" strokeLinecap="round">
        <path d={route.join(" ")} stroke="var(--shade)" strokeWidth="19" />
        <path d={route.slice(0, 2).join(" ")} stroke="currentColor" strokeWidth="4" strokeDasharray="7 10" />
        <path d={road} stroke="currentColor" strokeWidth="10" />
        <path d={road} stroke="var(--paper)" strokeWidth="6" />
        <path d="m-6 -6 7 6-7 6" transform="translate(453 451) rotate(-152)" stroke="white" strokeWidth="4" />
        <path d="m-6 -6 7 6-7 6" transform="translate(301 213)" stroke="white" strokeWidth="4" />
        <path d="m-6 -6 7 6-7 6" transform="translate(693 266) rotate(162)" stroke="white" strokeWidth="4" />
        <path d="m-6 -6 7 6-7 6" transform="translate(858 464) rotate(52)" stroke="white" strokeWidth="4" />
        <path d="m-6 -6 7 6-7 6" transform="translate(1196 376) rotate(180)" stroke="white" strokeWidth="4" />
      </g>
    </svg>
  );
}
