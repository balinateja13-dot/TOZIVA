import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumbs, Container, PageHero, ProcessTimeline, SectionHeading, ServiceCard } from "../components/Sections";
import { Seo } from "../components/Seo";
import { services } from "../data/services";
import { site } from "../data/site";

export function ServicesPage() {
  return (
    <>
      <Seo title={`Services — ${site.name}`} description="Explore TOZIVA Group’s advisory and venture-building capabilities." path="/services" />
      <main>
        <PageHero
          eyebrow="HOW WE HELP"
          title={<>One partner.<br /><em>Multiple capabilities.</em></>}
          description="Bring together the right expertise for the challenge in front of you — from strategic decisions to hands-on delivery."
        />
        <section className="services-catalogue section-cream">
          <Container>
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Services" }]} />
            <SectionHeading eyebrow="OUR CAPABILITIES" title={<>A complete growth <em>ecosystem.</em></>} description="Engage a focused capability or bring disciplines together around a bigger opportunity." />
            <div className="services-grid services-grid-light">{services.map(service => <ServiceCard key={service.slug} service={service} />)}</div>
          </Container>
        </section>
        <section className="approach-section section-dark">
          <Container>
            <SectionHeading eyebrow="A PRACTICAL PARTNERSHIP" title={<>From first conversation <em>to lasting progress.</em></>} description="Every engagement is shaped to fit. This framework keeps the work clear and collaborative." light />
            <ProcessTimeline light={false} />
          </Container>
        </section>
        <section className="deliverables-section section-light">
          <Container className="deliverables-grid">
            <div><p className="eyebrow eyebrow-dark">MADE FOR MOMENTUM</p><h2>Clear outputs.<br /><em>Useful in practice.</em></h2></div>
            <div className="deliverables-copy">
              <p>We agree what success looks like before the work begins. That may mean a decision-ready strategy, a working financial model, a tested venture concept or a stronger operating rhythm.</p>
              <ul className="check-list">
                <li>Defined scope and shared outcomes</li>
                <li>Tools and thinking your team can use</li>
                <li>Hands-on support through implementation</li>
                <li>Knowledge transfer, not dependency</li>
              </ul>
              <Link className="text-link" to="/contact">Discuss an engagement <ArrowRight size={16} /></Link>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
