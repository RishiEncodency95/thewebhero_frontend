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

export default async function Home() {
  const [content, settings] = await Promise.all([getHomeContent(), getSiteSettings()]);

  return (
    <main className="twh-defer-sections min-h-screen w-full bg-white font-sans text-slate-900">
      <Suspense><PageJsonLd path="/" /></Suspense>

      {/* 1. Hero Section */}
      <HomeHero hero={content.hero} logoIcon={settings.logoIcon} />

      {/* 2. Key Stats Counter */}
      <HomeStats stats={content.stats} />

      {/* 3. About Company Section */}
      <HomeAbout content={content.sections.about} />

      {/* 4. Core Services Grid */}
      <HomeServices content={content.sections.services} />

      {/* 5. Featured IT Support Showcase */}
      <HomeFeaturedService content={content.sections.featured} />

      {/* 6. Custom Solutions */}
      <HomeSolutions content={content.sections.solutions} />

      {/* 7. Industries We Serve */}
      <HomeIndustries content={content.sections.industries} />

      {/* 8. Technologies We Work With */}
      <HomeTechnologies content={content.sections.technologies} />

      {/* 9. Featured Projects Showcase */}
      <Suspense fallback={<ContentSkeleton label="Loading featured projects" className="min-h-64" />}>
        <FeaturedProjects content={content.sections.projects} />
      </Suspense>

      {/* 10. Development Process Pipeline */}
      <HomeProcess content={content.sections.process} />

      {/* 11. Business Impact & Client Testimonials */}
      <Suspense fallback={<ContentSkeleton label="Loading testimonials" className="min-h-64" />}>
        <ClientTestimonials why={content.sections.why} heading={content.sections.testimonials} />
      </Suspense>

      {/* 12. Latest articles & FAQ */}
      <Suspense fallback={<ContentSkeleton label="Loading articles and FAQs" className="min-h-64" />}>
        <LatestArticlesAndFaq insights={content.sections.insights} faqHeading={content.sections.faq} />
      </Suspense>

      {/* 13. Quick Free Callback Form */}
      <CallbackSection service="Web & App Development" heading="Get a Free Project Consultation" compact />

      {/* 14. Call to Action Banner */}
      <HomeCta content={content.sections.cta} logoIcon={settings.logoIcon} />
    </main>
  );
}
