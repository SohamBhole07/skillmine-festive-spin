import { useEffect, useState } from "react";
import { COURSE_URL, PHISH_MS } from "./config.js";
import { PRIZES } from "./data.js";
import Header from "./components/Header.jsx";
import Decorations from "./components/Decorations.jsx";
import Wheel from "./components/Wheel.jsx";
import FormGate from "./components/FormGate.jsx";
import GiftPopup from "./components/GiftPopup.jsx";
import PhishPopup from "./components/PhishPopup.jsx";

export default function App() {
  const [gatePassed, setGatePassed] = useState(false);
  const [prize, setPrize] = useState(null);     // which gift was won (popup 1 content)
  const [giftOpen, setGiftOpen] = useState(false);
  const [phished, setPhished] = useState(false); // popup 2

  // When the wheel lands, show the gift popup.
  function handleResult(idx) {
    setPrize(PRIZES[idx]);
    setGiftOpen(true);
  }

  // "Claim Now" closes the gift and triggers the phished reveal.
  function handleClaim() {
    setGiftOpen(false);
    setPhished(true);
  }

  // Phished popup shows for PHISH_MS, then auto-redirects to the course.
  useEffect(() => {
    if (!phished) return;
    const t = setTimeout(() => {
      window.location.href = COURSE_URL;
    }, PHISH_MS);
    return () => clearTimeout(t);
  }, [phished]);

  return (
    <section className="sm-phish">
      <Decorations />
      <Header />

      <div className="sm-inner">
        <div className="sm-tag">🎄 Festive Rewards</div>
        <h1>’Tis the Season to <em>Win!</em></h1>
        <p className="sm-sub">Time it right, tap <b>STOP</b>, and a festive reward is all yours.</p>
        <Wheel onResult={handleResult} />
      </div>

      <GiftPopup open={giftOpen} prize={prize} onClaim={handleClaim} />
      <PhishPopup open={phished} />
      {!gatePassed && <FormGate onPass={() => setGatePassed(true)} />}
    </section>
  );
}
