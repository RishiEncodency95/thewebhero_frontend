import type { Metadata } from 'next';
import { Suspense } from 'react';
import ContentSkeleton from '../components/ui/ContentSkeleton';
import { getAllProjects } from '../lib/cms/content';
import { pageMetadata, PageJsonLd } from '../lib/cms/seo';
import PortfolioView from './PortfolioView';

export function generateMetadata(): Promise<Metadata> {
    return pageMetadata('/portfolio', {
        title: 'Portfolio | Web & Mobile Apps Built by TheWebHero',
        description: 'See live web platforms, booking apps, admin dashboards and Flutter mobile apps designed and built end to end by TheWebHero.',
    });
}

async function PortfolioContent() {
    const projects = await getAllProjects();
    return <PortfolioView projects={projects} />;
}

export default function PortfolioPage() {
    return (
        <>
            <Suspense><PageJsonLd path="/portfolio" /></Suspense>
            <Suspense fallback={<ContentSkeleton label="Loading portfolio" className="min-h-screen" />}>
                <PortfolioContent />
            </Suspense>
        </>
    );
}
