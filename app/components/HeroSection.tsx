// components/HeroSection.tsx - Updated with Syne + Arimo font system
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Button from './ui/Button';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  locale: string;
}

// Fetch hero content based on locale
async function getHeroContent(locale: string) {
  // In a real application, this would fetch data from Supabase or another source
  // For now, return static data with locale-specific links
  return {
    headline: locale === 'tr'
      ? "UNILAB Vision olarak geleceği şekillendiren projeler üretiyoruz, yenilikçi fikirlerle yarını tasarlıyoruz!"
      : "At UNILAB Vision, we create projects that shape the future, designing tomorrow with innovative ideas!",
    description: locale === 'tr'
      ? "Sadece bugünü değil, geleceği değiştiren projeler üretiyoruz. İnovasyon ve yaratıcılıkla donanmış bir ekip olarak, her gün yeni fikirlerle yarının dünyasını şekillendiriyoruz. Topluma ve çevreye duyarlı çözümlerimizle sadece bugünü değil, yarını da daha iyi bir yer haline getirmeyi hedefliyoruz."
      : "We produce projects that change not only today but also the future. As a team equipped with innovation and creativity, we shape tomorrow's world with new ideas every day. With our solutions sensitive to society and the environment, we aim to make not only today but also tomorrow a better place.",
    cta: locale === 'tr' ? "UNILAB Vision'ı Keşfet" : "Discover UNILAB Vision",
    ctaLink: locale === 'tr' ? '/tr/hakkimizda' : '/en/about',
    servicesLink: locale === 'tr' ? '/tr/projelerimiz' : '/en/projects',
    secondaryCta: locale === 'tr' ? 'Neler yapıyoruz?' : 'What we do?',
    hoverText: locale === 'tr' 
      ? 'Bilim ve Teknolojiyle Geleceği Şekillendiriyoruz'
      : 'Shaping the Future with Science and Technology',
  };
}

export default async function HeroSection({ locale }: HeroSectionProps) {
  try {
    const content = await getHeroContent(locale);

    const renderHighlightedHeadline = () => {
      if (locale === 'tr') {
        const parts = content.headline.split('yenilikçi fikirlerle');
        return (
          <>
            {parts[0]}
            <span className="text-[#990000] dark:text-[#fff] border-b-2 border-[#990000]">yenilikçi fikirlerle</span>
            {parts[1]}
          </>
        );
      } else {
        const parts = content.headline.split('innovative ideas');
        return (
          <>
            {parts[0]}
            <span className="text-[#990000] dark:text-[#fff] border-b-2 border-[#990000]">innovative ideas</span>
            {parts[1]}
          </>
        );
      }
    };

    return (
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Content */}
            <div className="text-left order-2 lg:order-1">
              {/* Main Headline - Syne Font */}
              <h1 className="font-syne text-3xl lg:text-4xl xl:text-4xl font-medium text-neutral-900 dark:text-neutral-100 leading-tight mb-6">
                {renderHighlightedHeadline()}
              </h1>

              <div className="w-16 h-px bg-[#990000] dark:bg-[#990000] mb-6"></div>

              {/* Description - Arimo Font */}
              <p className="font-arimo text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8 max-w-2xl">
                {content.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href={content.ctaLink}>
                  <Button
                    variant="primary"
                    className="font-arimo bg-neutral-800 hover:bg-neutral-900 dark:bg-neutral-700 dark:hover:bg-neutral-600 text-white border-0 rounded-sm py-3 px-8 text-md font-medium flex items-center"
                  >
                    {content.cta}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>

                <Link href={content.servicesLink}>
                  <Button
                    variant="secondary"
                    className="font-arimo bg-transparent border border-neutral-300 hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-600 text-neutral-800 dark:text-neutral-300 rounded-sm py-3 px-8 text-md font-medium"
                  >
                    {content.secondaryCta}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right side - Image with Hover Effects (Hidden on mobile) */}
            <div className="hidden lg:block order-1 lg:order-2">
              <div className={`relative h-[400px] lg:h-[500px] w-full bg-neutral-100 dark:bg-neutral-800 rounded-sm overflow-hidden group ${styles.imageContainer}`}>
                <Image
                  src="/tr/images/unilab-vision-home-1.webp"
                  alt="UNILAB Vision"
                  fill
                  className={`object-cover transition-transform duration-1000 ease-in-out ${styles.imageHover}`}
                  priority
                />
                
                {/* Primary Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-[#990000]/70 to-transparent opacity-0 transition-opacity duration-700 ease-in-out ${styles.overlay}`} />
                
                {/* Secondary Overlay for Depth */}
                <div className={`absolute inset-0 bg-[#990000]/10 opacity-0 transition-opacity duration-900 ease-in-out ${styles.secondaryOverlay}`} />
                
                {/* Hover Text - Syne Font for impact */}
                <div className={`absolute bottom-8 left-8 max-w-lg ${styles.textContainer}`}>
                  <p className={`font-syne text-white text-2xl font-medium tracking-wide ${styles.textAppear}`}>
                    {content.hoverText}
                  </p>
                  <div className={`w-0 h-0.5 bg-white mt-2 transition-all duration-500 ease-in-out ${styles.underline}`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Failed to load hero content:', error);
    return (
      <section className="py-16 lg:py-20 relative">
        <div className="container mx-auto">
          <p className="font-arimo">
            {locale === 'tr'
              ? 'İçerik yüklenirken bir hata oluştu. Detaylar için konsolu kontrol edin.'
              : 'An error occurred while loading content. Check the console for details.'}
          </p>
        </div>
      </section>
    );
  }
}