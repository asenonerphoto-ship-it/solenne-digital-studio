/** Age check overlay shown until the visitor confirms they are 18 or older. */
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/hooks/use-motion";
import { Button } from "@/components/shared";
import { Logo } from "./Logo";
import { ageGateCopy } from "@/data/site";
import { AGE_GATE_STORAGE_KEY } from "@/config/site";

export function AgeGate() {
  const [show, setShow] = useState(false);
  const [denied, setDenied] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const accept = () => {
    localStorage.setItem(AGE_GATE_STORAGE_KEY, "1");
    if (prefersReducedMotion()) return setShow(false);
    setLeaving(true);
  };
  useEffect(() => {
    if (localStorage.getItem(AGE_GATE_STORAGE_KEY) !== "1") setShow(true);
  }, []);
  if (!show) return null;
  return (
    <div className={leaving ? "age-gate gate-out" : "age-gate"} onAnimationEnd={(e) => { if (leaving && e.target === e.currentTarget) setShow(false); }} role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="age-gate__inner gate-in">
        <Logo className="age-gate__logo" />
        <h2 id="age-title" className="age-gate__title">{ageGateCopy.title}</h2>
        {denied ? (
          <p className="age-gate__denied">{ageGateCopy.denied}</p>
        ) : (
          <div className="age-gate__actions">
            <Button variant="yellow" onClick={accept}>{ageGateCopy.yes}</Button>
            <Button variant="outline" onClick={() => setDenied(true)}>{ageGateCopy.no}</Button>
          </div>
        )}
        <p className="age-gate__note">{ageGateCopy.note}</p>
      </div>
    </div>
  );
}
