import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Breadcrumbs, Container, InsightCard } from "../components/Sections";
import { Seo } from "../components/Seo";
import { articles } from "../data/articles";
import { site } from "../data/site";
import { publicAsset } from "../utils/publicAsset";

export function ArticlePage() {
  const { slug = "" } = useParams();
  const article = articles.find(item => item.slug === slug);
  if (!article) return <Navigate to="/404" replace />;
  const related = articles.filter(item => item.slug !== article.slug && item.category === article.category).slice(0, 2);

  return (
    <>
      <Seo title={`${article.title} — ${site.name}`} description={article.excerpt} path={`/insights/${article.slug}`} type="article" />
      <main>
        <section className="article-hero section-light">
          <Container>
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Insights", to: "/insights" }, { label: article.title }]} />
            <span className="article-category">{article.category}</span>
            <h1>{article.title}</h1>
            <p className="article-deck">{article.excerpt}</p>
            <div className="article-reading-meta"><span>{article.publishedLabel}</span><i />{article.readingMinutes} min read</div>
            <img className="article-hero-image" src={publicAsset(article.image)} alt={article.imageAlt} />
          </Container>
        </section>
        <article className="article-content section-light">
          <Container>
            <div className="sample-note sample-note-inline">Illustrative sample content — review and approve before publication.</div>
            {article.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <Link to="/insights" className="text-link"><ArrowLeft size={16} /> Back to insights</Link>
          </Container>
        </article>
        {related.length > 0 && (
          <section className="related-section section-cream">
            <Container>
              <div className="related-heading"><div><p className="eyebrow eyebrow-dark">KEEP EXPLORING</p><h2>More on <em>{article.category.toLowerCase()}.</em></h2></div><Link className="text-link" to="/insights">All insights <ArrowRight size={16} /></Link></div>
              <div className="insights-grid">{related.map(item => <InsightCard key={item.slug} article={item} />)}</div>
            </Container>
          </section>
        )}
      </main>
    </>
  );
}
