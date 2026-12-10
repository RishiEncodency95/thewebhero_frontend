import type { Metadata } from "next";
import { Suspense } from "react";
import HomeHero from "./components/home/HomeHero";
import HomeStats from "./components/home/HomeStats";
import HomeAbout from "./components/home/HomeAbout";
import HomeServices from "./components/home/HomeServices";
import HomeFeaturedService from "./components/home/HomeFeaturedService";
import HomeSolutions from "./components/home/HomeSolutions";
import HomeIndustries from "./components/home/HomeIndustries";
import HomeTechnologies from "./components/home/HomeTechnologies";
import HomeProjects from "./components/home/HomeProjects";
import HomeProcess from "./components/home/HomeProcess";
import HomeImpactTestimonials from "./components/home/HomeImpactTestimonials";
import HomeArticlesFaqPartners from "./components/home/HomeArticlesFaqPartners";
import HomeCta from "./components/home/HomeCta";
import { CallbackSection } from "./components/leads/CallbackForm";
import ContentSkeleton from "./components/ui/ContentSkeleton";
import { getAllProjects, getBlogPosts, getFaqs, getHomeContent, getSiteSettings, getTestimonials } from "./lib/cms/content";
import type { HomeSections } from "./lib/home-sections";
import { JsonLd, pageMetadata, PageJsonLd } from "./lib/cms/seo";
import { faqSchema } from "./lib/cms/schema";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/", {
    title: "TheWebHero | Web, Mobile App & Custom Software Development Company",
    description:
      "TheWebHero builds custom websites, web apps, mobile apps and business software for startups and growing companies. Get a free project consultation.",
  });
}

async function FeaturedProjects({ content }: { content: HomeSections['projects'] }) {
  return <HomeProjects projects={await getAllProjects()} content={content} />;
}

async function ClientTestimonials({ why, heading }: { why: HomeSections['why']; heading: HomeSections['testimonials'] }) {
  return <HomeImpactTestimonials testimonials={await getTestimonials()} why={why} heading={heading} />;
}

async function LatestArticlesAndFaq({ insights, faqHeading }: { insights: HomeSections['insights']; faqHeading: HomeSections['faq'] }) {
  const [posts, faqs] = await Promise.all([getBlogPosts(), getFaqs("home")]);
  const latestPosts = [...posts].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <HomeArticlesFaqPartners posts={latestPosts} faqs={faqs} insights={insights} faqHeading={faqHeading} />
    </>
  );
}

async function HomeSectionsContent() {
  const [content, settings] = await Promise.all([getHomeContent(), getSiteSettings()]);

  return (
    <>
      {/* 1. Hero Section */}
      <HomeHero hero={content.hero} logoIcon={settings.logoIcon} />

      {/* 2. Key Stats Counter */}
      <HomeStats stats={content.stats} />

      {/* 3. About Company Section */}
      <Suspense><HomeAbout content={content.sections.about} /></Suspense>

      {/* 4. Core Services Grid */}
      <Suspense><HomeServices content={content.sections.services} /></Suspense>

      {/* 5. Featured IT Support Showcase */}
      <Suspense><HomeFeaturedService content={content.sections.featured} /></Suspense>

      {/* 6. Custom Solutions */}
      <Suspense><HomeSolutions content={content.sections.solutions} /></Suspense>

      {/* 7. Industries We Serve */}
      <Suspense><HomeIndustries content={content.sections.industries} /></Suspense>

      {/* 8. Technologies We Work With */}
      <Suspense><HomeTechnologies content={content.sections.technologies} /></Suspense>

      {/* 9. Featured Projects Showcase */}
      <Suspense fallback={<ContentSkeleton label="Loading featured projects" className="min-h-64" />}>
        <FeaturedProjects content={content.sections.projects} />
      </Suspense>

      {/* 10. Development Process Pipeline */}
      <Suspense><HomeProcess content={content.sections.process} /></Suspense>

      {/* 11. Business Impact & Client Testimonials */}
      <Suspense fallback={<ContentSkeleton label="Loading testimonials" className="min-h-64" />}>
        <ClientTestimonials why={content.sections.why} heading={content.sections.testimonials} />
      </Suspense>

      {/* 12. Latest articles & FAQ */}
      <Suspense fallback={<ContentSkeleton label="Loading articles and FAQs" className="min-h-64" />}>
        <LatestArticlesAndFaq insights={content.sections.insights} faqHeading={content.sections.faq} />
      </Suspense>

      {/* 13. Quick Free Callback Form */}
      <Suspense><CallbackSection service="Web & App Development" heading="Get a Free Project Consultation" compact /></Suspense>

      {/* 14. Call to Action Banner */}
      <Suspense><HomeCta content={content.sections.cta} logoIcon={settings.logoIcon} /></Suspense>
    </>
  );
}

export default function Home() {
  return (
    <main className="twh-defer-sections min-h-screen w-full bg-white font-sans text-slate-900">
      <Suspense><PageJsonLd path="/" /></Suspense>
      <Suspense fallback={<ContentSkeleton label="Loading homepage" className="min-h-[460px]" />}>
        <HomeSectionsContent />
      </Suspense>
    </main>
  );
}
