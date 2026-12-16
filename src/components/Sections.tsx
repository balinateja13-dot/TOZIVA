import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import type { Service } from "../data/services";
import type { Industry } from "../data/industries";
import type { Article } from "../data/articles";
import { publicAsset } from "../utils/publicAsset";
import { Reveal } from "./Reveal";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  light?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading ${light ? "on-dark" : ""} ${align === "center" ? "text-center" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p className="section-lede">{description}</p>}
    </div>
  );
}

export function HeroSection({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  actions,
  theme = "dark",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image?: string;
  imageAlt?: string;
  actions?: ReactNode;
  theme?: "dark" | "light";
  children?: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <section className={`hero hero-${theme}`}>
      {image && (
        <motion.div
          className="hero-art"
          role="img"
          aria-label={imageAlt}
          style={{ backgroundImage: `url("${publicAsset(image)}")` }}
          initial={reduceMotion ? false : { scale: 1.035, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      )}
      <div className="hero-overlay" />
      <Container className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <Eyebrow light={theme === "dark"}>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p className="hero-description">{description}</p>
          {actions && <div className="hero-actions">{actions}</div>}
        </motion.div>
      </Container>
      {children}
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  theme = "light",
  image,
  imageAlt,
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  theme?: "dark" | "light";
  image?: string;
  imageAlt?: string;
  actions?: ReactNode;
}) {
  return (
    <section className={`page-hero page-hero-${theme} ${image ? "page-hero-with-image" : ""}`}>
      {image && <div className="page-hero-art" role="img" aria-label={imageAlt} style={{ backgroundImage: `url("${publicAsset(image)}")` }} />}
      <Container className="page-hero-inner">
        <Eyebrow light={theme === "dark"}>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
        {actions}
      </Container>
    </section>
  );
}

export function ServiceCard({ service, dark = false }: { service: Service; dark?: boolean }) {
  const Icon = service.icon;
  return (
    <Reveal className={`service-card ${dark ? "service-card-dark" : ""}`}>
      <div className="card-kicker"><span>{service.number}</span><Icon size={28} strokeWidth={1.5} aria-hidden="true" /></div>
      <h3>{service.title}</h3>
      <p>{service.shortDescription}</p>
      <Link to={`/services/${service.slug}`} className="text-link">Explore the service <ArrowRight size={16} aria-hidden="true" /></Link>
    </Reveal>
  );
}

export function IndustryCard({ industry, index }: { industry: Industry; index: number }) {
  return (
    <Reveal className="industry-card">
      <div className="industry-image" role="img" aria-label={industry.imageAlt} style={{ backgroundImage: `url("${publicAsset(industry.image)}")` }}>
        <span className="industry-index">0{index + 1}</span>
      </div>
      <div className="industry-copy">
        <h3>{industry.title}</h3>
        <p>{industry.description}</p>
        <ul>{industry.focus.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </Reveal>
  );
}

export function InsightCard({ article }: { article: Article }) {
  return (
    <Reveal className="insight-card">
      <Link className="insight-image" to={`/insights/${article.slug}`} aria-label={`Read ${article.title}`}>
        <img src={publicAsset(article.image)} alt={article.imageAlt} loading="lazy" />
        <span>{article.category}</span>
      </Link>
      <div className="insight-copy">
        <p className="insight-meta">ILLUSTRATIVE SAMPLE <i /> {article.readingMinutes} MIN READ</p>
        <h3><Link to={`/insights/${article.slug}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <Link className="text-link" to={`/insights/${article.slug}`}>Read the article <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </Reveal>
  );
}

export function CTASection({
  eyebrow = "BUILD WHAT COMES NEXT",
  title,
  description,
  to = "/contact",
  label = "Start a conversation",
  image,
  theme = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  to?: string;
  label?: string;
  image?: string;
  theme?: "dark" | "light";
}) {
  return (
    <section className={`cta-section cta-${theme}`} style={image ? { backgroundImage: `linear-gradient(90deg, rgba(7,12,22,.95), rgba(7,12,22,.58)), url("${publicAsset(image)}")` } : undefined}>
      <Container className="cta-inner">
        <Eyebrow light={theme === "dark"}>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
        <Link className={`button ${theme === "dark" ? "button-gold" : "button-navy"}`} to={to}>{label} <ArrowRight size={17} aria-hidden="true" /></Link>
      </Container>
    </section>
  );
}

export function ProcessTimeline({ light = true }: { light?: boolean }) {
  const steps = [
    ["01", "Discover", "Understand the business, its people and the opportunity."],
    ["02", "Strategize", "Define priorities, test assumptions and align on direction."],
    ["03", "Architect", "Shape the roadmap, operating model and execution plan."],
    ["04", "Execute", "Put the plan into practice, learn and adapt as you go."],
    ["05", "Scale", "Strengthen what works and build for sustainable growth."],
  ];
  return (
    <div className={`process-track ${light ? "process-light" : ""}`}>
      {steps.map(([number, title, description], index) => (
        <Reveal key={number} delay={index * 0.08} className="process-step">
          <span className="process-dot">{number}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; to?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          {index > 0 && <span className="breadcrumb-divider">/</span>}
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageTransition({ children, pathname }: { children: ReactNode; pathname: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      key={pathname}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollTopButton() {
  return (
    <button className="back-to-top" type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <ArrowUpRight size={17} aria-hidden="true" />
    </button>
  );
}
