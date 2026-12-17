import { ART } from "../data.js";

// Popup 1: the "won" gift. Stays open until the user clicks "Claim Now".
export default function GiftPopup({ open, prize, onClaim }) {
  return (
    <div className={"sm-pop" + (open ? " sm-open" : "")} role="dialog">
      <div className="sm-gift-card">
        <div className="sm-gift-ribbon">🎉 Congratulations</div>
        <div className="sm-gift-img">
          <svg viewBox="0 0 100 100" dangerouslySetInnerHTML={{ __html: prize ? ART[prize.art] : "" }} />
        </div>
        <div className="sm-won">You’ve won</div>
        <div className="sm-gname">{prize ? prize.name : "-"}</div>
        <div className="sm-gdesc">{prize ? prize.desc : "-"}</div>
        <button className="sm-claim" onClick={onClaim}>Claim Now 🎁</button>
      </div>
    </div>
  );
}
