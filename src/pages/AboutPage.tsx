import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container, PageHero, ProcessTimeline, SectionHeading } from "../components/Sections";
import { Seo } from "../components/Seo";
import { coreValues, site } from "../data/site";
import { publicAsset } from "../utils/publicAsset";

export function AboutPage() {
  return (
    <>
      <Seo title={`About — ${site.name}`} description="Learn about TOZIVA Group’s vision, mission, philosophy and values." path="/about" />
      <main>
        <PageHero
          eyebrow="A PARTNER FOR WHAT’S NEXT"
          title={<>Clear thinking.<br /><em>Real-world progress.</em></>}
          description="We bring strategy and execution closer together — so good ideas can become strong, sustainable businesses."
          image="/images/venture-ecosystem.webp"
          imageAlt="Original illustration of a connected network and an emerging city"
        />
        <section className="story-section section-light">
          <Container className="story-grid">
            <div><p className="eyebrow eyebrow-dark">WHO WE ARE</p><h2>Building businesses<br />with <em>intention.</em></h2></div>
            <div className="story-copy">
              <p className="lead-copy">TOZIVA Group works at the intersection of business advisory, technology consulting and venture building.</p>
              <p>We partner with founders and business leaders to make complex challenges clearer and opportunities more actionable. Our work can start with a question, a plan or a blank page — what matters is building the right path forward together.</p>
              <p>We value honest thinking, useful work and progress that lasts beyond the engagement.</p>
            </div>
          </Container>
        </section>
        <section className="mission-section section-dark">
          <Container className="mission-grid">
            <article><span className="eyebrow eyebrow-light">OUR VISION</span><h2>A world where good ideas get the structure and support to become meaningful ventures.</h2></article>
            <article><span className="eyebrow eyebrow-light">OUR MISSION</span><h2>Make growth more achievable through strategic thinking and practical execution.</h2></article>
          </Container>
        </section>
        <section className="philosophy-section section-cream">
          <Container className="philosophy-grid">
            <div><p className="eyebrow eyebrow-dark">OUR PHILOSOPHY</p><h2>{site.philosophy.split(". ")[0]}.<br /><em>Practical execution.</em></h2></div>
            <p>Good strategy creates focus. Practical execution turns that focus into learning, better decisions and steady progress. We keep both connected throughout the work.</p>
          </Container>
        </section>
        <section className="values-section section-light">
          <Container>
            <SectionHeading eyebrow="WHAT GUIDES US" title={<>Values that shape <em>the work.</em></>} />
            <div className="values-grid">
              {coreValues.map((value, index) => (
                <article key={value.name} className="value-card">
                  <span>0{index + 1}</span><h3>{value.name}</h3><p>{value.detail}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
        <section className="approach-section section-dark">
          <Container>
            <SectionHeading eyebrow="OUR APPROACH" title={<>From vision <em>to execution.</em></>} description="A shared framework for moving from understanding to measurable progress." light />
            <ProcessTimeline light={false} />
          </Container>
        </section>
        <section className="leadership-section section-cream">
          <Container>
            <SectionHeading eyebrow="LEADERSHIP" title={<>The right expertise for <em>the work ahead.</em></>} description="Leadership profiles are configurable and will be added when verified names and biographies are available." />
            {site.leadershipProfiles.length ? (
              <div className="leadership-grid">
                {site.leadershipProfiles.map(profile => (
                  <article key={profile.name}>
                    <div className="profile-image">{profile.image ? <img src={publicAsset(profile.image)} alt="" /> : <span>T</span>}</div>
                    <span className="eyebrow eyebrow-dark">{profile.title}</span><h3>{profile.name}</h3><p>{profile.biography}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="leadership-note"><span>T</span><p>Leadership biographies can be added in <code>src/data/site.ts</code> once details are confirmed.</p></div>
            )}
          </Container>
        </section>
        <section className="mini-cta section-dark">
          <Container className="mini-cta-row"><h2>Build what comes next <em>with us.</em></h2><Link className="button button-gold" to="/contact">Start a conversation <ArrowRight size={17} /></Link></Container>
        </section>
      </main>
    </>
  );
}
