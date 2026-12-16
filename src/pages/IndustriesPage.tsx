import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CTASection, Container, IndustryCard, PageHero, SectionHeading } from "../components/Sections";
import { Seo } from "../components/Seo";
import { industries } from "../data/industries";
import { site } from "../data/site";

export function IndustriesPage() {
  return (
    <>
      <Seo title={`Industries — ${site.name}`} description="Explore the business contexts where TOZIVA Group supports opportunity, change and sustainable growth." path="/industries" />
      <main>
        <PageHero
          eyebrow="WHO WE WORK WITH"
          title={<>Built for people<br /><em>building what’s next.</em></>}
          description="We bring cross-functional advisory to complex business contexts — with a focus on understanding the realities behind each opportunity."
          image="/images/city-skyline.webp"
          imageAlt="Original gold-lit city skyline artwork"
        />
        <section className="industries-section section-cream">
          <Container>
            <SectionHeading
              eyebrow="AREAS OF FOCUS"
              title={<>Different contexts.<br /><em>Shared ambition.</em></>}
              description="Our work is shaped by the customers, operating realities and opportunities unique to each sector."
            />
            <div className="industry-grid">{industries.map((industry, index) => <IndustryCard key={industry.title} industry={industry} index={index} />)}</div>
          </Container>
        </section>
        <section className="sector-advisory section-dark">
          <Container className="sector-grid">
            <div><p className="eyebrow eyebrow-light">SECTOR-RELEVANT THINKING</p><h2>Context matters.<br /><em>So does perspective.</em></h2></div>
            <div><p>We apply our core capabilities across business contexts where people are navigating change, building new offerings or preparing to grow. Rather than arrive with a fixed playbook, we learn the operating realities of your market and shape the work accordingly.</p><Link className="button button-gold" to="/contact">Tell us about your business <ArrowRight size={17} /></Link></div>
          </Container>
        </section>
        <CTASection
          theme="light"
          eyebrow="START WITH YOUR CONTEXT"
          title={<>Your challenge is<br /><em>a good place to start.</em></>}
          description="Tell us what you are building, changing or exploring."
          label="Let’s talk"
        />
      </main>
    </>
  );
}
