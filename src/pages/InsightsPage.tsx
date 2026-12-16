import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Container, InsightCard, PageHero, SectionHeading } from "../components/Sections";
import { Seo } from "../components/Seo";
import { articles, type InsightCategory } from "../data/articles";
import { site } from "../data/site";

const categories: Array<"All topics" | InsightCategory> = [
  "All topics",
  "Startup Strategy",
  "Business Growth",
  "Technology and AI",
  "Financial Planning",
  "Operations",
  "Entrepreneurship",
];

export function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All topics");
  const [query, setQuery] = useState("");

  const visibleArticles = useMemo(() => {
    const search = query.trim().toLowerCase();
    return articles.filter(article => {
      const inCategory = activeCategory === "All topics" || article.category === activeCategory;
      const inSearch = !search || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(search);
      return inCategory && inSearch;
    });
  }, [activeCategory, query]);

  return (
    <>
      <Seo title={`Insights — ${site.name}`} description="Illustrative perspectives and practical frameworks for people building businesses." path="/insights" />
      <main>
        <PageHero
          eyebrow="IDEAS INTO ACTION"
          title={<>TOZIVA GROUP<br /><em>field notes.</em></>}
          description="Perspectives, practical frameworks and useful questions for people building businesses and shaping what comes next."
        />
        <section className="insights-section section-cream">
          <Container>
            <SectionHeading eyebrow="THE JOURNAL" title={<>Ideas to take <em>into the work.</em></>} description="Search the journal or browse by topic. Sample articles are illustrative and should be reviewed before publication." />
            <div className="insights-toolbar">
              <label className="search-box">
                <Search size={17} aria-hidden="true" />
                <span className="sr-only">Search articles</span>
                <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search ideas, topics or questions" />
              </label>
              <div className="filter-group" role="group" aria-label="Filter insights by category">
                {categories.map(category => (
                  <button
                    type="button"
                    key={category}
                    className={`filter-chip ${activeCategory === category ? "active" : ""}`}
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <p className="results-count" aria-live="polite">{visibleArticles.length} {visibleArticles.length === 1 ? "article" : "articles"}</p>
            {visibleArticles.length ? (
              <div className="insights-grid">{visibleArticles.map(article => <InsightCard key={article.slug} article={article} />)}</div>
            ) : (
              <p className="empty-state">No articles match that search. Try another topic.</p>
            )}
            <p className="sample-note">Illustrative sample content — review and approve before publication.</p>
          </Container>
        </section>
      </main>
    </>
  );
}
