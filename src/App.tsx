import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteLayout } from "./layouts/SiteLayout";

const HomePage = lazy(() => import("./pages/HomePage").then(module => ({ default: module.HomePage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then(module => ({ default: module.AboutPage })));
const ServicesPage = lazy(() => import("./pages/ServicesPage").then(module => ({ default: module.ServicesPage })));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage").then(module => ({ default: module.ServiceDetailPage })));
const IndustriesPage = lazy(() => import("./pages/IndustriesPage").then(module => ({ default: module.IndustriesPage })));
const VentureStudioPage = lazy(() => import("./pages/VentureStudioPage").then(module => ({ default: module.VentureStudioPage })));
const InsightsPage = lazy(() => import("./pages/InsightsPage").then(module => ({ default: module.InsightsPage })));
const ArticlePage = lazy(() => import("./pages/ArticlePage").then(module => ({ default: module.ArticlePage })));
const CareersPage = lazy(() => import("./pages/CareersPage").then(module => ({ default: module.CareersPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then(module => ({ default: module.ContactPage })));
const PrivacyPolicyPage = lazy(() => import("./pages/LegalPages").then(module => ({ default: module.PrivacyPolicyPage })));
const TermsPage = lazy(() => import("./pages/LegalPages").then(module => ({ default: module.TermsPage })));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage").then(module => ({ default: module.NotFoundPage })));

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />
            <Route path="industries" element={<IndustriesPage />} />
            <Route path="venture-studio" element={<VentureStudioPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="insights/:slug" element={<ArticlePage />} />
            <Route path="careers" element={<CareersPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
