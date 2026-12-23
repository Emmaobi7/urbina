import { useEffect, useState, type FormEvent } from "react";
import { services } from "./services";

export function Details() {
  return (
    <address>
      <a href="tel:+17807126477">1 (780) 712-6477</a>
      <a href="mailto:Info@urbina.ca">Info@urbina.ca</a>
      <p>4924 1st Avenue Unit 202, Edson, AB T7E 1S9</p>Monday-Friday · 9 am - 5
      pm
      <p>
        Edson, AB · Grand Cache · Hinton · Whitecourt · Everywhere In-between
      </p>
    </address>
  );
}
function Draft({ url }: { url: string }) {
  const [result, setResult] = useState("");
  const body = new URL(url).searchParams.get("body") || "";
  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setResult("Draft copied.");
    } catch {
      setResult("Select the draft below to copy it manually.");
    }
  }
  return (
    <>
      <p>
        Draft ready. Nothing has been sent.{" "}
        <a href={url}>Open your email app</a> to review and send to
        Info@urbina.ca.
      </p>
      <button type="button" className="copy" onClick={copy}>
        Copy draft
      </button>
      {result && (
        <>
          <p>{result}</p>
          <textarea
            aria-label="Draft text"
            readOnly
            rows={5}
            value={body}
            onFocus={(e) => e.target.select()}
          />
        </>
      )}
    </>
  );
}
export function QuoteForm({
  id = "quote",
  choice,
  select,
}: {
  id?: string;
  choice: string;
  select: (value: string) => void;
}) {
  const [enabled, enable] = useState(false);
  useEffect(() => enable(true), []);
  const [draft, setDraft] = useState("");
  useEffect(() => setDraft(""), [choice]);
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setDraft(
      "mailto:Info@urbina.ca?subject=" +
        encodeURIComponent("Quote request — " + choice) +
        "&body=" +
        encodeURIComponent(
          Array.from(data, ([key, value]) => key + ": " + value).join("\n"),
        ),
    );
  }
  return (
    <form
      method="post"
      aria-labelledby={id + "-title"}
      id={id}
      onSubmit={prepare}
      onChange={() => setDraft("")}
    >
      <h3 id={id + "-title"}>Request a Quote</h3>
      <p>
        Demo form. Prepare a draft to send through your email app. This website
        does not send messages.
      </p>
      <label>
        Service
        <select
          required
          name="Service"
          value={choice}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.id}>{s.title}</option>
          ))}
          <option>Help me choose</option>
        </select>
      </label>
      <label>
        Name
        <input name="Name" autoComplete="name" required pattern=".*\S.*" />
      </label>
      <label>
        Email
        <input type="email" name="Email" autoComplete="email" required />
      </label>
      <label>
        Phone (optional)
        <input name="Phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Community (optional)
        <input name="Community" />
      </label>
      <label>
        How can we help?
        <textarea
          name="Message"
          required
          rows={4}
          maxLength={1200}
          onChange={(e) =>
            e.target.setCustomValidity(
              e.target.value.trim() ? "" : "Please describe the work you need.",
            )
          }
        />
      </label>
      <button disabled={!enabled} className="btn">
        Prepare email draft
      </button>
      <div role="status" aria-live="polite">
        {draft && <Draft key={draft} url={draft} />}
      </div>
    </form>
  );
}

export function Quote(props: {
  choice: string;
  select: (value: string) => void;
}) {
  return (
    <section className="wrap split block" id="contact">
      <div>
        <small>Get in touch</small>
        <h2>Contact Urbina</h2>
        <Details />
      </div>
      <QuoteForm {...props} />
    </section>
  );
}
