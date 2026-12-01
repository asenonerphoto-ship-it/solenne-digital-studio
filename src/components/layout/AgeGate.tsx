import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { Button } from "@/components/site/ui";
import { Logo } from "./Logo";

export function AgeGate() {
  const [show, setShow] = useState(false);
  const [denied, setDenied] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const accept = () => {
    localStorage.setItem("solenne-age-ok", "1");
    if (prefersReducedMotion()) return setShow(false);
    setLeaving(true);
  };
  useEffect(() => {
    if (localStorage.getItem("solenne-age-ok") !== "1") setShow(true);
  }, []);
  if (!show) return null;
  return (
    <div className={leaving ? "age-gate gate-out" : "age-gate"} onAnimationEnd={(e) => { if (leaving && e.target === e.currentTarget) setShow(false); }} role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="age-gate__inner gate-in">
        <Logo className="age-gate__logo" />
        <h2 id="age-title" className="age-gate__title">Are you 18 or older?</h2>
        {denied ? (
          <p className="age-gate__denied">Sorry, come back when you're 18. Life will still be good.</p>
        ) : (
          <div className="age-gate__actions">
            <Button variant="yellow" onClick={accept}>Yes, I am</Button>
            <Button variant="outline" onClick={() => setDenied(true)}>No</Button>
          </div>
        )}
        <p className="age-gate__note">Please enjoy responsibly.</p>
      </div>
    </div>
  );
}
