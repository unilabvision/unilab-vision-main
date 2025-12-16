'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';
import ThemeToggle from './ThemeToggle';
import SearchBar from './SearchBar';
import LanguageSwitcher from '../LanguageSwitcher';
import { getUnilabBlogPostBySlug, getUnilabBlogPostAlternateSlug } from '@/app/services/unilabBlogService';

interface HeaderProps {
  primary?: string;
  locale: string;
}

type SupportedLocale = 'tr' | 'en';

export default function Header({ primary = '#a90013', locale }: HeaderProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/tr/logo.png'); // Default logo for SSR
  const [blogPostAlternateSlug, setBlogPostAlternateSlug] = useState<string | null>(null);

  // Handle theme detection and logo update
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      const isDark =
        savedTheme === 'dark' ||
        (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.classList.toggle('dark', isDark);
      setLogoSrc(isDark ? '/tr/logo-2.png' : '/tr/logo.png');
    }
  }, []);

  // Handle scroll effect with debounce
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const handleScroll = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsScrolled(window.scrollY > 20), 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  // Check if current page is a blog post and get alternate slug
  useEffect(() => {
    const checkBlogPostAlternate = async () => {
      try {
        const segments = pathname.split('/');
        const currentLocale = segments[1] as SupportedLocale;
        const isBlogPost = segments.length >= 4 && segments[2] === 'blog' && segments[3];
        
        if (isBlogPost) {
          const slug = segments[3];
          
          // Get current post to find its ID
          const currentPost = await getUnilabBlogPostBySlug(slug, currentLocale);
          
          if (currentPost) {
            const targetLocale = currentLocale === 'tr' ? 'en' : 'tr';
            const alternateSlug = await getUnilabBlogPostAlternateSlug(currentPost.id, targetLocale);
            setBlogPostAlternateSlug(alternateSlug);
          } else {
            setBlogPostAlternateSlug(null);
          }
        } else {
          setBlogPostAlternateSlug(null);
        }
      } catch (error) {
        console.error('Error checking blog post alternate:', error);
        setBlogPostAlternateSlug(null);
      }
    };

    checkBlogPostAlternate();
  }, [pathname]);

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

  return (
    <header
      className={`fixed top-0 left-0 right-0 backdrop-blur-md z-50 transition-all duration-300
        ${isScrolled ? 'bg-[#fff] dark:bg-neutral-900/95 shadow-sm py-3' : 'bg-[#fff] dark:bg-neutral-900/80 py-5'} 
        border-b border-neutral-200 dark:border-neutral-800`}
      style={{ '--primary': primary } as React.CSSProperties}
    >
      <div className="max-w-full mx-auto px-6 sm:px-6 md:px-8 lg:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link href={`/${locale}`} prefetch className="transition-all duration-300 flex items-center">
          <Image
            src={logoSrc}
            alt="UNILAB Vision"
            width={150}
            height={40}
            className="h-8 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation and Actions */}
        <div className="flex items-center space-x-5">
          <DesktopNav locale={locale} />
          <div className="hidden lg:flex items-center space-x-5">
            <SearchBar locale={locale} />
            <LanguageSwitcher blogPostAlternateSlug={blogPostAlternateSlug} />
            <ThemeToggle isDarkMode={logoSrc === '/tr/logo-2.png'} setIsDarkMode={(isDark) => {
              setLogoSrc(isDark ? '/tr/logo-2.png' : '/tr/logo.png');
              document.documentElement.classList.toggle('dark', isDark);
              localStorage.setItem('theme', isDark ? 'dark' : 'light');
            }} />
          </div>
          <div className="lg:hidden flex items-center space-x-4">
            <LanguageSwitcher mobile blogPostAlternateSlug={blogPostAlternateSlug} />
            <ThemeToggle isDarkMode={logoSrc === '/tr/logo-2.png'} setIsDarkMode={(isDark) => {
              setLogoSrc(isDark ? '/tr/logo-2.png' : '/tr/logo.png');
              document.documentElement.classList.toggle('dark', isDark);
              localStorage.setItem('theme', isDark ? 'dark' : 'light');
            }} />
            <button
              className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors duration-200"
              onClick={toggleMobileMenu}
              aria-label={locale === 'tr' ? 'Menüyü aç/kapat' : 'Toggle menu'}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && <MobileNav toggleMobileMenu={toggleMobileMenu} locale={locale} />}
    </header>
  );
}