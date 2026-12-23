import { useState, useRef, useEffect } from "react";
import { Visit } from "./Visit";
import { Quote, Details } from "./Quote";
import { services } from "./services";

const logo = (
  <a href="#home">
    <img
      width="975"
      height="182"
      className="logo"
      src="/logo.png"
      alt="Urbina Enterprises Inc."
    />
  </a>
);
const trust = "Licensed, Bonded, Insured & Trained Staff";
const nav = {
  home: "Home",
  services: "Services",
  rentals: "Equipment Rentals",
  supplies: "Janitorial Supplies",
  about: "About",
  contact: "Contact",
};
function Header() {
  const [open, toggle] = useState(false);
  const [active, set] = useState("home");
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) toggle(false);
    };
    const resize = () => {
      if (innerWidth > 1160) toggle(false);
      update();
    };
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    const update = () => {
      let id = "home";
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top < innerHeight * 0.35) id = s.id;
      });
      set(["residential", "commercial"].includes(id) ? "services" : id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          toggle(false);
          button.current?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) toggle(false);
      }}
    >
      <div className="wrap bar">
        {logo}
        <a className="mobile" href="tel:+17807126477">
          Call
        </a>
        <button
          className="mobile"
          ref={button}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => toggle(!open)}
        >
          {open ? "Close ×" : "Menu ☰"}
        </button>
        <nav id="links" className={open ? "open" : ""}>
          {Object.entries(nav).map(([id, name]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
            >
              {name}
            </a>
          ))}
          <a className="btn" href="#quote">
            Request a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
function Icon({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="34"
      height="34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={services[index].icon} />
    </svg>
  );
}
function Hero({ select }: { select: (value: string) => void }) {
  return (
    <>
      <section id="home" tabIndex={-1} className="hero wrap">
        <div>
          <small>The art of a well-kept space</small>
          <h1>
            Spaces that
            <br />
            feel <em>cared for.</em>
          </h1>
          <p>
            Urbina Enterprises Inc. provides residential and commercial
            cleaning, floor care, equipment rentals and janitorial supplies.
          </p>
          <div className="actions">
            <a className="btn" href="#quote">
              Request a Quote
            </a>
            <a href="#services">
              Explore Services <span>↓</span>
            </a>
          </div>
          <Visit select={select} />
        </div>
        <div className="model">
          <img
            fetchPriority="high"
            src="/courtyard.webp"
            srcSet="/entrance.webp 768w, /courtyard.webp 1536w"
            sizes="(max-width:960px) 89vw, 54vw"
            width="1536"
            height="1024"
            alt="Cutaway building with a blue staircase connecting four service spaces"
          />
          {services.map((s, i) => (
            <a
              key={s.id}
              href={"#" + s.id}
              aria-label={s.title}
              className={"pin p" + i}
            >
              <span>+</span>
              <b>{s.title}</b>
            </a>
          ))}
        </div>
      </section>
      <div className="wrap directory">
        {services.map((s, i) => (
          <a key={s.id} href={"#" + s.id}>
            <Icon index={i} />
            {s.title}
            <span>↗</span>
          </a>
        ))}
      </div>
    </>
  );
}
function World({ select }: { select: (choice: string) => void }) {
  const [active, show] = useState(-1);
  const host = useRef<HTMLDivElement>(null);
  const preview = useRef<(index: number) => void>(() => {});
  const [still, set] = useState(false);
  const [live, ready] = useState(false);
  useEffect(() => {
    const node = host.current!;
    const chapters = services.map((service) =>
      document.getElementById(service.id)!,
    );
    const story = matchMedia(
      "(min-width:961px) and (min-height:660px) and (prefers-reduced-motion:no-preference)",
    );
    const query = matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    let currentChapter = -1;
    const sync = () => {
      const line = innerHeight * 0.35;
      const index = story.matches
        ? chapters.findIndex((chapter) => {
            const rect = chapter.getBoundingClientRect();
            return rect.top <= line && rect.bottom > line;
          })
        : -1;
      if (index !== currentChapter) {
        currentChapter = index;
        preview.current(index);
      }
    };
    const enter = (i: number) => {
      show(i);
      sceneFocus?.(i);
    };
    let sceneFocus: ((i: number) => void) | undefined;
    preview.current = (i) => enter(i < 0 ? currentChapter : i);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    let dispose: (() => void) | undefined,
      version = 0;
    const update = () => {
      version++;
      dispose?.();
      dispose = undefined;
      ready(false);
      sceneFocus = undefined;
      currentChapter = -1;
      show(-1);
      if (
        still ||
        !query.matches ||
        !("IntersectionObserver" in window) ||
        !("ResizeObserver" in window) ||
        (navigator as Navigator & { connection?: { saveData: boolean } })
          .connection?.saveData
      )
        return;
      const current = version;
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries[0].isIntersecting) return;
          observer.disconnect();
          import("./world")
            .then(({ mount }) => {
              if (current !== version) return;
              const scene = mount(
                node,
                services.map((s) => s.id),
                () => set(true),
              );
              dispose = scene?.dispose;
              if (scene) {
                sceneFocus = scene.focus;
                sync();
              }
              ready(!!scene);
            })
            .catch((error) =>
              console.warn("Using the architectural still.", error),
            );
        },
        { rootMargin: "180px" },
      );
      observer.observe(node.closest("#services")!);
      dispose = () => observer.disconnect();
    };
    query.addEventListener("change", update);
    update();
    return () => {
      version++;
      dispose?.();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      query.removeEventListener("change", update);
    };
  }, [still]);
  return (
    <section id="services" className={live ? "guided" : ""}>
      <div className="wrap story-heading">
        <small>Our services</small>
        <h2>Explore our spaces</h2>
      </div>
      <div className="wrap split tour">
        <div className="viewer">
          <div className="stage" ref={host}>
            <img
              src="/courtyard.webp"
              srcSet="/entrance.webp 768w, /courtyard.webp 1536w"
              sizes="(max-width:960px) 89vw, 54vw"
              width="1536"
              height="1024"
              alt=""
              loading="lazy"
            />
          </div>
          {live && (
            <div className="stops">
              <a
                href="#services"
                aria-current={active < 0 ? "location" : undefined}
              >
                Overview
              </a>
              {services.map((s, i) => (
                <a
                  key={s.id}
                  href={"#" + s.id}
                  aria-label={s.title}
                  aria-current={active === i ? "location" : undefined}
                  title={s.title}
                >
                  0{i + 1}
                </a>
              ))}
            </div>
          )}
          {(live || still) && (
            <button className="switch" onClick={() => set(!still)}>
              {still ? "Show 3D model" : "Use still image"}
            </button>
          )}
        </div>
        <div>
          {services.map((s, i) => (
            <a
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") preview.current(i);
              }}
              onPointerLeave={() => preview.current(-1)}
              onFocus={() => preview.current(i)}
              onBlur={() => preview.current(-1)}
              aria-current={active === i ? "location" : undefined}
              className="row"
              href={"#" + s.id}
              key={s.id}
            >
              <span>0{i + 1}</span>
              <div>
                {s.title}
                <p>{s.summary}</p>
              </div>
              ↘
            </a>
          ))}
        </div>
      </div>
      <Chapters select={select} />
    </section>
  );
}
function Chapters({ select }: { select: (choice: string) => void }) {
  return (
    <>
      {services.map((s, i) => (
        <section key={s.id} className="chapter block" id={s.id}>
          <div className="wrap split">
            <figure className="crop">
              <img
                loading="lazy"
                decoding="async"
                width="760"
                height="504"
                src={"/room" + i + ".webp"}
                alt={
                  [
                    "Sunlit living room with oak detailing",
                    "Polished lobby floor beside a curved blue staircase",
                    "Illustration of a floor cleaning machine",
                    "Illustration of stocked janitorial shelves",
                  ][i]
                }
              />
              {i > 1 && (
                <figcaption>
                  {i === 2
                    ? "Equipment illustration. Contact us for available models."
                    : "Supply illustration. See the shop for current products."}
                </figcaption>
              )}
            </figure>
            <div>
              <small>Service 0{i + 1}</small>
              <h2>{s.title}</h2>
              <p>
                {s.summary} {s.details}
              </p>
              {i === 1 && <strong>Floor treatments</strong>}
              <ol>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
              <div className="actions">
                {s.link && (
                  <a className="btn" href={"https://urbina.ca/" + s.link + "/"}>
                    {s.visit}
                  </a>
                )}
                <a
                  href="#quote"
                  className={s.link ? "" : "btn"}
                  onClick={() => select(s.title)}
                >
                  {s.action}
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
export function App() {
  useEffect(() => {
    const hash = location.hash.slice(1);
    if (hash)
      document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
  }, []);
  const [choice, select] = useState("");
  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero select={select} />
        <World select={select} />
        <section className="wrap block split" id="about">
          <div>
            <small>About Urbina</small>
            <h2>Our promise</h2>
          </div>
          <blockquote>
            Urbina Enterprises Inc consistently strives to provide the most
            effective approach to professional cleaning services through the use
            of advanced equipment, thorough cleaning methods and relentless
            efforts. We ensure our services make a lasting impact to your
            business, home, life and happiness.<cite>— Urbina Team</cite>
          </blockquote>
        </section>
        <aside>
          <h2 className="wrap">{trust}</h2>
        </aside>
        <Quote choice={choice} select={select} />
      </main>
      <footer>
        <div className="wrap">
          <div className="footBrand">
            {logo}
            <span>{trust}</span>
          </div>
          <div className="foot">
            <div>
              <h3>Services</h3>
              {services.map((s) => (
                <a key={s.id} href={"#" + s.id}>
                  {s.title}
                </a>
              ))}
            </div>
            <div>
              <h3>Urbina</h3>
              <a href="#about">About Urbina</a>
              <a href="#quote">Request a Quote</a>
              <a href="https://urbina.ca/cart/">Cart</a>
              <a href="#home">Back to top ↑</a>
            </div>
            <div>
              <h3>Contact</h3>
              <Details />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
