import { ArrowRight, Compass, Lightbulb, Network, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Container, PageHero, SectionHeading } from "../components/Sections";
import { Reveal } from "../components/Reveal";
import { Seo } from "../components/Seo";
import { site } from "../data/site";
import { publicAsset } from "../utils/publicAsset";

const pathways = [
  { title: "Idea validation", detail: "Explore customer needs, test key assumptions and make an evidence-led decision about the opportunity.", icon: Compass },
  { title: "Business model development", detail: "Shape a clear proposition, revenue logic and operating model around the customer problem.", icon: Lightbulb },
  { title: "Market research", detail: "Understand market conditions, alternatives and the questions that matter before you invest further.", icon: Network },
  { title: "Venture planning", detail: "Translate what you learn into an achievable build plan, near-term milestones and decision points.", icon: Sparkles },
];

export function VentureStudioPage() {
  return (
    <>
      <Seo title={`Venture Studio — ${site.name}`} description="A hands-on venture-building partnership for exploring, shaping and building new businesses." path="/venture-studio" />
      <main>
        <PageHero
          eyebrow="TOZIVA GROUP VENTURE STUDIO"
          title={<>From possibility<br />to <em>something real.</em></>}
          description="We partner with founders and organizations to discover, validate and build new ventures — with strategy and execution in the same room."
          theme="dark"
          image="/images/hero-gateway.webp"
          imageAlt="Original artwork of a gold-lit path leading through a gateway"
          actions={<Link className="button button-gold" to="/contact?interest=Venture%20Studio%20Partnership">Explore a partnership <ArrowRight size={17} /></Link>}
        />
        <section className="story-section section-light">
          <Container className="story-grid">
            <div><p className="eyebrow eyebrow-dark">THE STUDIO MODEL</p><h2>Build with intent.<br /><em>Learn as you go.</em></h2></div>
            <div className="story-copy"><p className="lead-copy">A venture studio is a practical environment for turning ideas into independent, useful businesses.</p><p>We combine opportunity discovery, strategic design and hands-on building. Each path is different: some begin with a founder’s insight, others with an unmet customer need or a new way to solve an old problem.</p><p>We test assumptions early, make decisions with evidence and build the capabilities needed to move forward.</p></div>
          </Container>
        </section>
        <section className="studio-pathways section-dark">
          <Container>
            <SectionHeading eyebrow="INNOVATION PATHWAYS" title={<>Different routes.<br /><em>One focus on evidence.</em></>} description="A focused set of capabilities can be brought together as the venture takes shape." light />
            <div className="pathway-grid">
              {pathways.map((pathway, index) => {
                const Icon = pathway.icon;
                return <Reveal key={pathway.title} className="pathway-card" delay={index * 0.06}><span>0{index + 1}</span><Icon size={28} /><h3>{pathway.title}</h3><p>{pathway.detail}</p></Reveal>;
              })}
            </div>
          </Container>
        </section>
        <section className="studio-image-break" aria-label="Venture studio ecosystem">
          <img src={publicAsset("/images/venture-ecosystem.webp")} alt="Original illustration of a connected ecosystem for venture growth" loading="lazy" />
          <div><span>IDEAS GROW STRONGER</span><p>When strategy, talent and action connect.</p></div>
        </section>
        <section className="studio-capabilities section-cream">
          <Container>
            <SectionHeading eyebrow="WHAT WE BUILD TOGETHER" title={<>From first question<br /><em>to a venture plan.</em></>} />
            <div className="studio-capability-grid">
              <article><span>01</span><h3>Technology enablement</h3><p>Connect the right technology choices to the venture’s business model and operating needs.</p></article>
              <article><span>02</span><h3>Growth strategy</h3><p>Define how to reach customers, learn from adoption and strengthen what works.</p></article>
              <article><span>03</span><h3>Strategic partnerships</h3><p>Identify the relationships, capabilities and stakeholders that could help a venture move forward.</p></article>
            </div>
          </Container>
        </section>
        <section className="partnership-section section-light">
          <Container>
            <SectionHeading eyebrow="PARTNERSHIP OPPORTUNITIES" title={<>Build together, <em>from wherever you begin.</em></>} description="We work with people who see an opportunity and are ready to do the work to understand it." />
            <div className="partnership-grid">
              <article><span>FOR FOUNDERS</span><h3>Build your next venture</h3><p>Bring a problem worth solving. We can help you pressure-test the idea and plan a strong first move.</p></article>
              <article><span>FOR BUSINESSES</span><h3>Explore new growth</h3><p>Bring a market shift, customer signal or internal capability. We can help turn it into a venture pathway.</p></article>
              <article><span>FOR OPERATORS</span><h3>Bring expertise to the build</h3><p>Bring your perspective to a collaborative process grounded in real-world execution.</p></article>
            </div>
          </Container>
        </section>
        <section className="mini-cta section-dark">
          <Container className="mini-cta-row"><h2>Have an opportunity <em>you can’t ignore?</em></h2><Link className="button button-gold" to="/contact?interest=Venture%20Studio%20Partnership">Start a conversation <ArrowRight size={17} /></Link></Container>
        </section>
      </main>
    </>
  );
}
