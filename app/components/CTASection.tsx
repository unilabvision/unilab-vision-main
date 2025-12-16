'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  locale: string;
}

interface CTAContent {
  title: string;
  subtitle: string;
  buttonText: string;
}

async function getCTAContent(locale: string): Promise<CTAContent> {
  const content: { [key: string]: CTAContent } = {
    tr: {
      title: 'İletişim',
      subtitle: 'Projelerimiz hakkında bilgi almak veya iş birliği önerileriniz için bize ulaşın.',
      buttonText: 'Bize Ulaşın',
    },
    en: {
      title: 'Contact',
      subtitle: 'Get in touch with us for information about our projects or collaboration proposals.',
      buttonText: 'Contact Us',
    },
  };

  return content[locale] || content.tr;
}

export default function CTASection({ locale }: CTASectionProps) {
  const [content, setContent] = useState<CTAContent | null>(null);

  React.useEffect(() => {
    getCTAContent(locale).then(setContent);
  }, [locale]);

  if (!content) {
    return <div>Loading...</div>;
  }

  return (
    <section className="py-4 mb-24 bg-white dark:bg-neutral-900">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Sol taraf - Başlık ve Yönlendirme */}
          <div>
            <div className="mb-12">
              <h2 className="text-3xl font-medium text-neutral-900 dark:text-neutral-100 mb-4">
                {content.title}
              </h2>
              <div className="w-12 h-px bg-[#990000] mb-6"></div>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {content.subtitle}
              </p>
            </div>
            <Link
              href={`/${locale}/${locale === 'tr' ? 'iletisim' : 'contact'}`}
              className="group inline-flex items-center px-8 py-3 bg-[#990000] text-white font-medium hover:bg-[#800000] focus:outline-none focus:ring-2 focus:ring-[#990000] focus:ring-offset-2 transition-colors duration-200"
              aria-label={content.buttonText}
            >
              <span className="transition-transform duration-300">{content.buttonText}</span>
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300" />
            </Link>
          </div>

          {/* Sağ taraf - Görsel */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="rounded-sm overflow-hidden" style={{ aspectRatio: '4 / 2' }}>
                <Image
                  src="/tr/images/UNILAB-scaled.webp"
                  alt="Contact Us"
                  width={500}
                  height={250}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#990000]/10 to-transparent"></div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-16 h-16 border-2 border-[#990000]/20 rounded-sm"></div>
              <div className="absolute -top-2 -left-2 w-12 h-12 border-2 border-[#990000]/15 rounded-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}