// Popup 2: the "You've been phished" reveal. Purely presentational —
// App handles the auto-redirect timer.
export default function PhishPopup({ open }) {
  return (
    <div className={"sm-phishpop" + (open ? " sm-open" : "")} role="dialog">
      <div className="sm-hack">
        <div className="sm-hack-ic">⚠️</div>
        <div className="sm-sys">&gt; security_alert.exe</div>
        <h2>You’ve Been Phished!</h2>
        <p>Gotcha! A hacker could have just stolen your login and data, all it took was one tempting click.</p>
        <span className="sm-safe">✓ Relax, this was a Skillmine security awareness test. No harm done.</span>
        <div className="sm-redir">Redirecting you to learn more…</div>
      </div>
    </div>
  );
}
