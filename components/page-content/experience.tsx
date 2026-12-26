"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { experiences } from "@/lib/data";
import type { Experience } from "@/lib/types";
import styles from "./experience.module.css";

const careerRoute = [...experiences].reverse();
const education = {
  company: "Air Force Institute of Technology, Kaduna",
  role: "BSc Computer Science",
  dates: "2021–2024",
  description: ["CGPA: 4.40/5.00"],
};

function compactDates(dates: string) {
  return dates.replace(/February/g, "Feb").replace(" - ", " – ");
}

function Waypoint({
  experience,
  selected,
  onSelect,
}: {
  experience: Experience;
  selected: boolean;
  onSelect: () => void;
}) {
  const current = experience.id === experiences[0].id;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={styles.waypoint}
      data-selected={selected}
      data-current={current}
      aria-pressed={selected}
      aria-controls="career-stop-detail"
    >
      <span className={styles.marker} aria-hidden="true">
        <span className={styles.markerCore} />
      </span>
      <span className={styles.waypointLabel}>
        {current && <span className={styles.currentLabel}>Current role</span>}
        <span className={styles.company}>{experience.company}</span>
        <span className={styles.role}>{experience.role}</span>
        <span className={styles.dates}>{compactDates(experience.dates)}</span>
      </span>
    </button>
  );
}

export default function ExperienceContent() {
  const [selected, setSelected] = useState<number | "education">(experiences[0].id);
  const detailRef = useRef<HTMLElement>(null);
  const isEducation = selected === "education";
  const experience = experiences.find((item) => item.id === selected);
  const detail = experience ?? education;

  const selectStop = (id: number | "education") => {
    setSelected(id);
    if (window.matchMedia("(max-width: 1279px)").matches) {
      requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({
          block: "start",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      });
    }
  };

  const educationStop = (className: string) => (
    <button
      type="button"
      className={`${styles.educationStop} ${className}`}
      data-selected={isEducation}
      aria-pressed={isEducation}
      aria-controls="career-stop-detail"
      onClick={() => selectStop("education")}
    >
      <GraduationCap size={22} strokeWidth={1.5} aria-hidden="true" />
      <span>
        <span className={styles.educationTitle}>Education · AFIT</span>
        <span className={styles.dates}>BSc Computer Science · 2021–2024</span>
      </span>
    </button>
  );

  return (
    <div className="min-h-screen pt-24 pb-28 px-4 md:pl-32 md:pr-12 max-w-[100rem] mx-auto">
      <header className="mb-7 md:mb-10 border-b border-blue-200/30 pb-4">
        <h1 className="text-2xl md:text-4xl font-bold text-white tracking-widest uppercase">
          Career Blueprint
        </h1>
        <p className="mt-2 text-sm text-blue-100">
          Explore my engineering journey, one stop at a time.
        </p>
      </header>

      <div className={styles.layout}>
        <section id="career-route" className={styles.map} aria-labelledby="career-route-title">
          <div className={styles.mapHeader}>
            <h2 id="career-route-title">Professional experience</h2>
            <span className={styles.mapPeriod}>Mar 2023 – Present</span>
          </div>

          <div className={styles.mapSurface}>
            {/* Original schematic street blocks sit beneath the career route. */}
            <div className={styles.cityPlan} aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => <span key={i} />)}
            </div>

            {educationStop(styles.educationMobile)}

            <div className={styles.routeGrid}>
              <div className={styles.routeLine} aria-hidden="true" />
              <div className={styles.routeCenterline} aria-hidden="true" />
              <ChevronRight className={`${styles.direction} ${styles.directionOut}`} aria-hidden="true" size={16} />
              <ChevronLeft className={`${styles.direction} ${styles.directionBack}`} aria-hidden="true" size={16} />
              <div className={styles.educationBranch} aria-hidden="true" />
              {careerRoute.map((item, index) => (
                <div
                  key={item.id}
                  className={styles.routeCell}
                  data-row={index < 3 ? "top" : "bottom"}
                  style={{ gridArea: `${index < 3 ? 1 : 2} / ${index < 3 ? index + 1 : 6 - index}` }}
                >
                  <Waypoint
                    experience={item}
                    selected={selected === item.id}
                    onSelect={() => selectStop(item.id)}
                  />
                </div>
              ))}
              {educationStop(styles.educationDesktop)}
            </div>
          </div>

          <div className={styles.legend}>
            <span><i className={styles.legendRoute} aria-hidden="true" /> Career route</span>
            <span><i className={styles.legendBranch} aria-hidden="true" /> Education</span>
            <span><i className={styles.legendCurrent} aria-hidden="true" /> Current role</span>
          </div>
        </section>

        <section
          id="career-stop-detail"
          ref={detailRef}
          aria-labelledby="career-stop-title"
          className={styles.detail}
        >
          <div className={styles.detailHeader}>
            <span>{isEducation ? "Education" : experience?.id === experiences[0].id ? "Current role" : "Experience"}</span>
            <a href="#career-route" className={styles.backToRoute}>Back to route <ArrowDown className="rotate-180" size={14} aria-hidden="true" /></a>
          </div>
          <div className={styles.detailBody}>
            <div className="flex items-start gap-3">
              {isEducation ? (
                <div className={styles.detailIcon}><GraduationCap size={28} strokeWidth={1.5} aria-hidden="true" /></div>
              ) : experience && (
                <Image
                  src={experience.icon}
                  alt=""
                  width={44}
                  height={44}
                  className={styles.detailIcon}
                />
              )}
              <div className="min-w-0">
                <h2 id="career-stop-title" className="text-lg md:text-xl font-bold text-white leading-tight">{detail.company}</h2>
                <p className="mt-1.5 text-sm text-blue-100 font-semibold leading-snug">{detail.role}</p>
                <p className="mt-2 text-xs font-mono text-blue-100">{detail.dates}</p>
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-blue-200/35">
              {isEducation ? (
                <p className="text-sm leading-relaxed text-blue-50">{education.description[0]}</p>
              ) : (
                <ul className="space-y-3">
                  {detail.description.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-blue-50">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-sm border border-blue-100" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {experience?.website && (
              <Link
                href={experience.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-blue-200/70 px-3 py-2 text-xs font-mono text-blue-50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Company website <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
