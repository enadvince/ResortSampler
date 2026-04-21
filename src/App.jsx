import { useEffect, useMemo, useRef, useState, startTransition } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ChevronDown,
  Martini,
  Menu,
  Palmtree,
  Plane,
  Sailboat,
  Sparkles,
  Waves,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Dining", href: "#dining" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
];

const ROOM_CARDS = [
  {
    name: "Garden Villa",
    description: "Shaded courtyards, woven textures, and a private veranda wrapped in tropical greens.",
    rate: "From USD 420 / night",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ocean Suite",
    description: "Sunrise-facing interiors with a deep soaking tub and a horizon that feels within reach.",
    rate: "From USD 610 / night",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cliff Pool Suite",
    description: "Our signature hideaway with a cantilevered plunge pool above the Visayan Sea.",
    rate: "From USD 860 / night",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
  },
];

const AMENITIES = [
  { icon: Waves, label: "Infinity Pool" },
  { icon: Sparkles, label: "Spa & Wellness" },
  { icon: Palmtree, label: "Private Beach" },
  { icon: Martini, label: "Fine Dining" },
  { icon: Sailboat, label: "Water Sports" },
  { icon: Plane, label: "Airport Transfer" },
];

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    alt: "Clear tropical shoreline",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80",
    alt: "Resort pool at golden hour",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    alt: "Palm-lined jungle path",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80",
    alt: "Ocean waves rolling into shore",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=80",
    alt: "Sunlit breakfast setting",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1520483601560-389dff434fdf?auto=format&fit=crop&w=900&q=80",
    alt: "Open-air spa setting",
    className: "md:col-span-2 md:row-span-1",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 44 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
};

function SectionHeading({ kicker, title, copy, align = "left" }) {
  return (
    <motion.div
      {...fadeUp}
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title text-balance">{title}</h2>
      {copy ? (
        <p className="mt-5 text-base leading-8 text-ink-soft md:text-lg">{copy}</p>
      ) : null}
    </motion.div>
  );
}

function App() {
  const heroRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setNavSolid(latest > 32);
    });

    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const closeMenuOnResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", closeMenuOnResize);
    return () => window.removeEventListener("resize", closeMenuOnResize);
  }, [menuOpen]);

  const navClassName = useMemo(() => {
    const base =
      "fixed inset-x-0 top-0 z-50 transition-all duration-500";

    if (navSolid || menuOpen) {
      return `${base} border-b border-white/15 bg-[rgba(12,25,34,0.64)] backdrop-blur-xl`;
    }

    return `${base} bg-transparent`;
  }, [menuOpen, navSolid]);

  const handleFormSubmit = (event) => {
    event.preventDefault();
    startTransition(() => {
      setSubmitted(true);
    });
  };

  return (
    <div className="min-h-[100svh] overflow-x-hidden text-deep-navy">
      <header className={navClassName}>
        <div className="section-shell flex h-20 items-center justify-between">
          <a
            href="#top"
            className="font-display text-3xl tracking-[0.2em] text-white transition-opacity hover:opacity-80"
          >
            Alaya
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm tracking-[0.2em] text-white/84 uppercase transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#book"
              className="rounded-full border border-white/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-deep-navy transition hover:-translate-y-0.5 hover:bg-shell"
            >
              Book Now
            </a>
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10 md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-white/10 bg-[rgba(12,25,34,0.9)] px-6 pb-6 pt-4 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-sm uppercase tracking-[0.24em] text-white/84"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#book"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 rounded-full bg-white px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.24em] text-deep-navy"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main id="top">
        <section ref={heroRef} className="relative min-h-[100svh] overflow-clip">
          <motion.div
            style={{ y: heroY, scale: heroScale }}
            className="hero-image absolute inset-0"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_28%)]" />

          <div className="relative flex min-h-[100svh] items-center justify-center px-5 pb-24 pt-28 text-center sm:px-6 sm:pt-32">
            <motion.div
              style={{ y: heroTextY }}
              className="mx-auto max-w-4xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-white/80 sm:mb-6 sm:text-xs sm:tracking-[0.42em]">
                Cebu, Philippines
              </p>
              <h1 className="font-display text-[3.35rem] leading-[0.92] text-white text-balance sm:text-6xl md:text-8xl lg:text-[7.5rem]">
                Find Your Stillness
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/92 sm:mt-6 sm:max-w-2xl sm:text-base sm:leading-8 md:text-xl">
                A sanctuary of calm nestled in the heart of Cebu, where ocean horizons,
                slow mornings, and deeply personal hospitality shape every stay.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
                <a
                  href="#book"
                  className="w-full max-w-xs rounded-full bg-white px-7 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-deep-navy transition hover:-translate-y-0.5 hover:bg-shell sm:w-auto sm:tracking-[0.24em]"
                >
                  Reserve Your Stay
                </a>
                <a
                  href="#about"
                  className="w-full max-w-xs rounded-full border border-white/28 bg-black/10 px-7 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/10 sm:w-auto sm:tracking-[0.24em]"
                >
                  Discover Alaya
                </a>
              </div>
            </motion.div>
          </div>

          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.2, ease: "easeInOut" }}
            className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-white/78 sm:flex sm:text-[0.7rem] sm:tracking-[0.3em]"
          >
            Scroll
            <ChevronDown size={18} />
          </motion.a>
        </section>

        <section id="about" className="py-20 md:py-32">
          <div className="section-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeading
                kicker="Our Story"
                title="A family-founded retreat shaped by slow living and Visayan grace."
                copy="Alaya was imagined as an intimate coastal escape for travelers who crave quiet luxury without distance from place. Built by a Cebuano family with a deep love for the island, the resort honors the rhythm of the sea, the generosity of Visayan hospitality, and the restorative beauty of unhurried days. Here, every path opens to water, every detail is tactile, and every stay is designed to feel grounding, warm, and deeply personal."
              />
            </div>

            <motion.div
              {...fadeUp}
              className="overflow-hidden rounded-[2rem] shadow-float"
            >
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                alt="Tropical resort walkway with palms"
                className="h-[20rem] w-full object-cover sm:h-[28rem] lg:h-[36rem]"
              />
            </motion.div>
          </div>
        </section>

        <section id="rooms" className="py-20 md:py-32">
          <div className="section-shell">
            <SectionHeading
              kicker="Rooms & Suites"
              title="Private sanctuaries that open gently to sea, garden, and sky."
              copy="Each suite layers natural materials, handcrafted details, and generous open-air spaces to create a stay that feels both refined and rooted in the island."
            />

            <div className="mt-12 grid gap-6 md:mt-14 md:gap-8 lg:grid-cols-3">
              {ROOM_CARDS.map((room, index) => (
                <motion.article
                  key={room.name}
                  {...fadeUp}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -10 }}
                  className="overflow-hidden rounded-[1.75rem] bg-white/78 shadow-[0_14px_45px_rgba(16,37,49,0.08)] backdrop-blur-sm"
                >
                  <div className="overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-64 w-full object-cover transition duration-700 hover:scale-105 sm:h-72 lg:h-80"
                    />
                  </div>
                  <div className="space-y-4 px-6 py-7 sm:px-7 sm:py-8">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[2rem] leading-none text-deep-navy sm:text-3xl">{room.name}</h3>
                      <span className="pt-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-deep-ocean/80 sm:text-xs sm:tracking-[0.2em]">
                        Stay
                      </span>
                    </div>
                    <p className="text-sm leading-7 text-ink-soft">{room.description}</p>
                    <p className="text-sm font-semibold tracking-[0.12em] text-deep-ocean uppercase sm:tracking-[0.14em]">
                      {room.rate}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="amenities" className="py-20 md:py-32">
          <div className="section-shell">
            <SectionHeading
              kicker="Amenities"
              title="Everything around you is designed to restore the senses."
              copy="Thoughtful experiences unfold across the property, from sunrise swims and sea-facing treatments to effortless arrivals from the airport."
              align="center"
            />

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-14 md:gap-5 md:grid-cols-3">
              {AMENITIES.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    {...fadeUp}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex min-h-36 flex-col items-center justify-center rounded-[1.75rem] border border-white/40 bg-white/82 px-6 py-8 text-center shadow-[0_18px_50px_rgba(16,37,49,0.06)] backdrop-blur-sm sm:min-h-44"
                  >
                    <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-shell text-deep-ocean sm:mb-5 sm:h-16 sm:w-16">
                      <Icon size={28} strokeWidth={1.6} />
                    </span>
                    <p className="text-sm font-medium tracking-[0.1em] text-deep-navy uppercase sm:tracking-[0.12em]">
                      {item.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="dining" className="py-20 md:py-32">
          <div className="section-shell">
            <motion.div
              {...fadeUp}
              className="dining-image overflow-hidden rounded-[2rem] px-5 py-14 text-white shadow-float sm:px-8 sm:py-20 md:px-16 md:py-28"
            >
              <div className="max-w-2xl">
                <p className="section-kicker !text-white/65">Dining</p>
                <h2 className="font-display text-4xl leading-none text-balance sm:text-5xl md:text-6xl">
                  Farm to Table, Sea to Plate.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/92 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
                  At Luntian, the resort&apos;s signature restaurant, menus follow the
                  island&apos;s natural abundance. Line-caught seafood, heirloom produce,
                  and wood-fired cooking come together in meals that feel elegant,
                  elemental, and unmistakably Cebu.
                </p>
                <a
                  href="#book"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-shell transition hover:gap-3 hover:text-white sm:tracking-[0.2em]"
                >
                  View Menu <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="gallery" className="py-20 md:py-32">
          <div className="section-shell">
            <SectionHeading
              kicker="Gallery"
              title="Moments in light, water, texture, and tide."
              copy="A glimpse into the slower, softer rhythm of life at Alaya."
              align="center"
            />

            <div className="mt-12 grid auto-rows-[200px] gap-4 sm:auto-rows-[220px] sm:gap-5 md:mt-14 md:grid-cols-4">
              {GALLERY_IMAGES.map((image, index) => (
                <motion.figure
                  key={image.src}
                  {...fadeUp}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`gallery-card overflow-hidden rounded-[1.6rem] ${image.className}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover"
                  />
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="py-20 md:py-32">
          <div className="section-shell">
            <div className="grid gap-12 rounded-[2rem] bg-white/84 px-5 py-8 shadow-float backdrop-blur-sm sm:px-6 sm:py-10 md:px-10 md:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
              <div>
                <SectionHeading
                  kicker="Book Now"
                  title="Reserve Your Stay"
                  copy="Tell us how you&apos;d like your time in Cebu to unfold, and we&apos;ll prepare a stay shaped around rest, good food, and ocean air."
                />

                <motion.div
                  {...fadeUp}
                  className="mt-8 space-y-5 border-t border-deep-navy/10 pt-8 text-sm leading-7 text-ink-soft sm:mt-10"
                >
                  <p>
                    <span className="font-semibold uppercase tracking-[0.16em] text-deep-ocean">
                      Call
                    </span>
                    <br />
                    +63 32 555 0198
                  </p>
                  <p>
                    <span className="font-semibold uppercase tracking-[0.16em] text-deep-ocean">
                      Email
                    </span>
                    <br />
                    reservations@alayaresort.com
                  </p>
                  <p>
                    <span className="font-semibold uppercase tracking-[0.16em] text-deep-ocean">
                      Visit
                    </span>
                    <br />
                    Punta Enga&ntilde;o Coast Road, Lapu-Lapu City, Cebu, Philippines
                  </p>
                </motion.div>
              </div>

              <motion.form
                {...fadeUp}
                onSubmit={handleFormSubmit}
                className="rounded-[1.75rem] bg-ivory/92 px-5 py-5 sm:px-6 sm:py-6 md:px-8 md:py-8"
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <label>
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-deep-ocean/75">
                      Name
                    </span>
                    <input type="text" placeholder="Your name" className="field" required />
                  </label>
                  <label>
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-deep-ocean/75">
                      Email
                    </span>
                    <input type="email" placeholder="you@example.com" className="field" required />
                  </label>
                  <label>
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-deep-ocean/75">
                      Check-In
                    </span>
                    <input type="date" className="field" required />
                  </label>
                  <label>
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-deep-ocean/75">
                      Check-Out
                    </span>
                    <input type="date" className="field" required />
                  </label>
                  <label>
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-deep-ocean/75">
                      Guests
                    </span>
                    <input type="number" min="1" placeholder="2" className="field" required />
                  </label>
                  <label className="md:col-span-2">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-deep-ocean/75">
                      Message
                    </span>
                    <textarea
                      rows="4"
                      placeholder="Share your preferred dates, occasion, or room style."
                      className="field resize-none"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-deep-navy px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:-translate-y-0.5 hover:bg-deep-ocean sm:min-w-52 sm:w-auto sm:tracking-[0.24em]"
                >
                  {submitted ? "Inquiry Received" : "Send Inquiry"}
                </button>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.p
                      key="thanks"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className="mt-4 text-sm leading-7 text-ink-soft"
                    >
                      Thank you. Our reservations team will be in touch shortly with
                      availability and curated stay options.
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </motion.form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-charcoal py-12 text-white">
        <div className="section-shell grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-display text-3xl tracking-[0.18em]">Alaya</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-white/68">
              Quiet luxury on Cebu&apos;s coastline, crafted for slower days, sea air,
              and meaningful rest.
            </p>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs uppercase tracking-[0.22em] text-white/74">
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href} className="transition hover:text-white">
                  {item.label}
                </a>
              ))}
              <a href="#book" className="transition hover:text-white">
                Book Now
              </a>
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-white/56">
              &copy; 2025 Alaya Resort & Spa. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
