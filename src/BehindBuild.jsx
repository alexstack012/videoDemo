import React, { useRef, useState } from "react";
import mobileReport from "./assets/lighthouse-mobile.webp";
import desktopReport from "./assets/lighthouse-desktop.webp";
import regionalReport from "./assets/lighthouse-regional.webp";

const reports = [
  { src: mobileReport, label: "PageSpeed Insights (mobile)", width: 1154, height: 1307,
    alt: "Performance, accessibility and best practices scored 100. SEO scored 58. Largest Contentful Paint was 1.1 seconds." },
  { src: desktopReport, label: "PageSpeed Insights (desktop)", width: 1103, height: 1283,
    alt: "Performance, accessibility and best practices scored 100. SEO scored 58. Largest Contentful Paint was 0.4 seconds." },
  { src: regionalReport, label: "Lighthouse Metrics (regional mobile results)", width: 1467, height: 1276,
    alt: "Mobile performance scores were 99 in Oregon and Sydney, 98 in Virginia, Hamina and Tokyo, and 100 in Frankfurt." },
];

const decisions = [
  [
    "Video",
    "Silent H.264 loops start with WebP posters. Mobile devices receive lower-resolution encodes.",
  ],
  [
    "Playback",
    "Each loop plays when at least 35% visible. Several collections can play together on mobile. Background tabs and open dialogs pause playback.",
  ],
  [
    "Accessibility",
    "Reduced motion and data saving start with stills. Native dialogs, keyboard controls and announced bag updates support the shopping flow.",
  ],
  [
    "Commerce",
    "Nine products share a searchable catalog, a persistent bag and a basketball class planner.",
  ],
  [
    "Analytics",
    "Local GA4-compatible promotion, discovery and cart events are inspectable in Analytics Preview.",
  ],
  [
    "Delivery",
    "The page preloads its display font and hero poster. The full practice film loads when opened.",
  ],
];
export function BehindBuild() {
  const viewer = useRef(null);
  const [selected, setSelected] = useState(null);

  function openReport(report) {
    setSelected(report);
    viewer.current.showModal();
  }

  return (
    <div className="buildNotes">
      <p>
        This is a quick proof of concept I made for what we talked about.
      </p>
      <dl>
        {decisions.map(([name, detail]) => (
          <React.Fragment key={name}>
            <dt>{name}</dt>
            <dd>{detail}</dd>
          </React.Fragment>
        ))}
      </dl>
      <h3>Production Lighthouse results</h3>
      {reports.map((report) => (
        <figure className="auditReport" key={report.src}>
          <figcaption>{report.label}</figcaption>
          <button type="button" aria-haspopup="dialog"
            aria-label={`View ${report.label} screenshot`}
            onClick={() => openReport(report)}>
            <img src={report.src} alt={report.alt} width={report.width}
              height={report.height} loading="lazy" decoding="async" />
          </button>
        </figure>
      ))}
      <dialog ref={viewer} className="reportViewer" aria-labelledby="reportTitle"
        onCancel={(event) => event.stopPropagation()}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === viewer.current) viewer.current.close();
        }}>
        <div className="reportToolbar">
          <strong id="reportTitle">{selected?.label}</strong>
          <button type="button" onClick={() => viewer.current.close()}>Close</button>
        </div>
        {selected && <img src={selected.src} alt={selected.alt}
          width={selected.width} height={selected.height} />}
      </dialog>
      <h3>Shopify implementation</h3>
      <p>
        The hero, collections and planner could become reusable Liquid sections.
        Theme editor settings could let a marketing team change films, featured
        collections and products, with selected variants passed to Shopify's
        cart.
      </p>
    </div>
  );
}
