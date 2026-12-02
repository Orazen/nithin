"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Words } from "@/components/Heading";
import { ABOUT, CLIENTS, CONTACT, FILTERS, QUOTES, SERVICES, SITE, STEPS, WORK } from "@/data/site";
import { buildScene } from "@/lib/build";

function SectionFrame({
  id,
  name,
  className,
  children,
}: {
  id: string;
  name: string;
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    let scene: ReturnType<typeof buildScene> | null = null;
    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 78%",
      once: true,
      onEnter: () => {
        scene = buildScene(node, {
          count: 10,
          label: name,
          layers: Math.max(42, node.querySelectorAll("[data-b]").length * 7),
          every: 0.055,
          fillEvery: 0.11,
          status: node.querySelector<HTMLElement>(".sec-status"),
        });
      },
    });

    return () => {
      trigger.kill();
      scene?.tl.kill();
      scene?.layer.remove();
    };
  }, [name]);

  return (
    <section id={id} className={className} data-scene="" ref={root}>
      {children}
      <div className="status sec-status" aria-live="polite">
        <i />
        <span className="st-text" />
        <span className="st-bar"><b /></span>
      </div>
    </section>
  );
}

function SectionHead({
  index,
  label,
  title,
  detail,
}: {
  index: string;
  label: string;
  title: string[];
  detail: string;
}) {
  return (
    <div className="sec-head">
      <p className="label" data-b="fade" data-label={label}>{index} / {label}</p>
      <h2 className="sec-title"><Words lines={title} /></h2>
      <p className="sec-line" data-b="fade" data-label="Introduction">{detail}</p>
    </div>
  );
}

function ClientsStrip() {
  const repeated = CLIENTS.concat(CLIENTS);

  return (
    <section className="clients" aria-label="Technology stack">
      <p className="label">Tools across the stack</p>
      <div className="marquee">
        <div className="mq-track">
          {repeated.map((tool, index) => (
            <span key={index}>
              <i style={{ "--c": "var(--c" + ((index % 6) + 1) + ")" } as CSSProperties} />
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkStand({ visual, tone, index }: { visual: string; tone: number; index: number }) {
  const style = { background: "var(--c" + tone + ")" } as CSSProperties;

  if (visual === "rag") {
    return (
      <div className="stand stand-rag" style={style} aria-hidden="true">
        <div className="stand-top"><span>FLOW / 0{index + 1}</span><span>HYBRID SEARCH</span></div>
        <div className="stand-flow">
          <span>sources</span><b>→</b><strong>retrieve</strong><b>→</b><span>answer</span>
        </div>
        <div className="stand-foot"><i /><i /><i /><span>context, ranked and ready</span></div>
      </div>
    );
  }

  if (visual === "sql") {
    return (
      <div className="stand stand-sql" style={style} aria-hidden="true">
        <div className="stand-top"><span>FLOW / 0{index + 1}</span><span>TEXT2SQL</span></div>
        <div className="stand-query">“Show results by month”</div>
        <div className="stand-code"><b>SELECT</b> month, total<br /><b>FROM</b> records<br /><b>GROUP BY</b> month</div>
        <div className="stand-foot"><span>question</span><i>→</i><span>query</span><i>→</i><span>result</span></div>
      </div>
    );
  }

  return (
    <div className="stand stand-api" style={style} aria-hidden="true">
      <div className="stand-top"><span>FLOW / 0{index + 1}</span><span>BACKEND</span></div>
      <div className="stand-flow">
        <span>request</span><b>→</b><strong>worker</strong><b>→</b><span>response</span>
      </div>
      <div className="stand-foot"><span>POST /api</span><i /><span>200 · JSON</span></div>
    </div>
  );
}

function WorkSection() {
  const [filter, setFilter] = useState("All");
  const work = filter === "All" ? WORK : WORK.filter((item) => item.kind === filter);

  return (
    <SectionFrame id="work" name="Selected work" className="work">
      <SectionHead
        index="01"
        label="Experience focus"
        title={["From useful data to", "useful [answers]."]}
        detail="Selected responsibilities from Nithin's Python Developer role at Solix Technologies, 2024–present."
      />
      <div className="work-tools">
        <span className="work-context">Solix Technologies · Hyderabad, India</span>
        <div className="filters" role="group" aria-label="Filter experience areas">
          {FILTERS.map((item) => {
            const count = item === "All" ? WORK.length : WORK.filter((workItem) => workItem.kind === item).length;
            return (
              <button
                type="button"
                key={item}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}<sup>{count}</sup>
              </button>
            );
          })}
        </div>
      </div>
      <div className="wk-grid">
        {work.map((item, index) => (
          <article className={"wk-card" + (index % 2 === 0 ? " wide" : "")} key={item.id} data-b="pop" data-label={item.name}>
            <div className="wk-media">
              <WorkStand visual={item.visual} tone={item.tone} index={index} />
              <span className="wk-chip"><b>{item.stack[0]}</b></span>
            </div>
            <div className="wk-cap">
              <h3>{item.name}</h3>
              <p>{item.what}</p>
              <span className="wk-meta">Solix Technologies · {item.period}</span>
              <span className="go" aria-hidden="true">↗</span>
            </div>
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}

function AboutSection() {
  return (
    <SectionFrame id="about" name="About" className="about">
      <div className="ab-photo" data-b="scan" data-label="Portrait" style={{ background: "radial-gradient(circle at 50% 38%, #fff8, transparent 62%), var(--c5)" }}>
        <Image
          src={ABOUT.photo}
          alt="Nithin Emmanuel"
          width={600}
          height={800}
          style={{ objectFit: "contain", borderRadius: 0, filter: "drop-shadow(0 16px 18px rgba(20,24,40,.16))" }}
        />
        <span className="ab-note"><b>Python</b> · GenAI</span>
      </div>
      <div className="ab-main">
        <p className="label" data-b="fade" data-label="About">02 / About Nithin</p>
        <h2 className="sec-title"><Words lines={["Backend thinking.", "[GenAI] curiosity."]} /></h2>
        <p className="ab-lead" data-b="fade" data-label="Biography">{ABOUT.lead}</p>
        <dl className="ab-facts">
          {ABOUT.facts.map(([label, value], index) => (
            <div key={label} data-b="fade" data-label={label}>
              <dt>{label}</dt>
              <dd style={{ "--c": "var(--c" + ((index % 6) + 1) + ")" } as CSSProperties}>{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="ab-tools" aria-label="Skills">
          {ABOUT.tools.map((tool, index) => (
            <li key={tool} style={{ "--c": "var(--c" + ((index % 6) + 1) + ")" } as CSSProperties}>{tool}</li>
          ))}
        </ul>
      </div>
    </SectionFrame>
  );
}

function ServicesSection() {
  return (
    <SectionFrame id="services" name="Services" className="services">
      <SectionHead
        index="03"
        label="What I build"
        title={["Systems with a", "clear [job to do]."]}
        detail="A practical mix of Python engineering and GenAI application work, grounded in Nithin's published experience and skills."
      />
      <div className="sv-grid">
        {SERVICES.map((service, index) => (
          <article className={"sv-tile t" + service.tone} key={service.title} data-b="pop" data-label={service.title}>
            <span className="sv-bg" style={{ background: "var(--c" + service.tone + ")" }} />
            <span className="label">0{index + 1} / 03</span>
            <span className="service-glyph" aria-hidden="true">{["↗", "⌘", "⌁"][index]}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}

function ProcessMotion() {
  useEffect(() => {
    if (window.matchMedia("(max-width: 900px), (prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const section = document.querySelector<HTMLElement>(".process");
    const track = section?.querySelector<HTMLElement>(".pr-track");
    if (!section || !track) return;

    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return null;
}

function ProcessSection() {
  return (
    <SectionFrame id="process" name="Process" className="process">
      <ProcessMotion />
      <SectionHead
        index="04"
        label="A practical process"
        title={["From a clear question", "to a [reliable system]."]}
        detail="Understand the data, choose a useful path, build the service, and evaluate it against real needs."
      />
      <div className="pr-bar"><b /></div>
      <div className="pr-track">
        {STEPS.map((step, index) => (
          <article className="pr-card" key={step.title} data-b="fade" data-label={step.title}>
            <span className="pr-dot" style={{ background: "var(--c" + step.tone + ")" }} />
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <span className="pr-out">{step.out}</span>
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}

function PrinciplesSection() {
  const [index, setIndex] = useState(0);
  const quote = QUOTES[index];
  const next = () => setIndex((current) => (current + 1) % QUOTES.length);
  const previous = () => setIndex((current) => (current + QUOTES.length - 1) % QUOTES.length);

  return (
    <SectionFrame id="principles" name="Engineering principles" className="quotes">
      <SectionHead
        index="05"
        label="Engineering principles"
        title={["The details make", "the [difference]."]}
        detail="A few ideas that guide how Nithin approaches GenAI and backend work."
      />
      <div className={"q-tile t" + quote.tone} style={{ backgroundColor: "var(--c" + quote.tone + ")" }} data-b="fade" data-label={quote.label}>
        <p className="label">Build notes · {quote.label}</p>
        <p className="q-text">“{quote.text}”</p>
        <div className="q-foot">
          <div className="q-who"><b>Engineering principle</b><span>From Nithin's approach</span></div>
          <div className="q-nav">
            <span className="q-count">{String(index + 1).padStart(2, "0")} / {String(QUOTES.length).padStart(2, "0")}</span>
            <button type="button" aria-label="Previous principle" onClick={previous}>←</button>
            <button type="button" aria-label="Next principle" onClick={next}>→</button>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}

function ContactSection() {
  return (
    <SectionFrame id="contact" name="Contact" className="contact">
      <div className="ct-tile" data-b="fade" data-label="Contact">
        <p className="label">06 / Get in touch</p>
        <h2 className="ct-big"><Words lines={CONTACT.big} /></h2>
        <p className="ct-line">{CONTACT.line}</p>
        <div className="ct-row">
          <a className="ct-mail" href={"mailto:" + CONTACT.email}>{CONTACT.email} ↗</a>
          <p className="ct-time"><i /><b>{CONTACT.city}</b><span>{CONTACT.zone}</span></p>
        </div>
      </div>
      <footer className="ct-foot">
        <span className="ct-name">{SITE.version}</span>
        <nav aria-label="Social links">
          {CONTACT.socials.map(([label, href]) => (
            <a href={href} key={label} target="_blank" rel="noreferrer noopener">{label} ↗</a>
          ))}
          <a href="#top">Back to top ↑</a>
        </nav>
      </footer>
    </SectionFrame>
  );
}

export function PortfolioSections() {
  return (
    <>
      <ClientsStrip />
      <WorkSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <PrinciplesSection />
      <ContactSection />
    </>
  );
}
