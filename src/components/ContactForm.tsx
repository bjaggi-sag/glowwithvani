"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { services } from "@/data/services";
import { ArrowIcon } from "./ArrowIcon";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xqeyevdb";
const types = new Map([
  ["bridal-makeup", "Bridal makeup"],
  ["bridal-trial", "Bridal trial"],
  ["soft-glam-event", "Soft glam / event"],
  ["photoshoot-content", "Photoshoot / content"],
  ["production", "Film / video / production"],
  ["editorial", "Editorial / fashion"],
  ["theatre", "Theatre / SFX"],
  ["general", "General inquiry"],
]);

function today() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

export function ContactForm() {
  const type = useSearchParams().get("type") ?? "";
  const initialType = types.get(type) ?? "Bridal makeup";
  return <Inquiry key={initialType} initialType={initialType} />;
}

function Inquiry({ initialType }: { initialType: string }) {
  const [service, setService] = useState(initialType);
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [minimum, setMinimum] = useState("");
  const [fallback, setFallback] = useState("");
  const price = services.find(
    (item) => service === types.get(item.id),
  )?.startingPrice;
  const wedding = service === types.get("bridal-makeup");
  const personal = wedding || service === types.get("soft-glam-event");
  const production = [
    "production",
    "editorial",
    "theatre",
    "photoshoot-content",
  ].some((key) => service === types.get(key));
  useEffect(() => setMinimum(today()), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    const date = String(data.get("eventDate"));
    if (date && date < today()) {
      setMinimum(today());
      event.currentTarget
        .querySelector<HTMLInputElement>("input[type=date]")
        ?.focus();
      return;
    }
    setState("sending");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error("Inquiry not accepted");
      setState("success");
    } catch {
      const body = Array.from(data)
        .filter(([, value]) => value)
        .map(([key, value]) => key + ": " + value)
        .join("\n");
      setFallback(
        "mailto:glowwithvani@gmail.com?subject=GlowWithVani%20Inquiry&body=" +
          encodeURIComponent(body),
      );
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="confirmation" role="status">
        <h2>Thanks, your inquiry was sent.</h2>
        <p className="section-copy">
          Look for a reply from Gurvani by email. Your date isn’t reserved yet.
        </p>
        <button
          type="button"
          className="text-link"
          onClick={() => setState("idle")}
        >
          Send another inquiry <ArrowIcon />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="contact-form"
      onChange={() => {
        if (state === "error") setState("idle");
      }}
    >
      <fieldset disabled={state === "sending"}>
        <label className="wide">
          <span className="service-label">
            Service{" "}
            <span aria-live="polite">
              {price ?? (production ? "Custom quote" : "")}
            </span>
          </span>
          <select
            name="inquiryType"
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            {Array.from(types.values(), (label) => (
              <option key={label}>{label}</option>
            ))}
          </select>
        </label>
        <label>
          Your name *
          <input
            name="name"
            autoComplete="name"
            placeholder="Full name"
            pattern=".*\S.*"
            required
          />
        </label>
        <label>
          Email *
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
        <label>
          {wedding
            ? "Wedding date"
            : production
              ? "Shoot or show date"
              : "Preferred date"}
          <input name="eventDate" type="date" min={minimum} />
        </label>
        <label>
          Location
          <input name="location" placeholder="City or venue" />
        </label>
        {production && (
          <label className="wide">
            Company or team
            <input name="organization" autoComplete="organization" />
          </label>
        )}
        {personal && (
          <>
            <label>
              Party size
              <input
                name="partySize"
                type="number"
                min="1"
                inputMode="numeric"
                placeholder="Including you"
              />
            </label>
            <label>
              Ready by
              <input name="readyBy" type="time" />
            </label>
          </>
        )}
        <label className="wide">
          Anything else?
          <textarea
            name="message"
            rows={3}
            placeholder={
              wedding
                ? "Other dates, a trial, or a look you love…"
                : production
                  ? "Project, talent, call times or a link to your brief…"
                  : "Share any details or questions…"
            }
          />
        </label>
        <p className="fine wide">
          * Required. You can leave the date blank if you’re still planning.
        </p>
        {state === "error" && (
          <p className="wide" role="alert">
            We couldn’t send your inquiry. Try again or{" "}
            <a href={fallback}>Email Instead</a>.
          </p>
        )}
        <button className="button button-solid wide" type="submit">
          {state === "sending"
            ? "Sending…"
            : state === "error"
              ? "Try Again"
              : "Send Inquiry"}{" "}
          <ArrowIcon direction="right" />
        </button>
      </fieldset>
    </form>
  );
}
