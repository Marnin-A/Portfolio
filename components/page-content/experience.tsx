"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { experiences } from "@/lib/data";
import CareerMap, { stops } from "./CareerMap";
import CareerLandmark from "./CareerLandmark";
import styles from "./experience.module.css";

const education = {
  company: "Air Force Institute of Technology, Kaduna",
  role: "BSc Computer Science",
  dates: "2021–2024",
  description: ["CGPA: 4.40/5.00"],
  website: "",
};

const bends = [
  "M0 0V11Q0 35 29 35H62Q100 35 100 61V100",
  "M0 0V14Q0 54 16 54H35C51 54 53 26 66 26H86Q100 26 100 61V100",
  "M0 0V9Q0 38 14 38H31C44 38 47 66 61 66H88Q100 66 100 91V100",
];

const route = stops.map(stop => {
  const detail = stop.id === "education" ? education : experiences.find(item => item.id === stop.id);
  if (!detail) throw new Error(`Missing experience for ${stop.name}`);
  return { ...stop, detail };
});

export default function ExperienceContent() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(route.length - 1);
  const { detail, site } = route[index];

  function openStop(position: number) {
    setIndex(position);
    dialog.current?.showModal();
  }

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <h1>Career Blueprint</h1>
        <p>Select a landmark to explore the work.</p>
      </header>

      <section className={styles.map} aria-label="Education and professional experience">
        <CareerMap />
        <ol className={styles.trail}>
          {route.map((stop, i) => (
            <li key={stop.id} className={styles.stop} data-site={stop.site} style={{
              "--x": `${stop.x / 14}%`,
              "--y": `${stop.y / 7.6}%`,
            } as CSSProperties}>
              {i < route.length - 1 && (
                <svg className={styles.bend} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
                  <path d={bends[i % bends.length]} stroke="currentColor" strokeWidth="6" vectorEffect="non-scaling-stroke" />
                  <path d={bends[i % bends.length]} stroke="var(--paper)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
              <button
                type="button"
                aria-haspopup="dialog"
                className={styles.landmark}
                data-current={i === route.length - 1}
                onClick={() => openStop(i)}
              >
                <span className={styles.building}><CareerLandmark site={stop.site} /></span>
                <span className={styles.pin} aria-hidden="true" />
                <span className={styles.annotation}>
                  <span className={styles.dates}>{stop.detail.dates.replaceAll("February", "Feb").replace(" - ", " – ")}</span>
                  <span className={styles.company}>{stop.name} <ArrowUpRight size={15} aria-hidden="true" /></span>
                  <span className={styles.work}>{stop.work}</span>
                  {stop.id !== "education" && <span className="sr-only">{stop.detail.role}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="stop-title"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <div className={styles.panel}>
          <button className={styles.close} type="button" aria-label="Close details" onClick={() => dialog.current?.close()}>
            <X size={21} aria-hidden="true" />
          </button>
          <div className={styles.summary} aria-live="polite">
            <CareerLandmark site={site} />
            <div>
              <span className={styles.dates}>{detail.dates}</span>
              <h2 id="stop-title">{detail.company}</h2>
              <p>{detail.role}</p>
            </div>
          </div>
          <div className={styles.description} key={site}>
            <ul>{detail.description.map(point => <li key={point}>{point}</li>)}</ul>
            {detail.website && (
              <a href={detail.website} target="_blank" rel="noopener noreferrer">
                Company website <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
          <div className={styles.controls}>
            <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              <ArrowLeft size={16} aria-hidden="true" /> Previous
            </button>
            <button type="button" disabled={index === route.length - 1} onClick={() => setIndex(index + 1)}>
              Next <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
