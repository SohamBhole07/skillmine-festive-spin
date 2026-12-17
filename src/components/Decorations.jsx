import { useMemo } from "react";

// Snowman + candy cane used on both sides (right side also gets two gifts).
const SNOWMAN = `
  <path d="M34 382 L34 250 Q34 224 58 224 Q82 224 82 250" fill="none" stroke="#e23b3b" stroke-width="13" stroke-linecap="round"/>
  <path d="M34 382 L34 250 Q34 224 58 224 Q82 224 82 250" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-dasharray="11 13"/>
  <circle cx="152" cy="302" r="62" fill="#f3f8fc"/><circle cx="152" cy="210" r="46" fill="#f8fbfe"/><circle cx="152" cy="137" r="34" fill="#fcfdff"/>
  <path d="M108 207 L68 182 M82 195 L76 180 M88 199 L92 182" stroke="#6f4426" stroke-width="3.6" fill="none" stroke-linecap="round"/>
  <path d="M196 207 L238 184 M222 196 L228 182 M216 200 L212 184" stroke="#6f4426" stroke-width="3.6" fill="none" stroke-linecap="round"/>
  <circle cx="142" cy="130" r="4" fill="#2a2320"/><circle cx="162" cy="130" r="4" fill="#2a2320"/>
  <path d="M152 138 L180 144 L152 150 Z" fill="#e8822e"/>
  <circle cx="140" cy="152" r="2" fill="#2a2320"/><circle cx="148" cy="156" r="2" fill="#2a2320"/><circle cx="156" cy="157" r="2" fill="#2a2320"/><circle cx="164" cy="154" r="2" fill="#2a2320"/>
  <circle cx="152" cy="198" r="4.5" fill="#2a2320"/><circle cx="152" cy="216" r="4.5" fill="#2a2320"/>
  <path d="M120 170 Q152 184 184 170 L184 182 Q152 196 120 182 Z" fill="#c0243a"/>
  <path d="M172 180 L184 224 L167 221 L164 182 Z" fill="#a51d2d"/>
  <rect x="112" y="104" width="80" height="9" rx="3" fill="#20262f"/><rect x="124" y="68" width="56" height="38" rx="3" fill="#20262f"/><rect x="124" y="94" width="56" height="10" fill="#c0243a"/>`;

const RIGHT_GIFTS = `
  <g transform="translate(96,326)"><rect x="2" y="22" width="46" height="34" rx="3" fill="#c62434"/><rect x="-2" y="13" width="54" height="13" rx="3" fill="#d8392f"/><rect x="19" y="13" width="10" height="43" fill="#eccb6a"/><ellipse cx="19" cy="10" rx="6.5" ry="4.8" fill="#eccb6a"/><ellipse cx="29" cy="10" rx="6.5" ry="4.8" fill="#eccb6a"/></g>
  <g transform="translate(160,334)"><rect x="2" y="18" width="40" height="28" rx="3" fill="#cfa341"/><rect x="-2" y="10" width="48" height="11" rx="3" fill="#e8c86b"/><rect x="17" y="10" width="9" height="36" fill="#c0243a"/><ellipse cx="17" cy="7" rx="5.5" ry="4" fill="#c0243a"/><ellipse cx="26" cy="7" rx="5.5" ry="4" fill="#c0243a"/></g>`;

const HOLLY = `
  <path d="M10 20 Q40 6 64 22 Q40 30 10 20Z" fill="#0b6b37"/>
  <path d="M14 42 Q46 26 74 44 Q44 54 14 42Z" fill="#0e7d41"/>
  <path d="M8 34 Q30 30 48 40 Q28 46 8 34Z" fill="#095a2e"/>
  <circle cx="70" cy="34" r="6" fill="#d32f2f"/><circle cx="82" cy="40" r="6" fill="#b3160f"/><circle cx="74" cy="46" r="6" fill="#e03b3b"/>`;

export default function Decorations() {
  // Light-string bulbs along the top wire (static).
  const bulbs = useMemo(() => {
    const cols = ["#ff6b6b", "#ffd96b", "#7ee29a", "#6bb8ff"];
    let h = "";
    for (let i = 0; i <= 24; i++) {
      const x = i * 50;
      const by = i % 2 === 0 ? 22 : 14;
      h += `<circle cx="${x}" cy="${by}" r="4.5" fill="${cols[i % 4]}"/><rect x="${x - 1.3}" y="${by - 8}" width="2.6" height="5" fill="#2b5a34"/>`;
    }
    return h;
  }, []);

  // Scattered wrapped presents near the bottom.
  const gifts = useMemo(() => {
    const P = (w, b, l, r) =>
      `<svg width="${w}" viewBox="0 0 100 100">` +
      `<rect x="18" y="45" width="64" height="43" rx="4" fill="${b}"/>` +
      `<rect x="13" y="34" width="74" height="14" rx="4" fill="${l}"/>` +
      `<rect x="44" y="34" width="12" height="54" fill="${r}"/>` +
      `<ellipse cx="44" cy="30" rx="7.5" ry="5.5" fill="${r}"/>` +
      `<ellipse cx="56" cy="30" rx="7.5" ry="5.5" fill="${r}"/>` +
      `<rect x="46" y="27" width="8" height="9" rx="2.5" fill="${r}"/></svg>`;
    const RED = ["#b31f2f", "#c62434", "#e8c86b"], GRN = ["#0a5e30", "#0b6b37", "#e8c86b"], GLD = ["#cfa341", "#e8c86b", "#b31f2f"];
    const items = [
      { p: "left:34%;bottom:3%", w: 70, c: RED, r: -4, s: 0 },
      { p: "left:48%;bottom:1%", w: 84, c: GRN, r: 3, s: 0 },
      { p: "right:34%;bottom:3%", w: 72, c: GLD, r: 5, s: 0 },
      { p: "left:41%;bottom:7%", w: 52, c: GLD, r: -6, s: 0 },
      { p: "right:41%;bottom:7%", w: 50, c: RED, r: 6, s: 0 },
    ];
    return items
      .map((it) => `<div class="g${it.s ? " side" : ""}" style="${it.p};transform:rotate(${it.r}deg)">${P(it.w, it.c[0], it.c[1], it.c[2])}</div>`)
      .join("");
  }, []);

  // Falling snow — randomised once so it stays stable across re-renders.
  const snow = useMemo(() => {
    const f = ["❄", "❅", "•"];
    let h = "";
    for (let i = 0; i < 24; i++) {
      const left = Math.random() * 100;
      const size = 8 + Math.random() * 13;
      const dur = 7 + Math.random() * 7;
      const delay = -Math.random() * 9;
      const op = 0.35 + Math.random() * 0.5;
      h += `<span class="sm-flake" style="left:${left}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;opacity:${op}">${f[i % 3]}</span>`;
    }
    return h;
  }, []);

  return (
    <>
      {/* string of lights */}
      <svg className="sm-lights" viewBox="0 0 1200 46" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 6 Q150 44 300 10 T600 10 T900 10 T1200 6" fill="none" stroke="#2b5a34" strokeWidth="3" />
        <g dangerouslySetInnerHTML={{ __html: bulbs }} />
      </svg>

      <div className="sm-snow" aria-hidden="true" dangerouslySetInnerHTML={{ __html: snow }} />
      <div className="sm-gifts" aria-hidden="true" dangerouslySetInnerHTML={{ __html: gifts }} />

      {/* left & right snowman scenes */}
      <svg className="sm-scene sm-scene-l" viewBox="0 0 250 384" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" dangerouslySetInnerHTML={{ __html: SNOWMAN }} />
      <svg className="sm-scene sm-scene-r" viewBox="0 0 250 384" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" dangerouslySetInnerHTML={{ __html: SNOWMAN + RIGHT_GIFTS }} />

      {/* holly corners */}
      <svg className="sm-holly l" viewBox="0 0 120 80" aria-hidden="true" dangerouslySetInnerHTML={{ __html: HOLLY }} />
      <svg className="sm-holly r" viewBox="0 0 120 80" aria-hidden="true" dangerouslySetInnerHTML={{ __html: HOLLY }} />

      {/* bottom snow drift */}
      <svg className="sm-drift" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 Q120 40 260 60 T520 58 Q680 44 840 64 T1200 56 V120 H0 Z" fill="#fdf7ec" opacity=".96" />
        <path d="M0 86 Q160 64 320 80 T660 78 Q840 64 1000 82 T1200 78 V120 H0 Z" fill="#fff" />
      </svg>
    </>
  );
}
