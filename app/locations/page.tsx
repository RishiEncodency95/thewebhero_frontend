import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';

import { CallbackSection } from '../components/leads/CallbackForm';
import { getLocations, type LocationEntry } from '../lib/cms/content';
import { PageJsonLd, pageMetadata } from '../lib/cms/seo';

export const generateMetadata = () =>
    pageMetadata('/locations', {
        title: 'Areas We Serve in Delhi NCR & Worldwide | TheWebHero',
        description:
            'TheWebHero builds websites, mobile apps and software for businesses across Ghaziabad, Delhi NCR, western UP and abroad. Find your area and get a free quote.',
    });

function LocationGrid({ heading, text, items, label }: { heading: string; text: string; items: LocationEntry[]; label: string }) {
    if (!items.length) return null;
    return (
        <section className="w-full px-4 py-10 sm:px-6 lg:px-20">
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{heading}</h2>
            <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">{text}</p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((l) => (
                    <li key={l.slug}>
                        <Link
                            href={`/locations/${l.type}/${l.slug}`}
                            className="flex h-full items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[14.5px] font-medium text-slate-800 transition-colors hover:border-purple-300 hover:text-purple-700"
                        >
                            <MapPin className="h-4 w-4 shrink-0 text-purple-600" aria-hidden="true" />
                            {label} {l.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default async function LocationsPage() {
    const [cities, countries] = await Promise.all([getLocations('city'), getLocations('country')]);

    return (
        <main className="min-h-screen bg-gradient-to-b from-purple-50/50 via-white to-slate-50 text-slate-900">
            <PageJsonLd path="/locations" />

            <section className="border-b border-slate-200/80 px-4 py-10 text-center sm:px-6 lg:px-20">
                <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                    Web &amp; App Development Across{' '}
                    <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Delhi NCR and Beyond</span>
                </h1>
                <p className="mx-auto mt-3 max-w-2xl text-[16px] leading-relaxed text-slate-600">
                    Our office is in Govindpuram, Ghaziabad. We meet nearby clients in person and work remotely with businesses elsewhere in India and abroad.
                </p>
                <Link
                    href="/get-a-quote"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-purple-500/25"
                >
                    Get Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
            </section>

            <LocationGrid
                heading="Cities and areas in India"
                text="Pick your area to see how we work with businesses there."
                items={cities}
                label="Web development in"
            />
            <CallbackSection service="Website & App Development" heading="Get a free callback" />
            <LocationGrid
                heading="Countries we serve"
                text="Remote projects, delivered in English from our team in India."
                items={countries}
                label="Software development in"
            />
        </main>
    );
}
