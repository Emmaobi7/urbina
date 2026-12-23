import { useEffect, useRef, useState } from "react";
import { Details, QuoteForm } from "./Quote";
import { services, activities } from "./services";
import type { Walk } from "./walk";
import "./visit.css";

const names = ["Residential", "Commercial", "Rentals", "Supplies", "Reception"];
export function Visit({ select }: { select: (value: string) => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const walk = useRef<Walk | null>(null);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"loading" | "live" | "photos">(
    "loading",
  );
  const [zone, setZone] = useState(-1);
  const [panel, view] = useState<"tour" | "info" | "demo" | "quote">("tour");
  const detail = panel !== "tour";
  const [value, change] = useState(0);
  const [choice, choose] = useState("");
  function inspect(show: boolean) {
    if (panel === "demo") walk.current?.jump(zone);
    walk.current?.demonstrate(-1, 0);
    view(show ? "info" : "tour");
  }
  function tryRoom(i: number) {
    if (i === 4) {
      view("info");
      return;
    }
    walk.current?.frameActivity(i);
    walk.current?.demonstrate(i, 0);
    change(0);
    view("demo");
  }
  function requestQuote() {
    const service = entry?.title ?? "";
    select(service);
    choose(service);
    view("quote");
  }
  const [menu, setMenu] = useState(false);
  const [help, setHelp] = useState(true);
  const entry = services[zone];
  const pending = useRef(-1);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (event.repeat) return;
      if (detail) inspect(false);
      else if (menu) setMenu(false);
      else close();
    };
    window.addEventListener("keydown", dismiss, true);
    return () => window.removeEventListener("keydown", dismiss, true);
  }, [open, menu, panel, zone]);

  function close() {
    modal.current?.close();
    setOpen(false);
  }
  function jump(i: number) {
    setHelp(false);
    setMenu(false);
    inspect(false);
    pending.current = i;
    walk.current?.jump(i);
    setZone(i);
  }
  function go(id: string) {
    close();
    requestAnimationFrame(() => {
      location.hash = id;
      document.getElementById(id)?.scrollIntoView();
    });
  }
  useEffect(() => {
    if (!open) return;
    const dialog = modal.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    let cancelled = false;
    function fallback() {
      walk.current?.dispose();
      walk.current = null;
      view("tour");
      setStatus("photos");
    }
    import("./walk")
      .then(({ start }) => {
        if (cancelled) return;
        walk.current = start(
          stage.current!,
          setZone,
          () => setHelp(false),
          (i) => {
            setZone(i);
            inspect(true);
          },
          fallback,
          tryRoom,
        );
        if (walk.current) {
          walk.current.jump(pending.current);
          setStatus("live");
        } else fallback();
      })
      .catch((error) => {
        if (!cancelled) {
          console.warn("Using room photographs", error);
          fallback();
        }
      });
    return () => {
      cancelled = true;
      walk.current?.dispose();
      walk.current = null;
      document.body.style.overflow = previous;
      dialog.close();
    };
  }, [open]);
  useEffect(() => {
    walk.current?.pause(detail || menu);
    if (detail || menu)
      modal.current
        ?.querySelector<HTMLButtonElement>(
          ".walk-panel button,.walk-demo input",
        )
        ?.focus({ preventScroll: true });
  }, [panel, menu, status]);
  return (
    <>
      <button
        className="enter-world"
        aria-haspopup="dialog"
        onClick={() => {
          pending.current = -1;
          setZone(-1);
          setMenu(false);
          setHelp(true);
          inspect(false);
          setStatus("loading");
          setOpen(true);
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5" />
        </svg>{" "}
        Enter Urbina World <span aria-hidden="true">→</span>
      </button>
      <dialog
        className="visit"
        aria-label="Urbina World"
        ref={modal}
        onClose={() => {
          if (!modal.current?.open) setOpen(false);
        }}
        onCancel={(e) => {
          e.preventDefault();
          if (detail) inspect(false);
          else if (menu) setMenu(false);
          else close();
        }}
      >
        {open && (
          <>
            <div
              className="walk-stage"
              ref={stage}
              style={{
                backgroundImage:
                  status === "photos" && entry
                    ? "url(/room" + zone + ".webp)"
                    : "url(/courtyard.webp)",
              }}
            />
            <div className="walk-bar">
              <strong>Urbina World</strong>
              <button
                aria-expanded={menu}
                onClick={() => {
                  inspect(false);
                  setMenu(!menu);
                }}
              >
                {menu ? "Close map" : "Room map"}
              </button>
              <button onClick={close}>Exit ×</button>
            </div>
            {menu ? (
              <div className="walk-panel" role="group" aria-label="Room map">
                <h2>Where to?</h2>
                <div className="walk-map">
                  {[4, 2, 3, 0, 1, -1].map((i) => (
                    <button
                      key={i}
                      aria-current={zone === i ? "location" : undefined}
                      onClick={() => jump(i)}
                    >
                      {names[i] ?? "Entrance"}
                    </button>
                  ))}
                </div>
              </div>
            ) : panel === "demo" ? (
              <div className="walk-demo">
                <label>
                  {activities[zone]}{" "}
                  <output>
                    {zone === 2 ? Math.round(value * 3.6) + "°" : value + "%"}
                  </output>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      change(v);
                      walk.current?.demonstrate(zone, v / 100);
                    }}
                  />
                </label>
                <span>
                  {zone < 2
                    ? "Illustrative before and after"
                    : zone === 2
                      ? "Illustrative model · Confirm equipment with Urbina"
                      : "Illustrative display · Check the shop for availability"}
                </span>
                <div>
                  <button onClick={() => inspect(false)}>Back to tour</button>
                  <button onClick={() => inspect(true)}>
                    {zone === 2
                      ? "Rental details"
                      : zone === 3
                        ? "Shop supplies"
                        : "Service details"}{" "}
                    →
                  </button>
                </div>
              </div>
            ) : panel === "quote" ? (
              <div className="walk-panel" key="quote">
                <button onClick={() => inspect(true)}>
                  ← Back to {names[zone]}
                </button>
                <QuoteForm id="world-quote" choice={choice} select={choose} />
              </div>
            ) : detail ? (
              <div className="walk-panel">
                <button onClick={() => inspect(false)}>
                  ← Back to the tour
                </button>
                <h2>{entry?.title ?? "Reception"}</h2>
                {entry ? (
                  <>
                    {status === "live" && (
                      <button onClick={() => tryRoom(zone)}>
                        + {activities[zone]}
                      </button>
                    )}
                    <p>
                      {entry.summary} {entry.details}
                    </p>
                    <ul>
                      {entry.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {entry.link && (
                      <a
                        className="btn"
                        href={"https://urbina.ca/" + entry.link + "/"}
                      >
                        {entry.visit}
                      </a>
                    )}
                    <button className="btn" onClick={requestQuote}>
                      {entry.action}
                    </button>
                    <button onClick={() => go(entry.id)}>
                      Full service details ↗
                    </button>
                  </>
                ) : (
                  <>
                    <div className="credentials">
                      <small>Licence &amp; insurance</small>
                      <h3>Licensed, Bonded, Insured &amp; Trained Staff</h3>
                      <a href="mailto:Info@urbina.ca?subject=Licence%20and%20insurance%20documentation&amp;body=Hello%20Urbina%2C%20could%20you%20please%20provide%20current%20proof%20of%20licensing%20and%20insurance%3F">
                        Request proof by email ↗
                      </a>
                    </div>
                    <button className="btn" onClick={requestQuote}>
                      Request a Quote
                    </button>
                    <Details />
                  </>
                )}
              </div>
            ) : (
              <>
                <div className="walk-info" aria-live="polite">
                  <strong>
                    {status === "loading"
                      ? "Opening the gallery…"
                      : (names[zone] ?? "Entrance hall")}
                  </strong>
                  {status === "live" && help && (
                    <span>
                      Select a + marker to explore. Drag to look and use the
                      arrows or WASD to walk.
                    </span>
                  )}
                  {status === "photos" && (
                    <span>Still tour · Choose a room on the map</span>
                  )}
                  {zone >= 0 && zone < 4 && status === "live" && (
                    <button className="try-room" onClick={() => tryRoom(zone)}>
                      + {activities[zone]}
                    </button>
                  )}
                  {zone >= 0 ? (
                    <button onClick={() => inspect(true)}>
                      {entry ? "Explore service" : "Credentials & contact"} →
                    </button>
                  ) : (
                    <button onClick={() => jump(0)}>
                      Start with Residential →
                    </button>
                  )}
                </div>
                {status === "live" && (
                  <div
                    className="walk-pad"
                    role="group"
                    aria-label="Walking controls"
                  >
                    {[
                      ["ArrowLeft", "↶", "Turn left"],
                      ["ArrowUp", "↑", "Forward"],
                      ["ArrowRight", "↷", "Turn right"],
                      ["ArrowDown", "↓", "Backward"],
                    ].map(([key, label, name]) => (
                      <button
                        key={key}
                        aria-label={name}
                        onPointerDown={(e) => {
                          e.currentTarget.setPointerCapture(e.pointerId);
                          walk.current?.press(key, true);
                        }}
                        onLostPointerCapture={() =>
                          walk.current?.press(key, false)
                        }
                        onClick={(e) => {
                          if (e.detail === 0) walk.current?.step(key);
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
