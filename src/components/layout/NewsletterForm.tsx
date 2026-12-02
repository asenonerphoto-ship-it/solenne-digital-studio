/** Footer newsletter signup with email validation and a success state. */
import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { isEmail, submitForm } from "@/lib/forms";
import { Button } from "@/components/shared";
import { formCopy, newsletterCopy } from "@/data/site";

export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "error" | "sending" | "done">("idle");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    if (!isEmail(email)) return setState("error");
    setState("sending");
    await submitForm("newsletter", { email });
    setState("done");
  };
  if (state === "done") {
    return (
      <p className="newsletter__done" role="status">
        <span className="check-burst newsletter__check"><Check className="check-draw icon-sm" /></span>
        {newsletterCopy.done}
      </p>
    );
  }
  return (
    <>
      <form onSubmit={onSubmit} noValidate className="newsletter__form">
        <label htmlFor="nl-email" className="sr-only">{newsletterCopy.label}</label>
        <input id="nl-email" name="email" type="email" placeholder={newsletterCopy.placeholder} className="newsletter__input" />
        <Button variant="yellow" disabled={state === "sending"}>{state === "sending" ? "…" : newsletterCopy.submit}</Button>
      </form>
      {state === "error" && <p className="newsletter__error" role="alert">{formCopy.invalidEmail}</p>}
    </>
  );
}
