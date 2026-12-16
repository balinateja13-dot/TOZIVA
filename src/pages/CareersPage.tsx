import { ArrowRight, Check } from "lucide-react";
import { Container, PageHero, SectionHeading } from "../components/Sections";
import { CareersEnquiryForm } from "../components/CareersEnquiryForm";
import { Seo } from "../components/Seo";
import { site } from "../data/site";

const pathways = [
  { index: "01 / STRATEGY", title: "Business & growth strategy", description: "Help make complexity clearer and priorities more actionable." },
  { index: "02 / BUILD", title: "Venture development", description: "Work from early discovery through validation, launch and growth." },
  { index: "03 / DELIVERY", title: "Technology & operations", description: "Bring the systems, tools and operating practices that enable progress." },
];

export function CareersPage() {
  return (
    <>
      <Seo title={`Careers — ${site.name}`} description="Learn about the kind of work and people TOZIVA Group values, and send a career enquiry." path="/careers" />
      <main>
        <PageHero
          eyebrow="CAREERS AT TOZIVA GROUP"
          title={<>Do thoughtful work.<br /><em>Make real progress.</em></>}
          description="Bring your curiosity, perspective and desire to make ideas more practical. We’re interested in meeting people who care about the work."
          image="/images/corporate-office.webp"
          imageAlt="Original image of a contemporary office interior"
        />
        <section className="story-section section-light">
          <Container className="story-grid">
            <div><p className="eyebrow eyebrow-dark">A PLACE TO CONTRIBUTE</p><h2>Good work takes<br /><em>different minds.</em></h2></div>
            <div className="story-copy"><p className="lead-copy">Strong outcomes come from clear thinking, constructive challenge and people who are willing to get into the detail.</p><p>Our work spans strategy, venture building, finance, technology and operations. We welcome conversations with thoughtful practitioners who want to help founders and businesses make progress.</p></div>
          </Container>
        </section>
        <section className="culture-section section-cream">
          <Container className="culture-grid">
            <div><p className="eyebrow eyebrow-dark">HOW WE WORK</p><h2>A culture shaped by <em>the work.</em></h2></div>
            <ul className="check-list">
              <li><Check size={17} />Curiosity before assumption</li>
              <li><Check size={17} />Clear thinking, shared openly</li>
              <li><Check size={17} />Collaboration across disciplines</li>
              <li><Check size={17} />Accountability for the details</li>
              <li><Check size={17} />Long-term thinking in everyday decisions</li>
            </ul>
          </Container>
        </section>
        <section className="career-paths section-light">
          <Container>
            <SectionHeading eyebrow="AREAS OF INTEREST" title={<>Bring your strengths <em>to the challenge.</em></>} description="We are not advertising any confirmed vacancies. These pathways describe the kinds of expertise that can contribute to our work." />
            <div className="career-grid">
              {pathways.map(item => <article key={item.index}><span>{item.index}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}
            </div>
          </Container>
        </section>
        <section className="openings-section section-dark">
          <Container className="openings-grid">
            <div><p className="eyebrow eyebrow-light">CURRENT OPENINGS</p><h2>No advertised roles<br /><em>at this time.</em></h2></div>
            <div><p>We will update this section when opportunities are confirmed. If you would like to introduce yourself, use the enquiry form below. We do not represent this as an application to an open position.</p><a className="text-link text-link-light" href="#career-enquiry">Make an introduction <ArrowRight size={16} /></a></div>
          </Container>
        </section>
        <section className="careers-enquiry section-cream" id="career-enquiry">
          <Container className="career-form-layout">
            <div><p className="eyebrow eyebrow-dark">INTRODUCE YOURSELF</p><h2>Start a thoughtful <em>conversation.</em></h2><p>Tell us what kind of work interests you. If there is a relevant opportunity to explore, we’ll follow up.</p></div>
            <CareersEnquiryForm />
          </Container>
        </section>
      </main>
    </>
  );
}
