import type { Metadata } from 'next';
import { SITE_URL } from '../site';
import { getPageSeo, getSiteSettings, SeoData, SiteSettings } from './content';
import { breadcrumbSchema } from './schema';

const absolute = (url?: string) => (!url ? undefined : /^https?:\/\//i.test(url) ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`);

/**
 * Share image for a page: the editor's OG image, else the page's own image,
 * else a branded image generated from its title. Absolute URL.
 */
export function shareImage(input: { seo?: SeoData | null; image?: string; title: string; eyebrow?: string }) {
    return absolute(
        input.seo?.ogImage || input.image || `/og?${new URLSearchParams({ title: input.title, ...(input.eyebrow ? { eyebrow: input.eyebrow } : {}) })}`,
    )!;
}

interface MetadataInput {
    /** Site path of the page, e.g. "/services/web-development". */
    path: string;
    /** SEO block saved in the CMS for this page/item. */
    seo?: SeoData | null;
    /** Content-derived defaults (item title, short description, hero image). */
    title?: string;
    description?: string;
    image?: string;
    type?: 'website' | 'article' | 'profile';
    /** Small label on the generated share image, e.g. "Service", "Blog". */
    eyebrow?: string;
    publishedTime?: string;
    modifiedTime?: string;
}

/**
 * Builds full Next.js metadata for a page. Precedence for each tag:
 * the editor's SEO field → the content's own title/description → site defaults.
 */
export async function buildMetadata(input: MetadataInput, settings?: SiteSettings): Promise<Metadata> {
    const site = settings ?? (await getSiteSettings());
    const seo = input.seo ?? {};

    const title = seo.title?.trim() || (input.title ? site.titleTemplate.replace('%s', input.title) : site.defaultTitle);
    const description = seo.description?.trim() || input.description || site.defaultDescription;
    const url = `${SITE_URL}${input.path === '/' ? '' : input.path}`;
    const canonical = absolute(seo.canonical?.trim()) || url;
    // Page's own image → a branded image generated for this page's title
    // (more specific than one site-wide default).
    const image = shareImage({ seo, image: input.image, title: input.title || title.split(' | ')[0], eyebrow: input.eyebrow });
    const imageDimensions = seo.ogImage || input.image ? {} : { width: 1200, height: 630 };
    const ogTitle = seo.ogTitle?.trim() || title;
    const ogDescription = seo.ogDescription?.trim() || description;
    const keywords = [...(seo.focusKeyword ? [seo.focusKeyword] : []), ...(seo.keywords ?? [])];

    return {
        // "absolute" so the root layout can never append a second brand suffix.
        title: { absolute: title },
        description,
        keywords: keywords.length ? [...new Set(keywords)] : undefined,
        alternates: { canonical },
        robots: { index: !seo.noindex, follow: !seo.nofollow },
        openGraph: {
            title: ogTitle,
            description: ogDescription,
            url: canonical,
            siteName: site.name,
            locale: 'en_IN',
            type: input.type ?? 'website',
            images: [{ url: image, ...imageDimensions, alt: seo.ogImageAlt || ogTitle }],
            ...(input.type === 'article' ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime } : {}),
        },
        twitter: {
            card: 'summary_large_image',
            site: site.twitterHandle || undefined,
            title: ogTitle,
            description: ogDescription,
            images: image ? [image] : undefined,
        },
    };
}

/**
 * Metadata for a fixed page whose SEO lives in Admin → Page SEO. The fallback
 * title is a complete title (brand included), used only if the CMS has none.
 */
export async function pageMetadata(path: string, fallback: { title?: string; description?: string } = {}): Promise<Metadata> {
    const [pageSeo, site] = await Promise.all([getPageSeo(path), getSiteSettings()]);
    const seo = pageSeo ?? {};
    return buildMetadata(
        {
            path,
            seo: { ...seo, title: seo.title?.trim() || fallback.title, description: seo.description?.trim() || fallback.description },
            // The site's social image represents the home page; other pages get their own.
            image: path === '/' ? site.defaultOgImage : undefined,
        },
        site,
    );
}

/** Renders schema.org JSON-LD. Accepts objects or the raw JSON string saved in the CMS. */
export function JsonLd({ data }: { data: unknown }) {
    if (!data) return null;
    let json: string;
    try {
        json = typeof data === 'string' ? JSON.stringify(JSON.parse(data)) : JSON.stringify(data);
    } catch {
        return null; // never ship broken schema
    }
    // Escape "<" so content can't close the script tag.
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }} />;
}

/** Custom JSON-LD the editor added for a fixed page. */
/** Breadcrumb names for the fixed pages (detail pages build their own trail). */
const PAGE_NAMES: Record<string, string> = {
    '/services': 'Services', '/solutions': 'Solutions', '/technologies': 'Technologies', '/industries': 'Industries',
    '/portfolio': 'Portfolio', '/blog': 'Blog', '/locations': 'Locations', '/contact': 'Contact Us', '/get-a-quote': 'Get a Quote',
    '/privacy-policy': 'Privacy Policy', '/terms-and-conditions': 'Terms and Conditions', '/company': 'Company',
    '/company/about': 'About Us', '/company/why-us': 'Why Choose Us', '/company/process': 'Our Process',
    '/company/culture': 'Culture', '/company/team': 'Our Team', '/company/careers': 'Careers',
};

/** Breadcrumb trail for a fixed page, e.g. /company/about -> Company > About Us. */
function pageBreadcrumb(path: string) {
    if (!PAGE_NAMES[path]) return null;
    const parts = path.split('/').filter(Boolean);
    const items = parts.map((_, i) => {
        const p = '/' + parts.slice(0, i + 1).join('/');
        return i === parts.length - 1 ? { name: PAGE_NAMES[p] } : { name: PAGE_NAMES[p] ?? parts[i], path: p };
    });
    return breadcrumbSchema(items);
}

/** Admin-managed structured data for a fixed page, plus its breadcrumb trail. */
export async function PageJsonLd({ path }: { path: string }) {
    const seo = await getPageSeo(path);
    const crumbs = pageBreadcrumb(path);
    return (
        <>
            {crumbs && <JsonLd data={crumbs} />}
            <JsonLd data={seo?.structuredData} />
        </>
    );
}
