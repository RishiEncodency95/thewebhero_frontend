'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import ServiceBreadcrumb from './ServiceBreadcrumb';

type ServiceHeroProps = {
    title: string;
    categoryName: string;
    categorySlug: string;
    shortDescription: string;
    description: string;
};

export default function ServiceHero({
    title,
    categoryName,
    categorySlug,
    shortDescription,
    description,
}: ServiceHeroProps) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-[#07112f] to-[#0a1945] text-white pt-8 pb-16 lg:pb-24">
            {/* Ambient Background Blur Elements */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
            <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[140px]" />

            <div className="relative w-full px-4 sm:px-6 lg:px-20">
                <div className="mb-6 text-slate-300">
                    <ServiceBreadcrumb
                        categoryName={categoryName}
                        categorySlug={categorySlug}
                        title={title}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
                    {/* Hero Left Content */}
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-300 backdrop-blur-md mb-6">
                            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                            <span>{categoryName} Expertise</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight text-white mb-6">
                            {title}
                        </h1>

                        <p className="text-lg sm:text-xl font-semibold text-blue-100/90 mb-4 leading-relaxed">
                            {shortDescription}
                        </p>

                        <p className="text-sm sm:text-base text-slate-300 mb-8 leading-relaxed max-w-2xl">
                            {description}
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-wrap items-center gap-4">
                            <Link
                                href="/get-a-quote"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 hover:scale-[1.02]"
                            >
                                <span>Get a Free Quote</span>
                                <ArrowRight className="h-4 w-4" />
                            </Link>

                            <a
                                href="#capabilities"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-all hover:bg-slate-700 hover:text-white"
                            >
                                <span>Explore Capabilities</span>
                            </a>
                        </div>

                        {/* Value Highlights */}
                        <div className="mt-10 pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                                <span>100% Production Ready</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                                <ShieldCheck className="h-4 w-4 text-blue-400 shrink-0" />
                                <span>Enterprise Security</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" />
                                <span>Scalable Architecture</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Right Visual Card */}
                    <div className="lg:col-span-5">
                        <div className="relative rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-xl">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                                <div className="flex items-center gap-2">
                                    <div className="h-3 w-3 rounded-full bg-red-500" />
                                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                                    <div className="h-3 w-3 rounded-full bg-green-500" />
                                </div>
                                <span className="text-xs font-mono text-slate-400">TheWebHero // {categorySlug}</span>
                            </div>

                            <div className="space-y-4">
                                <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-4">
                                    <h4 className="text-sm font-semibold text-blue-300 mb-1">Tailored Service Execution</h4>
                                    <p className="text-xs text-slate-300 leading-relaxed">
                                        Custom engineered to match your specifications, security policies, and performance goals.
                                    </p>
                                </div>

                                <div className="space-y-2.5">
                                    <div className="flex justify-between items-center text-xs text-slate-400">
                                        <span>Code Quality & Testing</span>
                                        <span className="font-semibold text-emerald-400">100%</span>
                                    </div>
                                    <div className="h-2 w-full rounded-full bg-slate-800">
                                        <div className="h-2 rounded-full bg-emerald-500 w-full" />
                                    </div>

                                    <div className="flex justify-between items-center text-xs text-slate-400 pt-2">
                                        <span>Security Standard</span>
                                        <span className="font-semibold text-blue-400">ISO & OWASP Verified</span>
                                    </div>
                                    <div className="h-2 w-full rounded-full bg-slate-800">
                                        <div className="h-2 rounded-full bg-blue-500 w-full" />
                                    </div>
                                </div>

                                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                                    <span>Deployment Support</span>
                                    <span className="font-semibold text-purple-300">Included SLA Retainer</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
