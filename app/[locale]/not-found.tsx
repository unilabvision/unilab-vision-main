// app/[locale]/not-found.tsx - Dynamic locale-based 404 Page
'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function NotFound() {
  const params = useParams();
  const locale = params?.locale as string || 'en';
  
  // Determine if locale is Turkish
  const isturkish = locale === 'tr';
  
  // Localized content
  const content = {
    tr: {
      title: '404 - Sayfa Bulunamadı',
      heading: 'Sayfa Bulunamadı',
      description: 'Aradığınız sayfa kaldırılmış veya geçici olarak kullanılamıyor olabilir.',
      homeButton: 'Ana Sayfaya Dön',
      blogButton: 'Blog\'a Git'
    },
    en: {
      title: '404 - Page Not Found',
      heading: 'Page Not Found',
      description: 'The page you are looking for might have been removed or is temporarily unavailable.',
      homeButton: 'Back to Home',
      blogButton: 'Go to Blog'
    }
  };
  
  const t = content[isturkish ? 'tr' : 'en'];
  
  // Update document title
  if (typeof document !== 'undefined') {
    document.title = t.title;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-900">
      <div className="text-center max-w-lg">
        {/* Logo */}
       
       
        
        {/* 404 Visual Element */}
        <div className="relative w-full h-40 mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-9xl font-bold text-black dark:text-[#a90013]/20">404</span>
          </div>
          
        </div>
        
        <h1 className="text-3xl font-bold text-neutral-800 dark:text-neutral-200 mb-4">
          {t.heading}
        </h1>
        <p className="mt-2 text-lg text-neutral-600 dark:text-neutral-400 mb-8">
          {t.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link 
            href={`/${locale}`}
            className="bg-[#a90013] hover:bg-[#8a0010] dark:bg-[#a90013] dark:hover:bg-[#8a0010] text-white py-3 px-8 rounded-sm text-md font-medium inline-block transition-colors"
          >
            {t.homeButton}
          </Link>
          <Link 
            href={`/${locale}/blog`}
            className="bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 py-3 px-8 rounded-sm text-md font-medium inline-block transition-colors"
          >
            {t.blogButton}
          </Link>
        </div>
      </div>
    </div>
  );
}