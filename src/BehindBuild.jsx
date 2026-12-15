import React from "react";
import audits from "./audit-results.json";

const decisions = [
  [
    "Video",
    "Silent H.264 loops start with WebP posters. Mobile devices receive lower-resolution encodes.",
  ],
  [
    "Playback",
    "Loops must be at least 35% visible. Mobile plays the most visible collection alongside an eligible hero. Background tabs and open dialogs pause playback.",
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
      <h3>Production Lighthouse measurements</h3>
      {audits.length > 0 && (
        <>
          <p>
            December 14, 2026 · Local production preview · Lighthouse simulated
            throttling
          </p>
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                {audits.map((a) => (
                  <th key={a.profile}>{a.profile}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                "Performance",
                "Accessibility",
                "Best practices",
                "LCP",
                "CLS",
              ].map((metric) => (
                <tr key={metric}>
                  <th>{metric}</th>
                  {audits.map((a) => (
                    <td key={a.profile}>{a[metric]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      <p>INP requires interactions from visitors on the deployed site.</p>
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
