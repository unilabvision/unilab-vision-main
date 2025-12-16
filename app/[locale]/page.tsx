// app/[locale]/page.tsx
import HeroSlider from '../components/HeroSlider';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import InsightSection from '../components/InsightSection';
import DivisionsSection from '../components/DivisionsSection';
import FAQContent from '../components/FAQContent';
import GlobalPresenceSection from '../components/GlobalPresenceSection';
import CTASection from '../components/CTASection';
import VisualHighlightSection from '../components/VisualHighlightSection';

// FIX: Make component async and await params
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const resolvedParams = await params; // Added: await params
  const locale = resolvedParams.locale || 'tr'; // Changed: use resolvedParams

  return (
    <main className="min-h-screen bg-white dark:bg-neutral-900">
      <div>
        <HeroSlider locale={locale} />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <HeroSection locale={locale} />
      </div>
      <div className="relative w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-100/80 via-pink-100/80 to-red-100/80 dark:from-violet-950/40 dark:via-pink-950/40 dark:to-red-950/40"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <InsightSection locale={locale} />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AboutSection locale={locale} />
        <VisualHighlightSection locale={locale} />
        <DivisionsSection locale={locale} />
        <FAQContent locale={locale} />
        <GlobalPresenceSection locale={locale} />
        <CTASection locale={locale} />
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return [
    { locale: 'tr' },
    { locale: 'en' },
  ];
}