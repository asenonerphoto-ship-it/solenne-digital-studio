import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { isEmail, submitForm } from "@/lib/forms";
import { Button } from "@/components/site/ui";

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
        You're in! Check your inbox for your code.
      </p>
    );
  }
  return (
    <>
      <form onSubmit={onSubmit} noValidate className="newsletter__form">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" name="email" type="email" placeholder="Your email address" className="newsletter__input" />
        <Button variant="yellow" disabled={state === "sending"}>{state === "sending" ? "…" : "Subscribe"}</Button>
      </form>
      {state === "error" && <p className="newsletter__error" role="alert">Please enter a valid email.</p>}
    </>
  );
}
