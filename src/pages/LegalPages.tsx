import { Container, PageHero } from "../components/Sections";
import { Seo } from "../components/Seo";
import { site } from "../data/site";

export function PrivacyPolicyPage() {
  return (
    <>
      <Seo title={`Privacy Policy — ${site.name}`} description="Draft privacy information for the TOZIVA Group website." path="/privacy-policy" />
      <main>
        <PageHero eyebrow="WEBSITE INFORMATION" title={<>Privacy,<br /><em>with clarity.</em></>} description="A draft overview of how information submitted through this website is handled." />
        <section className="legal-section section-light"><Container className="legal-content">
          <p className="draft-banner">Draft policy — have this reviewed and completed by a qualified privacy professional before publication.</p>
          <h2>Information you provide</h2>
          <p>The website’s enquiry forms request information such as your name, email address, organization and project details. The site does not store form submissions in the browser.</p>
          <h2>How enquiries are transmitted</h2>
          <p>Form submission is disabled until the site owner configures a secure endpoint in <code>VITE_LEAD_ENDPOINT</code>. Once configured, the form sends the submitted details to that endpoint over HTTPS. The operator, storage location and retention period must be documented here before the form is enabled.</p>
          <h2>Cookies and analytics</h2>
          <p>This site does not add analytics unless a measurement ID is explicitly configured. Before enabling analytics or other tracking, update this policy with the relevant providers and consent requirements.</p>
          <h2>Your choices</h2>
          <p>Do not submit sensitive personal information through the enquiry form. Contact details for privacy requests should be configured in the site settings before this policy is published.</p>
        </Container></section>
      </main>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <Seo title={`Terms of Use — ${site.name}`} description="Draft terms of use for the TOZIVA Group website." path="/terms" />
      <main>
        <PageHero eyebrow="WEBSITE INFORMATION" title={<>Terms of<br /><em>use.</em></>} description="A draft overview of the intended use of this informational website." />
        <section className="legal-section section-light"><Container className="legal-content">
          <p className="draft-banner">Draft terms — have these reviewed and completed by qualified legal counsel before publication.</p>
          <h2>Website information</h2>
          <p>Information on this website is general in nature and is not professional, financial, legal or investment advice. It should not be relied on as a substitute for advice suited to your circumstances.</p>
          <h2>No engagement created</h2>
          <p>Using the website or sending an enquiry does not create an advisory, consulting, partnership or fiduciary relationship. Any engagement would require a separate written agreement.</p>
          <h2>Content and availability</h2>
          <p>Website content may be updated or removed. TOZIVA Group makes no representation that the site will be continuously available or that every example will apply to a particular business situation.</p>
          <h2>Contact</h2>
          <p>Before publication, configure a verified contact route and identify the applicable governing law and legal entity details here.</p>
        </Container></section>
      </main>
    </>
  );
}
