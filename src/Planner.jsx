import React, { useState } from "react";
import { products } from "./catalog";

export function Planner({ bag, onAdd }) {
  const [students, setStudents] = useState("30"),
    [sharing, setSharing] = useState("2"),
    [size, setSize] = useState(6);
  const valid = [students, sharing].every(
    (v) => Number.isSafeInteger(+v) && +v > 0 && +v <= 999,
  );
  const balls = Math.ceil(+students / +sharing),
    packs = Math.ceil(balls / size);
  const p = products.find(
    (p) => p.id === (size === 6 ? "BB-PACK6" : "BB-COURT"),
  );
  const fits = valid && bag[p.id] + packs <= 99;
  return (
    <section className="planner" id="planner">
      <div>
        <div className="eyebrow">
          <i />
          CLASS EQUIPMENT PLANNER
        </div>
        <h2>
          Equipment for
          <br />
          every student.
        </h2>
        <p>
          Plan a basketball class and add the right number of balls to your bag.
        </p>
      </div>
      <div className="planForm">
        <div className="planInputs">
          <label>
            Number of students
            <input
              type="number"
              min="1"
              max="999"
              value={students}
              onChange={(e) => setStudents(e.target.value)}
            />
          </label>
          <label>
            Students per ball
            <input
              type="number"
              min="1"
              max="999"
              value={sharing}
              onChange={(e) => setSharing(e.target.value)}
            />
          </label>
          <label>
            Balls per pack
            <select value={size} onChange={(e) => setSize(+e.target.value)}>
              <option value="6">6 · Class pack</option>
              <option value="1">1 · Single ball</option>
            </select>
          </label>
        </div>
        <div aria-live="polite">
          {valid ? (
            <div className="planResult">
              <span>
                <b>{balls}</b> Balls needed
              </span>
              <span>
                <b>{packs}</b> {size === 1 ? "Singles" : "Packs"}
              </span>
              <span>
                <b>{packs * size - balls}</b> Spare balls
              </span>
            </div>
          ) : (
            <p>Enter whole numbers from 1 to 999.</p>
          )}
        </div>
        {valid && !fits && (
          <p>This selection exceeds the bag limit of 99 per item.</p>
        )}
        <button
          className="cta"
          disabled={!fits}
          onClick={() => onAdd(p, packs)}
        >
          Add recommended equipment{valid && " · $" + packs * p.price}
        </button>
      </div>
    </section>
  );
}
