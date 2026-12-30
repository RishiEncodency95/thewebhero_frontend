import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/site';
import { getAllServiceSlugs } from './lib/services';
import { getAllSolutionSlugs } from './lib/solutions';
import { getAllIndustrySlugs } from './lib/industries';
import { getAllTechSlugs } from './lib/technologies';
import { getIndexableProjectSlugs, isExcludedProjectSlug } from './lib/portfolio';
import { getAllResources } from './lib/resources';
import { getJobPositions } from './lib/company';
import { TOP_CITIES, TOP_COUNTRIES } from './lib/locationsData';
import { cmsFetch } from './lib/cms/client';

type Entry = MetadataRoute.Sitemap[number];

const entry = (
    path: string,
    priority: number,
    changeFrequency: Entry['changeFrequency'] = 'monthly'
): Entry => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
});

/** Built from the bundled data; used only if the CMS is unreachable. */
function staticSitemap(): MetadataRoute.Sitemap {
    const resources = getAllResources();
    const bySlugType = (type: string) =>
        resources.filter((r) => r.type === type).map((r) => r.slug);

    return [
        // ── Core ──────────────────────────────────────────────────────
        entry('', 1.0, 'weekly'),
        entry('/services', 0.9, 'weekly'),
        entry('/solutions', 0.9, 'weekly'),
        entry('/industries', 0.9, 'weekly'),
        entry('/technologies', 0.9, 'weekly'),
        entry('/portfolio', 0.9, 'weekly'),
        entry('/get-a-quote', 0.9, 'monthly'),
        entry('/contact', 0.8, 'monthly'),

        // ── Money pages ───────────────────────────────────────────────
        ...getAllServiceSlugs().map((s) => entry(`/services/${s}`, 0.8)),
        ...getAllSolutionSlugs().map((s) => entry(`/solutions/${s}`, 0.8)),
        ...getAllIndustrySlugs().map((s) => entry(`/industries/${s}`, 0.7)),
        ...getAllTechSlugs().map((s) => entry(`/technologies/${s}`, 0.7)),
        ...getIndexableProjectSlugs().map((s) => entry(`/portfolio/${s}`, 0.7)),

        // ── Local SEO ─────────────────────────────────────────────────
        entry('/locations', 0.7),
        ...TOP_CITIES.map((c) => entry(`/locations/city/${c.slug}`, 0.7)),
        ...TOP_COUNTRIES.map((c) => entry(`/locations/country/${c.slug}`, 0.6)),

        // ── Company ───────────────────────────────────────────────────
        entry('/company', 0.7),
        entry('/company/about', 0.7),
        entry('/company/why-us', 0.6),
        entry('/company/process', 0.6),
        entry('/company/team', 0.6),
        entry('/company/culture', 0.5),
        entry('/company/careers', 0.6, 'weekly'),
        ...getJobPositions().map((j) => entry(`/company/careers/${j.slug}`, 0.5, 'weekly')),

        // ── Blog ──────────────────────────────────────────────────────
        entry('/blog', 0.7, 'weekly'),
        ...bySlugType('blog').map((s) => entry(`/blog/${s}`, 0.6, 'weekly')),

        // ── Legal ─────────────────────────────────────────────────────
        entry('/privacy-policy', 0.3, 'yearly'),
        entry('/terms-and-conditions', 0.3, 'yearly'),
    ];
}

interface CmsSitemapEntry {
    path: string;
    lastModified: string;
    priority: number;
    changefreq: Entry['changeFrequency'];
    canonical?: string;
}

function sitemapUrl(path: string): URL | null {
    try {
        const url = new URL(path, SITE_URL);
        if (url.origin !== new URL(SITE_URL).origin || url.search || url.hash) return null;
        return url;
    } catch {
        return null;
    }
}

function normalizedUrl(url: URL): string {
    return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
}

/**
 * Every published, indexable page from the CMS (content items + fixed pages
 * from Admin → Page SEO). Refreshes whenever content changes.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const result = await cmsFetch<CmsSitemapEntry[]>('/sitemap', ['sitemap']);
    if (result.status !== 'ok') return staticSitemap();
    const entries = new Map<string, Entry>();
    for (const e of result.data) {
        const page = sitemapUrl(e.path);
        if (!page) continue;
        const project = /^\/portfolio\/([^/]+)/i.exec(page.pathname);
        if (project && isExcludedProjectSlug(project[1])) continue;
        const url = normalizedUrl(page);
        if (e.canonical?.trim()) {
            const canonical = sitemapUrl(e.canonical);
            if (!canonical || normalizedUrl(canonical) !== url) continue;
        }
        const lastModified = new Date(e.lastModified);
        const existing = entries.get(url)?.lastModified;
        if (existing instanceof Date && (Number.isNaN(lastModified.getTime()) || existing >= lastModified)) continue;
        entries.set(url, {
            url,
            lastModified: Number.isNaN(lastModified.getTime()) ? undefined : lastModified,
            changeFrequency: e.changefreq,
            priority: e.priority,
        });
    }
    // The locations index is a code-only page, so the CMS doesn't list it.
    const locationsIndex = entry('/locations', 0.7);
    if (!entries.has(locationsIndex.url)) entries.set(locationsIndex.url, locationsIndex);
    return [...entries.values()];
}
