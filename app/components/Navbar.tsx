"use client";

import React, { useCallback, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from './ui/SiteLink';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, LogIn, Menu } from 'lucide-react';
import headerLogo from '../assets/header-logo.webp';
import { ADMIN_LOGIN_URL } from '../lib/site';
import ServiceMegaMenu from './services/ServiceMegaMenu';
import ServiceMobileMenu from './services/ServiceMobileMenu';
import SolutionMegaMenu from './solutions/SolutionMegaMenu';
import SolutionMobileMenu from './solutions/SolutionMobileMenu';
import TechnologiesMegaMenu from './technologies/TechnologiesMegaMenu';
import TechnologiesMobileMenu from './technologies/TechnologiesMobileMenu';
import IndustriesMegaMenu from './industries/IndustriesMegaMenu';
import IndustriesMobileMenu from './industries/IndustriesMobileMenu';
import CompanyMegaMenu from './company/CompanyMegaMenu';
import MobileTabBar from './mobile/MobileTabBar';
import type { MobileSection } from './mobile/MobileMenuSheet';
import type { NavigationData } from '../lib/cms/content';

const MobileMenuSheet = dynamic(() => import('./mobile/MobileMenuSheet'), { ssr: false });

// This CMS upload is the same artwork as the built-in logo.
const DEFAULT_CMS_LOGO = 'https://res.cloudinary.com/srwljslz/image/upload/v1793726937/thewebhero/brand/gtznkxgxrgwlmv5p49pw.png';

interface NavbarProps {
    nav: NavigationData;
    /** Ready-made tel:/wa.me links and email from Admin → Contact & Social. */
    contact: { tel?: string; whatsapp?: string; email?: string };
    /** Logo from Admin → Site settings (falls back to the built-in file). */
    logo?: string;
}

export default function Navbar({ nav, contact, logo }: NavbarProps) {
    const logoSource = !logo || logo === DEFAULT_CMS_LOGO || logo === '/logo.png' || logo === '/logo.webp'
        ? headerLogo
        : logo;
    const [isServicesMenuOpen, setIsServicesMenuOpen] = useState(false);
    const [isSolutionsMenuOpen, setIsSolutionsMenuOpen] = useState(false);
    const [isTechnologiesMenuOpen, setIsTechnologiesMenuOpen] = useState(false);
    const [isIndustriesMenuOpen, setIsIndustriesMenuOpen] = useState(false);
    const [isCompanyMenuOpen, setIsCompanyMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileMenuType, setMobileMenuType] = useState<MobileSection | 'main' | null>(null);
    const closeMobile = useCallback(() => {
        setIsMobileMenuOpen(false);
        setMobileMenuType(null);
    }, []);
    const openMobile = (type: MobileSection | 'main') => {
        setMobileMenuType(type);
        setIsMobileMenuOpen(true);
    };

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services', hasDropdown: true, isServices: true },
        { name: 'Solutions', href: '/solutions', hasDropdown: true, isSolutions: true },
        { name: 'Technologies', href: '/technologies', hasDropdown: true, isTechnologies: true },
        { name: 'Industries', href: '/industries', hasDropdown: true, isIndustries: true },
        { name: 'Portfolio', href: '/portfolio' },
        { name: 'Blog', href: '/blog' },
        { name: 'Company', href: '/company', hasDropdown: true, isCompany: true },
    ];

    const pathname = usePathname();

    return (
        <>
        <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm pt-[env(safe-area-inset-top)]">
            <div className="w-full px-4 sm:px-6 lg:px-20">
                <div className="flex justify-between items-center h-14 lg:h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex pr-2 items-center">
                        <Link href="/" className="relative block h-11 w-44 sm:h-12 sm:w-48 lg:h-14 lg:w-56">
                            <Image
                                src={logoSource}
                                alt="TheWebHero"
                                fill
                                sizes="(min-width: 1024px) 224px, (min-width: 640px) 192px, 176px"
                                quality={60}
                                className="object-contain object-left"
                                loading="eager"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden xl:flex space-x-1">
                        {navLinks.map((link) => {
                            const isServices = link.isServices;
                            const isSolutions = link.isSolutions;
                            const isTechnologies = link.isTechnologies;
                            const isIndustries = link.isIndustries;
                            const isCompany = link.isCompany;
                            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));

                            return (
                                <div
                                    key={link.name}
                                    className="relative group"
                                    onMouseEnter={() => {
                                        if (isServices) {
                                            setIsServicesMenuOpen(true);
                                            setIsSolutionsMenuOpen(false);
                                            setIsTechnologiesMenuOpen(false);
                                            setIsIndustriesMenuOpen(false);
                                            setIsCompanyMenuOpen(false);
                                        } else if (isSolutions) {
                                            setIsSolutionsMenuOpen(true);
                                            setIsServicesMenuOpen(false);
                                            setIsTechnologiesMenuOpen(false);
                                            setIsIndustriesMenuOpen(false);
                                            setIsCompanyMenuOpen(false);
                                        } else if (isTechnologies) {
                                            setIsTechnologiesMenuOpen(true);
                                            setIsServicesMenuOpen(false);
                                            setIsSolutionsMenuOpen(false);
                                            setIsIndustriesMenuOpen(false);
                                            setIsCompanyMenuOpen(false);
                                        } else if (isIndustries) {
                                            setIsIndustriesMenuOpen(true);
                                            setIsServicesMenuOpen(false);
                                            setIsSolutionsMenuOpen(false);
                                            setIsTechnologiesMenuOpen(false);
                                            setIsCompanyMenuOpen(false);
                                        } else if (isCompany) {
                                            setIsCompanyMenuOpen(true);
                                            setIsServicesMenuOpen(false);
                                            setIsSolutionsMenuOpen(false);
                                            setIsTechnologiesMenuOpen(false);
                                            setIsIndustriesMenuOpen(false);
                                        } else {
                                            setIsServicesMenuOpen(false);
                                            setIsSolutionsMenuOpen(false);
                                            setIsTechnologiesMenuOpen(false);
                                            setIsIndustriesMenuOpen(false);
                                            setIsCompanyMenuOpen(false);
                                        }
                                    }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => {
                                            setIsServicesMenuOpen(false);
                                            setIsSolutionsMenuOpen(false);
                                            setIsTechnologiesMenuOpen(false);
                                            setIsIndustriesMenuOpen(false);
                                            setIsCompanyMenuOpen(false);
                                        }}
                                        className={`px-2.5 2xl:px-3 py-2 text-[15px] 2xl:text-[16px] whitespace-nowrap flex items-center transition-all ${isActive
                                                ? 'font-semibold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500'
                                                : 'font-medium text-slate-700 hover:text-purple-600'
                                            }`}
                                    >
                                        {link.name}
                                        {link.hasDropdown && (
                                            <ChevronDown
                                                size={14}
                                                className={`ml-1 transition-transform ${isActive ? "text-purple-500 " : ""}${((isServices && isServicesMenuOpen) || (isSolutions && isSolutionsMenuOpen) || (isTechnologies && isTechnologiesMenuOpen) || (isIndustries && isIndustriesMenuOpen) || (isCompany && isCompanyMenuOpen))
                                                        ? 'rotate-180 text-purple-600 opacity-100'
                                                        : 'opacity-50 group-hover:opacity-100'
                                                    }`}
                                            />
                                        )}
                                    </Link>
                                </div>
                            );
                        })}
                    </nav>

                    {/* Right Actions */}
                    <div className="hidden lg:flex items-center space-x-4">
                        <Link
                            href="/get-a-quote"
                            className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-5 py-2 whitespace-nowrap rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 flex items-center group text-sm"
                        >
                            Get a Quote
                            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                    </div>

                    {/* Phones and tablets: sign-in (navigation lives in the bottom tab bar; WhatsApp and
                        Call are the floating buttons, so they are not repeated here) */}
                    <a
                        href={ADMIN_LOGIN_URL}
                        rel="nofollow"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 px-4 text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(124,58,237,0.8)] active:scale-95 lg:hidden"
                    >
                        <LogIn className="h-4 w-4" aria-hidden="true" />
                        Login
                    </a>

                    {/* Small laptops: the desktop nav does not fit yet */}
                    <div className="hidden lg:flex xl:hidden items-center">
                        <button
                            onClick={() => openMobile('main')}
                            aria-label="Open Navigation Menu"
                            className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Services Desktop Mega Menu */}
            <ServiceMegaMenu
                categories={nav.services}
                isOpen={isServicesMenuOpen}
                onClose={() => setIsServicesMenuOpen(false)}
            />

            {/* Solutions Desktop Mega Menu */}
            <SolutionMegaMenu
                categories={nav.solutions}
                isOpen={isSolutionsMenuOpen}
                onClose={() => setIsSolutionsMenuOpen(false)}
            />

            {/* Technologies Desktop Mega Menu */}
            <TechnologiesMegaMenu
                categories={nav.technologies}
                isOpen={isTechnologiesMenuOpen}
                onClose={() => setIsTechnologiesMenuOpen(false)}
            />

            {/* Industries Desktop Mega Menu */}
            <IndustriesMegaMenu
                categories={nav.industries}
                isOpen={isIndustriesMenuOpen}
                onClose={() => setIsIndustriesMenuOpen(false)}
            />

            {/* Company Desktop Mega Menu */}
            <CompanyMegaMenu
                isOpen={isCompanyMenuOpen}
                onClose={() => setIsCompanyMenuOpen(false)}
            />
        </header>

            {/* Mobile Navigation: outside <header>, whose backdrop-filter would trap fixed overlays */}
            {isMobileMenuOpen && mobileMenuType === 'main' && (
                <MobileMenuSheet
                    isOpen
                    onClose={closeMobile}
                    onOpenSection={openMobile}
                    contact={contact}
                    logo={logo}
                />
            )}
            <ServiceMobileMenu categories={nav.services} isOpen={isMobileMenuOpen && mobileMenuType === 'services'} onClose={closeMobile} />
            <SolutionMobileMenu categories={nav.solutions} isOpen={isMobileMenuOpen && mobileMenuType === 'solutions'} onClose={closeMobile} />
            <TechnologiesMobileMenu categories={nav.technologies} isOpen={isMobileMenuOpen && mobileMenuType === 'technologies'} onClose={closeMobile} />
            <IndustriesMobileMenu categories={nav.industries} isOpen={isMobileMenuOpen && mobileMenuType === 'industries'} onClose={closeMobile} />
            <MobileTabBar menuOpen={isMobileMenuOpen} onMenu={() => (isMobileMenuOpen ? closeMobile() : openMobile('main'))} />
        </>
    );
}



