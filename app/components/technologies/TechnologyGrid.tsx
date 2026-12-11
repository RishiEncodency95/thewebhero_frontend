'use client';

import React, { useState } from 'react';
import { TechnologyCategoryGroup } from '../../types/technology';
import TechnologyCategory from './TechnologyCategory';
import { Search } from 'lucide-react';

type TechnologyGridProps = {
    categories: TechnologyCategoryGroup[];
};

export default function TechnologyGrid({ categories }: TechnologyGridProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    const filteredCategories = categories
        .map((cat) => {
            if (selectedCategory !== 'all' && cat.slug !== selectedCategory) {
                return null;
            }

            const matchingTechnologies = cat.technologies.filter(
                (t) =>
                    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    t.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (matchingTechnologies.length === 0 && searchQuery) {
                return null;
            }

            return {
                ...cat,
                technologies: searchQuery ? matchingTechnologies : cat.technologies,
            };
        })
        .filter(Boolean) as TechnologyCategoryGroup[];

    return (
        <section className="py-12 bg-white">
            <div className="w-full px-4 sm:px-6 lg:px-20">
                {/* Search & Category Filter Controls */}
                <div className="mb-14 space-y-6">
                    <div className="relative max-w-xl mx-auto">
                        <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search tech stack (e.g. React, Next.js, Flutter, AWS, Docker, AI, Python...)"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-full border border-slate-300 bg-slate-50 py-3.5 pl-12 pr-4 text-sm font-medium text-slate-900 shadow-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                        <button
                            onClick={() => setSelectedCategory('all')}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${selectedCategory === 'all'
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            All Tech Stack ({categories.length})
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.slug}
                                onClick={() => setSelectedCategory(cat.slug)}
                                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${selectedCategory === cat.slug
                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {filteredCategories.length > 0 ? (
                    <div className="space-y-12 sm:space-y-20">
                        {filteredCategories.map((cat) => (
                            <TechnologyCategory key={cat.slug} category={cat} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 rounded-2xl border border-dashed border-slate-300 bg-slate-50">
                        <p className="text-lg font-semibold text-slate-700">No technologies match &quot;{searchQuery}&quot;</p>
                        <p className="text-sm text-slate-500 mt-1">Try searching for keywords like React, Node, Cloud, or Docker.</p>
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedCategory('all');
                            }}
                            className="mt-4 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-6 py-2.5 text-xs font-semibold text-white shadow-md hover:shadow-lg hover:shadow-blue-500/30"
                        >
                            Clear Search Filters
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
