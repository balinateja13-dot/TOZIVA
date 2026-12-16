import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Breadcrumbs, Container, PageHero, ProcessTimeline, SectionHeading, ServiceCard } from "../components/Sections";
import { Seo } from "../components/Seo";
import { servicePath, services } from "../data/services";
import { site } from "../data/site";

export function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const service = services.find(item => item.slug === slug);

  if (!service) return <Navigate to="/404" replace />;
  const related = service.related.map(id => services.find(item => item.slug === id)).filter(item => item !== undefined);

  return (
    <>
      <Seo
        title={`${service.title} — ${site.name}`}
        description={service.description}
        path={servicePath(service.slug)}
      />
      <main>
        <PageHero
          eyebrow={service.title.toUpperCase()}
          title={<>{service.headline[0]}<br /><em>{service.headline[1]}</em></>}
          description={service.description}
          theme="dark"
          image={service.image}
          imageAlt={service.imageAlt}
        />
        <section className="story-section section-light">
          <Container className="story-grid">
            <div><Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: service.shortTitle }]} /><p className="eyebrow eyebrow-dark">THE OPPORTUNITY</p><h2>Make the next move <em>with confidence.</em></h2></div>
            <div className="story-copy"><p className="lead-copy">{service.shortDescription}</p><p>{service.overview}</p><Link className="text-link" to="/contact">Discuss this capability <ArrowRight size={16} /></Link></div>
          </Container>
        </section>
        <section className="service-detail-section section-cream">
          <Container>
            <SectionHeading eyebrow="THE CHALLENGE" title={<>What this work <em>can address.</em></>} description="Every engagement is scoped to the specific context, goals and constraints of your business." />
            <div className="problem-grid">
              {service.problems.map((problem, index) => <article key={problem}><span>0{index + 1}</span><p>{problem}</p></article>)}
            </div>
          </Container>
        </section>
        <section className="capabilities-section section-light">
          <Container className="capabilities-grid">
            <div><p className="eyebrow eyebrow-dark">HOW WE CAN HELP</p><h2>Capabilities for <em>real progress.</em></h2><p>{service.overview}</p></div>
            <div className="capability-lists">
              <div><h3>Capabilities</h3><ul>{service.capabilities.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul></div>
              <div><h3>Possible deliverables</h3><ul>{service.deliverables.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul></div>
            </div>
          </Container>
        </section>
        <section className="approach-section section-dark">
          <Container>
            <SectionHeading eyebrow="HOW WE WORK" title={<>A shared path <em>to progress.</em></>} description="The steps are adapted to the engagement — we keep the objective and decisions visible throughout." light />
            <ProcessTimeline light={false} />
          </Container>
        </section>
        <section className="outcomes-section section-cream">
          <Container>
            <SectionHeading eyebrow="INTENDED OUTCOMES" title={<>What good progress <em>can look like.</em></>} />
            <div className="outcome-grid">{service.outcomes.map((outcome, index) => <article key={outcome}><span>0{index + 1}</span><p>{outcome}</p><ArrowUpRight size={17} /></article>)}</div>
          </Container>
        </section>
        {related.length > 0 && (
          <section className="related-section section-light">
            <Container>
              <SectionHeading eyebrow="RELATED CAPABILITIES" title={<>Bring the right work <em>together.</em></>} />
              <div className="services-grid">{related.map(item => <ServiceCard key={item.slug} service={item} />)}</div>
            </Container>
          </section>
        )}
        <section className="mini-cta section-dark">
          <Container className="mini-cta-row"><h2>Let’s talk about <em>{service.shortTitle.toLowerCase()}.</em></h2><Link className="button button-gold" to="/contact">Start a conversation <ArrowRight size={17} /></Link></Container>
        </section>
      </main>
    </>
  );
}
