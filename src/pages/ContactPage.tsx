import { ArrowUpRight, Mail, MessageSquareText } from "lucide-react";
import { Container, PageHero } from "../components/Sections";
import { ContactForm } from "../components/ContactForm";
import { Seo } from "../components/Seo";
import { site } from "../data/site";

export function ContactPage() {
  return (
    <>
      <Seo title={`Contact — ${site.name}`} description="Start a conversation with TOZIVA Group about a business, venture or growth challenge." path="/contact" />
      <main>
        <PageHero
          eyebrow="LET’S START WITH A CONVERSATION"
          title={<>Every good next step<br />starts with <em>a question.</em></>}
          description="Tell us a little about what you’re working on. We’ll get back to you to understand the challenge and explore how we might help."
          theme="dark"
          image="/images/hero-gateway.webp"
          imageAlt="Original architectural gateway artwork"
        />
        <section className="contact-section section-cream">
          <Container className="contact-grid">
            <aside className="contact-aside">
              <p className="eyebrow eyebrow-dark">GET IN TOUCH</p>
              <h2>Tell us what’s<br /><em>on your mind.</em></h2>
              <p>Whether you have a clear brief or are still exploring, we’d be glad to hear from you.</p>
              <div className="contact-details">
                {site.contactEmail ? (
                  <a href={`mailto:${site.contactEmail}`}><Mail size={16} />{site.contactEmail}<ArrowUpRight size={14} /></a>
                ) : (
                  <span><MessageSquareText size={17} />Use the enquiry form to start a conversation.</span>
                )}
                <span>TOZIVA Group<br />Business advisory & venture building</span>
              </div>
              <div className="contact-signature">{site.tagline.split(". ").map(line => <span key={line}>{line}</span>)}</div>
            </aside>
            <ContactForm />
          </Container>
        </section>
      </main>
    </>
  );
}
