import { useMemo, useRef, useState } from "react";
import { PRIZES } from "../data.js";

const N = PRIZES.length;
const SEG = 360 / N;
const cx = 200, cy = 200, R = 196;
const colA = "#0b6b37", colB = "#981c2b";

function pt(a, rad) {
  const r = ((a - 90) * Math.PI) / 180;
  return [(cx + rad * Math.cos(r)).toFixed(2), (cy + rad * Math.sin(r)).toFixed(2)];
}

// Build the wheel SVG: slices + two-line prize names + centre disc.
function buildWheel() {
  let s = '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < N; i++) {
    const a0 = i * SEG, a1 = (i + 1) * SEG, mid = a0 + SEG / 2;
    const p0 = pt(a0, R), p1 = pt(a1, R), fill = i % 2 === 0 ? colA : colB;
    s += `<path d="M${cx},${cy} L${p0[0]},${p0[1]} A${R},${R} 0 0 1 ${p1[0]},${p1[1]} Z" fill="${fill}" stroke="#eccb6a" stroke-width="2"/>`;
    const lp = pt(mid, 116), parts = PRIZES[i].name.split(" "), l1 = parts[0], l2 = parts.slice(1).join(" ");
    s += `<text x="${lp[0]}" y="${lp[1]}" fill="#fdf3e0" text-anchor="middle" style="font-family:Poppins,Arial,sans-serif;font-weight:600;font-size:15px">` +
      `<tspan x="${lp[0]}" dy="-4">${l1}</tspan><tspan x="${lp[0]}" dy="18">${l2}</tspan></text>`;
  }
  s += '<circle cx="200" cy="200" r="42" fill="#450a12" stroke="#eccb6a" stroke-width="3"/></svg>';
  return s;
}

// Static decorative rim bulbs around the wheel.
function buildRim() {
  const cols = ["#ffd96b", "#ff6b6b", "#7ee29a", "#ffffff"];
  let h = "";
  const cc = 214, rr = 206;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const x = (cc + rr * Math.cos(a)).toFixed(1), y = (cc + rr * Math.sin(a)).toFixed(1);
    h += `<circle cx="${x}" cy="${y}" r="5" fill="${cols[i % 4]}" opacity=".9"/>`;
  }
  return h;
}

export default function Wheel({ onResult }) {
  const wheelSvg = useMemo(buildWheel, []);
  const rimSvg = useMemo(buildRim, []);
  const [rotation, setRotation] = useState(0);
  const [stopping, setStopping] = useState(false);
  const [spun, setSpun] = useState(false);
  const usedRef = useRef(false);
  const pendingIdx = useRef(0);
  const resolved = useRef(false);

  function stop() {
    if (usedRef.current) return;
    usedRef.current = true;
    setSpun(true); // drops the idle pulse, disables STOP + hub
    const idx = Math.floor(Math.random() * N);
    const jitter = Math.random() * 16 - 8;
    const desired = (((360 - (idx * SEG + SEG / 2)) % 360) + 360) % 360;
    const finalDeg = 360 * 5 + desired + jitter;
    pendingIdx.current = idx;
    setStopping(true);
    setRotation(finalDeg);
  }

  function handleTransitionEnd() {
    if (resolved.current) return;
    resolved.current = true;
    onResult(pendingIdx.current);
  }

  return (
    <div className="sm-main">
      <div className="sm-wheelbox">
        <svg className="sm-rim" viewBox="0 0 428 428" aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<g>${rimSvg}</g>` }} />
        <div className="sm-pointer" aria-hidden="true">
          <svg viewBox="0 0 52 60"><path d="M26 58 L7 14 Q26 26 45 14 Z" fill="#eccb6a" stroke="#8a1324" strokeWidth="3" strokeLinejoin="round" /><circle cx="26" cy="12" r="7" fill="#fff" stroke="#caa348" strokeWidth="3" /></svg>
        </div>
        <div
          className={"sm-wheel" + (stopping ? " sm-stopping" : "")}
          style={{ transform: `rotate(${rotation}deg)` }}
          onTransitionEnd={handleTransitionEnd}
          dangerouslySetInnerHTML={{ __html: wheelSvg }}
        />
        <button
          className={"sm-hub" + (spun ? "" : " sm-idle")}
          aria-label="Spin the wheel"
          onClick={stop}
          disabled={spun}
        />
      </div>
      <div className="sm-side">
        <button className="sm-stopbtn" onClick={stop} disabled={spun}>⏹ STOP</button>
        <p className="sm-foot">Season’s greetings from the team. Good luck! 🎅</p>
      </div>
    </div>
  );
}
