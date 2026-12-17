import { useState } from "react";
import { saveResponse } from "../lib/saveResponse.js";

// Entry gate: requires Name + Email, saves to Supabase, then reveals the wheel.
// The wheel is revealed whether or not the network call succeeds.
export default function FormGate({ onPass }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [nameBad, setNameBad] = useState(false);
  const [emailBad, setEmailBad] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const nm = name.trim(), em = email.trim();
    setNameBad(false); setEmailBad(false);
    if (nm.length < 2) { setErr("Please enter your name."); setNameBad(true); return; }
    if (!/^[^@\s]+@skill-mine\.com$/i.test(em)) { setErr("Please use your @skill-mine.com email address."); setEmailBad(true); return; }
    setErr(""); setSubmitting(true);
    try {
      saveResponse(nm, em).then(onPass, onPass);
    } catch (_) {
      onPass();
    }
  }

  return (
    <div className="sm-gate" role="dialog" aria-label="Enter your details to spin">
      <div className="sm-gate-card">
        <div className="sm-gate-tag">🎄 Festive Rewards</div>
        <h2>Unlock Your Spin</h2>
        <p>Pop in your details to spin the wheel and claim your festive gift.</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="sm-field">
            <label htmlFor="smName">Name</label>
            <input id="smName" type="text" autoComplete="name" placeholder="Your name"
              className={nameBad ? "sm-bad" : ""} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="sm-field">
            <label htmlFor="smEmail">Email</label>
            <input id="smEmail" type="email" autoComplete="email" placeholder="you@skill-mine.com"
              className={emailBad ? "sm-bad" : ""} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="sm-err">{err}</div>
          <button type="submit" className="sm-gate-btn" disabled={submitting}>
            {submitting ? "Just a sec…" : "Spin to Win 🎁"}
          </button>
        </form>
        <div className="sm-gate-note">🔒 We only use this to deliver your gift.</div>
      </div>
    </div>
  );
}
