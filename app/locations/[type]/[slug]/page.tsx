import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocation, getLocations, getSiteSettings } from '@/app/lib/cms/content';
import { breadcrumbSchema, faqSchema } from '@/app/lib/cms/schema';
import { SITE_URL } from '@/app/lib/site';
import { buildMetadata, JsonLd } from '@/app/lib/cms/seo';
import { CallbackSection } from '@/app/components/leads/CallbackForm';
import {
    Code2,
    Smartphone,
    Globe,
    ShieldCheck,
    Cpu,
    Sparkles,
    CheckCircle2,
    ArrowRight,
    Building2,
    MapPin,
    Clock,
    PhoneCall
} from 'lucide-react';

interface PageProps {
    params: Promise<{
        type: string;
        slug: string;
    }>;
}

export async function generateStaticParams() {
    const [cities, countries] = await Promise.all([getLocations('city'), getLocations('country')]);
    return [
        ...cities.map((c) => ({ type: 'city', slug: c.slug })),
        ...countries.map((c) => ({ type: 'country', slug: c.slug })),
    ];
}

export async function generateMetadata({ params }: PageProps) {
    const { type, slug } = await params;
    const item = type === 'city' || type === 'country' ? await getLocation(type, slug) : undefined;
    if (!item) return { title: 'Location not found', robots: { index: false } };

    const locName = item.name;
    return buildMetadata({
        path: `/locations/${type}/${slug}`,
        seo: {
            keywords: [
                `Web Development in ${locName}`,
                `Software Company ${locName}`,
                `Mobile App Development ${locName}`,
                `IT Services ${locName}`,
            ],
            ...item.seo,
        },
        title: `Best Web Development & IT Solutions in ${locName}`,
        eyebrow: item.type === 'city' ? `${locName}, India` : locName,
        description: `Top-rated Custom Web Development, Mobile App Development, UI/UX Design, and Software Solutions services in ${locName}. Scale your business with TheWebHero.`,
    });
}

export default async function LocationSlugPage({ params }: PageProps) {
    const { type, slug } = await params;
    const isCity = type === 'city';
    const location = type === 'city' || type === 'country' ? await getLocation(type, slug) : undefined;

    if (!location) {
        notFound();
    }

    const locName = location.name;

    const services = [
        {
            icon: Code2,
            href: '/services/web-development',
            title: `Web Development in ${locName}`,
            description: `Custom, modern, and high-performance website development tailored for businesses in ${locName}.`
        },
        {
            icon: Smartphone,
            href: '/services/mobile-app-development',
            title: `Mobile App Development`,
            description: `Native and cross-platform iOS & Android mobile apps built to give your ${locName} business a competitive edge.`
        },
        {
            icon: Cpu,
            href: '/services/custom-software-development',
            title: `Custom Software & CRM Solutions`,
            description: `Enterprise ERPs, CRM systems, and admin dashboards designed to streamline workflows.`
        },
        {
            icon: Globe,
            href: '/services/cloud-devops',
            title: `Cloud & DevOps Services`,
            description: `Scalable cloud architecture, continuous deployment, and 99.9% uptime infrastructure.`
        },
        {
            icon: Sparkles,
            href: '/services/ui-ux-design',
            title: `UI/UX Design`,
            description: `User-centric design systems, interactive wireframes, and intuitive user experiences.`
        },
        {
            icon: ShieldCheck,
            href: '/services/it-infrastructure-support',
            title: `IT Consulting & Support`,
            description: `24/7 technical support and IT consultancy to ensure continuous business performance.`
        }
    ];

    const [settings, siblings] = await Promise.all([getSiteSettings(), getLocations(location.type)]);
    const nearby = siblings.filter((l) => l.slug !== location.slug).slice(0, 12);
    const faqs = location.faqs ?? [];
    const highlights = location.highlights?.length
        ? location.highlights
        : [
            { title: 'Tailored Strategies', description: `Aligned with ${locName}'s target market dynamics.` },
            { title: 'Agile Development', description: 'Transparent updates and daily sprint communication.' },
            { title: 'Enterprise Security', description: 'High performance, scalability & clean code.' },
            { title: '24/7 Dedicated Support', description: 'Continuous hosting, updates & maintenance.' },
        ];
    const jsonLd = [
        {
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: `${settings.name} - Web & IT Solutions in ${locName}`,
            description: `Top-rated Custom Web Development, Mobile App Development, UI/UX Design, and Software Solutions services in ${locName}.`,
            url: `${SITE_URL}/locations/${type}/${slug}`,
            telephone: settings.contact.phone,
            areaServed: locName,
            provider: { '@id': `${SITE_URL}/#organization` },
        },
        breadcrumbSchema([{ name: 'Locations', path: '/locations' }, { name: locName }]),
        ...(faqs.length ? [faqSchema(faqs)] : []),
    ];

    return (
        <main className="min-h-screen bg-gradient-to-b from-purple-50/50 via-white to-slate-50 text-slate-900 font-sans">
            {/* Schema.org Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
            />
            <JsonLd data={location.seo?.structuredData} />

            {/* Hero Section */}
            <section className="relative py-2 md:py-4 lg:py-6 overflow-hidden border-b border-slate-200/80">
                {/* Background Ambient Glows */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-purple-200/40 via-blue-200/30 to-pink-200/30 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute top-10 left-10 w-72 h-72 bg-blue-100/50 rounded-full blur-[90px] pointer-events-none" />
                <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-100/50 rounded-full blur-[100px] pointer-events-none" />

                <div className="w-full px-4 sm:px-6 lg:px-20 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                        <MapPin size={14} className="text-blue-600" />
                        Serving Businesses in {locName}
                    </div>

                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight mb-3 leading-tight">
                        Leading Web & Software Development Services in{' '}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600">
                            {locName}
                        </span>
                    </h1>

                    <p className="max-w-3xl mx-auto text-base sm:text-[16px] text-slate-600 leading-relaxed mb-4 font-normal">
                        {location.intro ||
                            `Transforming companies in ${locName} with cutting-edge web applications, scalable mobile apps, and robust custom software solutions. Partner with TheWebHero to accelerate your digital growth.`}
                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-4">
                        <Link
                            href="/get-a-quote"
                            className="inline-flex items-center gap-2.5 px-8 py-2 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-medium text-sm sm:text-base shadow-[0_10px_25px_rgba(236,72,153,0.35)] hover:shadow-[0_15px_35px_rgba(236,72,153,0.5)] hover:scale-[1.02] transition-all duration-300"
                        >
                            <span>Get Free Consultation</span>
                            <ArrowRight size={18} />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-8 py-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-medium text-sm sm:text-base shadow-sm hover:shadow-md transition-all duration-300"
                        >
                            Contact Our Team
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="w-full py-16 px-4 sm:px-6 lg:px-20">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold uppercase tracking-wider mb-3">
                        <Sparkles size={14} />
                        Our Local Expertise
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3">
                        Services We Provide in <span className="text-purple-600">{locName}</span>
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-base font-medium">
                        End-to-end digital solutions crafted specifically to address unique market opportunities in {locName}.
                    </p>
                </div>

                <div className="twh-rail grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((srv, idx) => {
                        const IconComp = srv.icon;
                        return (
                            <Link
                                key={idx}
                                href={srv.href}
                                className="p-8 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-purple-300 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                            >
                                <div>
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-100 to-blue-50 border border-purple-200/60 flex items-center justify-center text-purple-600 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all mb-5">
                                        <IconComp size={22} />
                                    </div>
                                    <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-purple-600 transition-colors">
                                        {srv.title}
                                    </h3>
                                    <p className="text-slate-600 text-sm leading-relaxed font-medium">
                                        {srv.description}
                                    </p>
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-purple-600">
                                    <span>Learn More</span>
                                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            <CallbackSection
                service={isCity ? 'Website & App Development' : 'Software Development'}
                context={locName}
                heading={`Get a free callback in ${locName}`}
            />

            {/* Location-specific content */}
            {location.sections && location.sections.length > 0 && (
                <section className="py-14 bg-white border-y border-slate-200/80">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                        {location.sections.map((sec) => (
                            <article key={sec.title}>
                                <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-3 leading-tight">{sec.title}</h2>
                                {sec.description && <p className="text-slate-600 leading-relaxed text-[15.5px]">{sec.description}</p>}
                            </article>
                        ))}
                    </div>
                </section>
            )}

            {/* Why Choose Us for this Location */}
            <section className="py-16 bg-white border-y border-slate-200/80">
                <div className="w-full px-4 sm:px-6 lg:px-20">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-4">
                                <ShieldCheck size={14} />
                                Proven Quality & Reliability
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-6 leading-tight">
                                Why Businesses in {locName} Choose{' '}
                                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                    TheWebHero
                                </span>
                            </h2>
                            <p className="text-slate-600 mb-8 leading-relaxed text-base font-medium">
                                We combine international tech standards with local business understanding to deliver software that drives real revenue, operational efficiency, and long-term client growth.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {highlights.map((h) => (
                                    <div key={h.title} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                        <CheckCircle2 size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                                        <div>
                                            <h3 className="font-semibold text-slate-900 text-sm">{h.title}</h3>
                                            {h.description && <p className="text-xs text-slate-600 mt-0.5">{h.description}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white shadow-2xl relative overflow-hidden border border-purple-500/20">
                                <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

                                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2.5">
                                    <Building2 className="text-pink-400" size={24} />
                                    Ready to grow in {locName}?
                                </h3>
                                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                                    Let&apos;s discuss your project requirements. Our engineering team is ready to build your custom web or mobile platform.
                                </p>
                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3 text-slate-200 text-sm">
                                        <PhoneCall size={18} className="text-purple-400" />
                                        <a href={`tel:${settings.contact.phone.replace(/[^\d+]/g, '')}`} className="hover:text-white">
                                            {settings.contact.phone}
                                        </a>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-200 text-sm">
                                        <Clock size={18} className="text-pink-400" />
                                        <span>Fast Turnaround & Daily Updates</span>
                                    </div>
                                </div>
                                <Link
                                    href="/contact"
                                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-semibold text-center block shadow-lg shadow-pink-500/25 transition-all hover:shadow-lg hover:shadow-blue-500/30"
                                >
                                    Schedule a Call
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {faqs.length > 0 && (
                <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-black text-slate-900 mb-8 text-center">
                        Questions from businesses in <span className="text-purple-600">{locName}</span>
                    </h2>
                    <div className="space-y-3">
                        {faqs.map((f) => (
                            <details key={f.question} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm">
                                <summary className="cursor-pointer list-none font-semibold text-slate-900 flex justify-between gap-4">
                                    {f.question}
                                    <span className="text-purple-600 transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="mt-3 text-slate-600 leading-relaxed text-[15px]">{f.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>
            )}

            {nearby.length > 0 && (
                <section className="w-full pb-16 px-4 sm:px-6 lg:px-20">
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">{isCity ? 'We also serve nearby areas' : 'Other countries we serve'}</h2>
                    <div className="flex flex-wrap gap-2">
                        {nearby.map((l) => (
                            <Link
                                key={l.slug}
                                href={`/locations/${l.type ?? type}/${l.slug}`}
                                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm text-slate-700 hover:border-purple-300 hover:text-purple-700"
                            >
                                <MapPin size={13} /> {isCity ? `Web development in ${l.name}` : `Software development in ${l.name}`}
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}
