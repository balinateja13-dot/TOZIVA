import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../components/Sections";
import { Seo } from "../components/Seo";
import { site } from "../data/site";

export function NotFoundPage() {
  return (
    <>
      <Seo title={`Page not found — ${site.name}`} description="The TOZIVA Group page you were looking for could not be found." path="/404" />
      <main className="not-found section-dark">
        <Container>
          <p className="eyebrow eyebrow-light">404 / PAGE NOT FOUND</p>
          <h1>This path doesn’t<br /><em>lead anywhere.</em></h1>
          <p>The page may have moved, or the address may not be quite right.</p>
          <Link className="button button-gold" to="/"><ArrowLeft size={17} /> Return home</Link>
        </Container>
      </main>
    </>
  );
}
