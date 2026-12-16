import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { CTASection, Container, HeroSection, InsightCard, ProcessTimeline, SectionHeading, ServiceCard } from "../components/Sections";
import { Seo } from "../components/Seo";
import { articles } from "../data/articles";
import { industries } from "../data/industries";
import { services } from "../data/services";
import { site } from "../data/site";
import { publicAsset } from "../utils/publicAsset";

export function HomePage() {
  return (
    <>
      <Seo
        title={`${site.name} — Build. Advise. Solve. Scale.`}
        description={site.description}
        path="/"
      />
      <main>
        <HeroSection
          eyebrow="STRATEGY · INNOVATION · GROWTH"
          title={<>Ideas deserve more than inspiration.<br /><em>They deserve execution.</em></>}
          description="We help founders and businesses transform ideas into structured, scalable and sustainable ventures through strategic advisory, technology, financial thinking and practical execution."
          image="/images/hero-gateway.webp"
          imageAlt="Original gold-lit architectural gateway on a path toward the horizon"
          actions={
            <>
              <Link className="button button-gold" to="/services">Explore our services <ArrowRight size={17} /></Link>
              <Link className="button button-outline" to="/contact">Start a conversation</Link>
            </>
          }
        >
          <a className="scroll-cue" href="#introduction" aria-label="Scroll to explore"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></a>
          <div className="hero-signature"><b>{site.tagline}</b><span>{site.philosophy}</span></div>
        </HeroSection>

        <section className="intro-section section-light" id="introduction">
          <Container className="intro-grid">
            <div>
              <p className="eyebrow eyebrow-dark">ABOUT TOZIVA GROUP</p>
              <h2>Building what<br /><em>comes next.</em></h2>
            </div>
            <div className="intro-copy">
              <span className="gold-rule" />
              <p className="lead-copy">A multidisciplinary business advisory and venture-building firm.</p>
              <p>We bring strategic clarity, technology-led transformation and hands-on execution together to help founders and businesses create sustainable growth.</p>
              <Link className="text-link" to="/about">Get to know us <ArrowRight size={16} /></Link>
            </div>
          </Container>
        </section>

        <section className="services-section section-dark" id="services">
          <Container>
            <SectionHeading
              eyebrow="OUR SERVICES"
              title={<>One partner. <em>Multiple capabilities.</em></>}
              description="Thoughtful advice and practical partnership, shaped around the work that matters."
              light
            />
            <div className="services-grid">{services.map(service => <ServiceCard key={service.slug} service={service} dark />)}</div>
            <div className="section-foot-action"><Link className="button button-outline" to="/services">Explore all services <ArrowRight size={17} /></Link></div>
          </Container>
        </section>

        <section className="who-section section-light">
          <Container>
            <SectionHeading
              eyebrow="WHO WE SERVE"
              title={<>Different ambitions.<br /><em>One thoughtful partner.</em></>}
              description="We work alongside people building what comes next — at every stage of the journey."
            />
            <div className="who-grid">
              {industries.slice(0, 3).map((industry, index) => (
                <Link className="who-card" key={industry.title} to="/industries">
                  <img src={publicAsset(industry.image)} alt={industry.imageAlt} loading="lazy" />
                  <span>0{index + 1} / {industry.title}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
            <Link className="text-link" to="/industries">See who we work with <ArrowRight size={16} /></Link>
          </Container>
        </section>

        <section className="approach-section section-dark">
          <Container>
            <SectionHeading
              eyebrow="OUR APPROACH"
              title={<>From vision <em>to execution.</em></>}
              description="A clear, collaborative path from understanding the opportunity to building lasting momentum."
              light
            />
            <ProcessTimeline light={false} />
          </Container>
        </section>

        <section className="studio-preview section-light">
          <Container className="studio-preview-grid">
            <div className="studio-preview-image">
              <img src={publicAsset("/images/venture-ecosystem.webp")} alt="A connected business ecosystem represented by a luminous city and network" loading="lazy" />
              <span>A connected ecosystem for ideas to grow</span>
            </div>
            <div className="studio-preview-copy">
              <p className="eyebrow eyebrow-dark">VENTURE STUDIO</p>
              <h2>We don’t just advise.<br /><em>We build alongside you.</em></h2>
              <p>For ambitious ideas that need more than a plan, our venture studio helps shape opportunities into durable, real-world businesses.</p>
              <Link className="button button-navy" to="/venture-studio">Explore the venture studio <ArrowRight size={17} /></Link>
            </div>
          </Container>
        </section>

        <section className="why-section section-cream">
          <Container className="why-grid">
            <div>
              <p className="eyebrow eyebrow-dark">WHY TOZIVA GROUP</p>
              <h2>Strategic thinking.<br /><em>Practical execution.</em></h2>
              <p className="why-lede">Connect the ambition to the work — with clear priorities, the right capabilities and progress your team can carry forward.</p>
            </div>
            <ul className="check-list">
              <li><Check size={17} />Advice that connects to execution</li>
              <li><Check size={17} />Cross-functional capabilities in one place</li>
              <li><Check size={17} />Work shaped around your context</li>
              <li><Check size={17} />Knowledge built into your team</li>
            </ul>
          </Container>
        </section>

        <section className="insights-preview section-light">
          <Container>
            <SectionHeading
              eyebrow="FIELD NOTES"
              title={<>Questions worth <em>thinking about.</em></>}
              description="Practical perspectives for people building businesses and shaping what comes next."
            />
            <div className="insights-grid">{articles.slice(0, 3).map(article => <InsightCard key={article.slug} article={article} />)}</div>
            <div className="section-foot-action"><Link className="text-link" to="/insights">Visit the insights journal <ArrowRight size={16} /></Link></div>
          </Container>
        </section>

        <CTASection
          eyebrow="THE NEXT CHAPTER STARTS HERE"
          title={<>Have an idea worth<br /><em>putting into motion?</em></>}
          description="Tell us what you are working on. We’ll find a useful place to begin."
          image="/images/hero-gateway.webp"
          label="Let’s talk"
        />
      </main>
    </>
  );
}
