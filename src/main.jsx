import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-600.css";
import "./style.css";
import {
  AmbientVideo,
  ProductPhoto,
  preferStill,
  usePlayback,
} from "./StoreMedia.jsx";
import { products, readBag } from "./catalog.js";
import { item, track, commerce, cartEvent, eventHistory } from "./analytics.js";
import { Planner } from "./Planner.jsx";
import { BehindBuild } from "./BehindBuild.jsx";
import { MediaCredits } from "./MediaCredits.jsx";

const sports = [
  {
    name: "Basketball",
    clip: "basketball",
    card: "practice",
    title: ["BUILT FOR", "GAME DAY."],
    intro:
      "From the first warm-up to the final buzzer. Gear for every minute on the court.",
  },
  {
    name: "Soccer",
    clip: "soccer",
    card: "soccer",
    title: ["OWN THE", "PITCH."],
    intro:
      "From the first touch to stoppage time. Match essentials for the beautiful game.",
  },
  {
    name: "Strength",
    clip: "strength",
    card: "strength",
    title: ["MAKE EVERY", "REP COUNT."],
    intro:
      "From your first set to your last rep. Training essentials for the weight room.",
  },
];
const media = (file) => "./media/" + file;
function trackPromotion(event, sport) {
  commerce(
    event,
    products.filter((p) => p.name === sport.name).map((p) => item(p)),
    {
      promotion_id: "edit-" + sport.clip,
      promotion_name: sport.name + " edit",
      creative_slot: "hero",
    },
  );
}
function Icon({ name, size = 20 }) {
  const paths = {
    arrow: "M4 12h15m-6-6 6 6-6 6",
    diagonal: "M5 19 19 5M6 5h13v13",
    left: "m14 6-6 6 6 6",
    right: "m10 6 6 6-6 6",
    search: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
    bag: "M4 8h16l1 13H3L4 8zm4 0V6a4 4 0 0 1 8 0v2",
    close: "m5 5 14 14M19 5 5 19",
    play: "m8 5 11 7-11 7z",
    menu: "M3 6h18M3 12h18M3 18h18",
    truck:
      "M2 5h12v11H2zm12 4h4l4 4v3h-8M8 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={name === "play" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="./mark.svg" width="36" height="36" alt="" />
      <span>
        FIELDWORK<small>SPORTING GOODS</small>
      </span>
    </a>
  );
}
function App() {
  const [slide, setSlide] = useState(0),
    [panel, setPanel] = useState(""),
    [category, setCategory] = useState("All"),
    [query, setQuery] = useState(""),
    [bag, setBag] = useState(readBag);
  const modal = useRef(null);
  const [notice, setNotice] = useState(null);
  const [motion, setMotion] = useState(() => !preferStill());
  const playback = usePlayback(motion && !panel, slide);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4500);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const changed = () => setMotion(!preferStill());
    preference.addEventListener("change", changed);
    navigator.connection?.addEventListener("change", changed);
    return () => {
      preference.removeEventListener("change", changed);
      navigator.connection?.removeEventListener("change", changed);
    };
  }, []);
  const sport = sports[slide],
    count = Object.values(bag).reduce((a, b) => a + b, 0);
  const impressionRecorded = useRef(false);
  useEffect(() => {
    impressionRecorded.current = false;
  }, [sport]);
  useEffect(() => {
    if (panel || impressionRecorded.current) return;
    let observing = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          observing &&
          !impressionRecorded.current &&
          entry.intersectionRatio >= 0.35
        ) {
          impressionRecorded.current = true;
          trackPromotion("view_promotion", sport);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(document.querySelector(".hero"));
    return () => {
      observing = false;
      observer.disconnect();
    };
  }, [sport, panel]);
  useEffect(() => {
    try {
      localStorage.setItem("fieldwork-bag", JSON.stringify(bag));
    } catch {}
  }, [bag]);
  useEffect(() => {
    if (!panel) return;
    modal.current.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, [panel]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const arrived = entry.intersectionRatio >= 0.08;
          if (!arrived) {
            entry.target.classList.toggle(
              "aboveViewport",
              entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0),
            );
          }
          entry.target.classList.toggle("arrived", arrived);
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  function openShop(filter = "All", search = "") {
    setCategory(filter);
    setQuery(search);
    setPanel("shop");
  }
  function openBag() {
    cartEvent(
      "view_cart",
      products.filter((p) => bag[p.id]).map((p) => item(p, bag[p.id])),
    );
    setPanel("bag");
    setNotice(null);
  }
  function adjust(p, delta) {
    const quantity = bag[p.id] + delta;
    if (quantity < 0 || quantity > 99) return;
    setBag({ ...bag, [p.id]: quantity });
    cartEvent(delta > 0 ? "add_to_cart" : "remove_from_cart", [
      item(p, Math.abs(delta)),
    ]);
    if (delta > 0)
      setNotice({
        text:
          (delta > 1 ? delta + " × " : "") + p.product + " added to your bag.",
      });
  }
  function quickAdd(p, list) {
    commerce("select_item", [item(p)], {
      item_list_name: list,
      item_list_id:
        list === "Training essentials"
          ? "training_essentials"
          : "equipment_" + list.toLowerCase(),
    });
    adjust(p, 1);
  }
  const items = products.filter(
    (s) =>
      (category === "All" || category === s.name) &&
      (s.name + " " + s.product + " " + s.detail)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  useEffect(() => {
    if (panel !== "shop") return;
    const timer = setTimeout(
      () => {
        if (query.trim()) track("search", { search_term: query.trim() });
        commerce(
          "view_item_list",
          items.map((p) => item(p)),
          {
            item_list_name: category,
            item_list_id: "equipment_" + category.toLowerCase(),
          },
        );
      },
      query.trim() ? 350 : 0,
    );
    return () => clearTimeout(timer);
  }, [panel, category, query]);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        commerce(
          "view_item_list",
          products.slice(0, 3).map((p) => item(p)),
          {
            item_list_name: "Training essentials",
            item_list_id: "training_essentials",
          },
        );
        observer.disconnect();
      }
    });
    observer.observe(document.querySelector(".productCard"));
    return () => observer.disconnect();
  }, []);
  const feedback = (
    <div className={notice ? "feedback" : "srOnly"}>
      <span role="status">{notice?.text}</span>
      {notice && panel !== "bag" && <button onClick={openBag}>View bag</button>}
    </div>
  );
  return (
    <div id="top">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="notice">
        <Icon name="truck" size={15} /> Free shipping on orders $75+
      </div>
      <header>
        <Brand />
        <nav aria-label="Main">
          <a href="#sports">Shop by sport</a>
          <button onClick={() => openShop()}>Equipment</button>
          <a href="#planner">Class planner</a>
          <button onClick={() => setPanel("film")}>Field film</button>
        </nav>
        <div className="tools">
          <button aria-label="Search equipment" onClick={() => openShop()}>
            <Icon name="search" />
          </button>
          <button
            aria-label={"Shopping bag, " + count + " items"}
            onClick={openBag}
          >
            <Icon name="bag" />
            <b key={count} className={count ? "countPop" : ""}>
              {count}
            </b>
          </button>
          <button
            className="mobileMenu"
            aria-label="Open navigation"
            onClick={() => setPanel("menu")}
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-label="Featured collections">
          <AmbientVideo
            key={sport.clip}
            clip={sport.clip}
            className="heroPhoto"
          />
          <div className="shade" />
          <div className="heroContent" aria-live="polite">
            <div className="eyebrow light">
              <i /> THE {sport.name.toUpperCase()} EDIT
            </div>
            <h1>
              {sport.title[0]}
              <br />
              <em>{sport.title[1]}</em>
            </h1>
            <p>{sport.intro}</p>
            <div className="heroActions">
              <button
                className="cta"
                onClick={() => {
                  trackPromotion("select_promotion", sport);
                  openShop(sport.name);
                }}
              >
                Shop {sport.name} <Icon name="arrow" size={18} />
              </button>
              {sport.clip === "basketball" && (
                <button className="filmButton" onClick={() => setPanel("film")}>
                  <span>
                    <Icon name="play" size={12} />
                  </span>{" "}
                  Watch film
                </button>
              )}
            </div>
          </div>
          <div className="heroBar">
            <div className="progress">
              <strong>0{slide + 1}</strong>
              <span>
                {sports.map((s, i) => (
                  <i className={i === slide ? "on" : ""} key={s.name} />
                ))}
              </span>
              03
            </div>
            <div className="arrows">
              <button
                className="motionToggle"
                aria-label={
                  motion ? "Pause background videos" : "Play background videos"
                }
                onClick={() => setMotion(!motion)}
              >
                {motion ? (
                  <span aria-hidden="true">Ⅱ</span>
                ) : (
                  <Icon name="play" size={13} />
                )}
              </button>
              {["left", "right"].map((a, i) => (
                <button
                  key={a}
                  aria-label={i ? "Next collection" : "Previous collection"}
                  onClick={() => setSlide((slide + (i ? 1 : 2)) % 3)}
                >
                  <Icon name={a} size={17} />
                </button>
              ))}
            </div>
          </div>
        </section>
        <section className="equipmentShelf" aria-labelledby="essentials">
          <div className="sectionHead reveal">
            <h2 id="essentials">
              TRAINING ESSENTIALS<span>.</span>
            </h2>
          </div>
          <div className="cards">
            {products.slice(0, 3).map((s) => (
              <article className="productCard reveal" key={s.id}>
                <ProductPhoto sport={s} />
                <div className="productInfo">
                  <h3>{s.product}</h3>
                  <strong>${s.price}</strong>
                </div>
                <p>{s.detail}</p>
                <button
                  className="textLink"
                  disabled={bag[s.id] >= 99}
                  aria-label={"Quick add " + s.product}
                  onClick={() => quickAdd(s, "Training essentials")}
                >
                  Quick Add +
                </button>
              </article>
            ))}
          </div>
        </section>
        <section className="collections" id="sports">
          <div className="eyebrow reveal">
            <i /> THE COLLECTIONS
          </div>
          <div className="sectionHead reveal">
            <h2>
              SHOP BY SPORT<span>.</span>
            </h2>
            <button className="textLink" onClick={() => openShop()}>
              All equipment <Icon name="arrow" size={17} />
            </button>
          </div>
          <div className="cards">
            {sports.map((s) => (
              <button
                className="card reveal"
                key={s.name}
                onClick={() => openShop(s.name)}
              >
                <AmbientVideo clip={s.card} className="cardVideo" />
                <span>{s.name}</span>
                <i>
                  <Icon name="diagonal" size={20} />
                </i>
              </button>
            ))}
          </div>
        </section>
        <Planner bag={bag} onAdd={adjust} />
      </main>
      <footer>
        <Brand />
        <div className="footerLinks">
          <button onClick={() => setPanel("analytics")}>
            Analytics Preview
          </button>
          <button onClick={() => setPanel("build")}>Behind the Build</button>
          <button onClick={() => setPanel("credits")}>Media Credits</button>
        </div>
        <span>Interview demo · Illustrative catalog and prices</span>
      </footer>
      {!panel && feedback}
      {!panel && playback.blocked && (
        <button className="retry" onClick={playback.retry}>
          Video paused · Play manually
        </button>
      )}
      {panel && (
        <dialog
          ref={modal}
          aria-labelledby="panelTitle"
          onCancel={() => setPanel("")}
          onClick={(e) => {
            if (e.target === modal.current) setPanel("");
          }}
          className={panel === "film" ? "filmDialog" : ""}
        >
          <div className="sheet">
            <div className="panelHead">
              <h2 id="panelTitle">
                {
                  {
                    shop: "EQUIPMENT",
                    bag: "YOUR BAG",
                    film: "COURTSIDE",
                    menu: "EXPLORE",
                    build: "BEHIND THE BUILD",
                    credits: "MEDIA CREDITS",
                    analytics: "ANALYTICS PREVIEW",
                  }[panel]
                }
              </h2>
              <button
                className="iconButton"
                aria-label="Close dialog"
                onClick={() => setPanel("")}
              >
                <Icon name="close" />
              </button>
            </div>
            {panel === "build" && <BehindBuild />}
            {panel === "credits" && <MediaCredits />}
            {panel === "analytics" && (
              <div className="analytics">
                <p>
                  Local events from this browser tab. Expand an event to inspect
                  its data layer payload.
                </p>
                {eventHistory()
                  .slice()
                  .reverse()
                  .map(({ time, payload }, i) => (
                    <details key={i}>
                      <summary>
                        {payload.event}{" "}
                        <small>{new Date(time).toLocaleTimeString()}</small>
                      </summary>
                      <pre>{JSON.stringify(payload, null, 2)}</pre>
                    </details>
                  ))}
              </div>
            )}
            {feedback}
            {panel === "menu" && (
              <div className="menuLinks">
                <a href="#sports" onClick={() => setPanel("")}>
                  Shop by sport
                </a>
                <button onClick={() => openShop()}>Equipment</button>
                <a href="#planner" onClick={() => setPanel("")}>
                  Class planner
                </a>
                <button onClick={() => setPanel("film")}>Field film</button>
              </div>
            )}
            {panel === "film" && (
              <>
                <video
                  controls
                  playsInline
                  autoPlay
                  muted
                  aria-label="Two players practicing one-on-one basketball outdoors"
                  src={media("practice.mp4")}
                  poster={media("film.jpg")}
                />
                <p>
                  One-on-one at the outdoor court.{" "}
                  <a
                    href="https://mixkit.co/free-stock-video/basketball-players-practicing-2287/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Film by Mixkit ↗
                  </a>
                </p>
              </>
            )}
            {panel === "shop" && (
              <>
                <label className="search">
                  <Icon name="search" />
                  <input
                    type="search"
                    value={query}
                    placeholder="Search equipment"
                    aria-label="Search equipment"
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <div className="filters">
                  {["All", ...sports.map((s) => s.name)].map((c) => (
                    <button
                      key={c}
                      aria-pressed={category === c}
                      onClick={() => setCategory(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                {items.length === 0 && <p>No equipment matches your search.</p>}
                {items.map((s) => (
                  <div className="item" key={s.id}>
                    <ProductPhoto sport={s} />
                    <div>
                      <small>{s.name}</small>
                      <h3>{s.product}</h3>
                      <p>{s.detail}</p>
                      <strong>${s.price}</strong>
                    </div>
                    <button
                      className="mini"
                      aria-label={"Add " + s.product + " to bag"}
                      disabled={bag[s.id] >= 99}
                      onClick={() => quickAdd(s, category)}
                    >
                      Add +
                    </button>
                  </div>
                ))}
                <button className="cta end" onClick={openBag}>
                  View bag <span aria-live="polite">({count})</span>
                  <Icon name="arrow" />
                </button>
              </>
            )}
            {panel === "bag" && (
              <>
                {!count && <p>Your bag is empty.</p>}
                {products.map(
                  (s) =>
                    bag[s.id] > 0 && (
                      <div className="item" key={s.id}>
                        <ProductPhoto sport={s} />
                        <div>
                          <h3>{s.product}</h3>
                          <p>${s.price} each</p>
                          <div className="quantity">
                            <button
                              aria-label={"Remove one " + s.product}
                              onClick={() => adjust(s, -1)}
                            >
                              −
                            </button>
                            {bag[s.id]}
                            <button
                              disabled={bag[s.id] >= 99}
                              aria-label={"Add one " + s.product}
                              onClick={() => adjust(s, 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <strong>${bag[s.id] * s.price}</strong>
                      </div>
                    ),
                )}
                {!!count && (
                  <div className="total">
                    Subtotal{" "}
                    <b>
                      $
                      {products.reduce(
                        (sum, s) => sum + bag[s.id] * s.price,
                        0,
                      )}
                    </b>
                  </div>
                )}
                <p className="muted">Demo bag · Purchases are disabled.</p>
                <button className="cta end" onClick={() => openShop()}>
                  Browse equipment <Icon name="arrow" />
                </button>
              </>
            )}
          </div>
        </dialog>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
