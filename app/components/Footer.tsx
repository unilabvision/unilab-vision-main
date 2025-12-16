import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Linkedin, Instagram, Mail } from 'lucide-react';
import XIcon from './XIcon'; // Import the new XIcon component

interface FooterProps {
  locale: string;
}

const Footer = ({ locale }: FooterProps) => {
  // Language-based content
  const content = {
    tr: {
      description: "UNILAB Vision, çığır açan yeniliklerle geleceği şekillendirmeye adanmış öncü bir girişimdir. Daha iyi bir yarın için dönüştürücü ürünler geliştirmek üzere disiplinler arası işbirliğinin ve en son teknolojinin gücünden yararlanıyoruz.",
      copyright: `© ${new Date().getFullYear()} UNILAB Vision. Tüm hakları saklıdır.`,
      privacyPolicy: "Gizlilik Politikası",
      termsOfService: "Kullanım Koşulları",
      mainLinks: [
        {
          title: 'UNILAB Vision',
          items: [
            { label: 'Ana Sayfa', href: `/${locale}` },
            { label: 'Hakkımızda', href: `/${locale}/hakkimizda` },
            { label: 'İletişim', href: `/${locale}/iletisim` },
          ],
        },
        {
          title: 'Ne Yapıyoruz?',
          items: [
            { label: 'İnovasyon', href: `/tr/hakkimizda` },
            { label: 'Etkinlikler', href: `https://unicom.net.tr` },
            { label: 'Araştırma', href: `https://research.unilabvision.com/` },
          ],
        },
        {
          title: 'Uzmanlık Alanlarımız',
          items: [
            { label: 'ARGE', href: `https://research.unilabvision.com/` },
            { label: 'Yazılım', href: `https://unidevsoftware.com/` },
            { label: 'Medya', href: `https://darkpost.net/` },
            { label: 'Etkinlik', href: `https://unicom.net.tr` },
            { label: 'Topluluk', href: `https://unidc.org/` },
          ],
        },
        {
          title: 'Bize Katılın',
          items: [
            { label: 'Topluluğumuzu Üye Ol', href: `https://unidc.org/tr/katil` },
            { label: 'Bültenimiz', href: `/tr/bultenimiz` },
            { label: 'Kariyer', href: `/tr/kariyer/` },
          ],
        },
      ],
    },
    en: {
      description: "UNILAB Vision is a pioneering initiative dedicated to shaping the future with groundbreaking innovations. We harness the power of interdisciplinary collaboration and cutting-edge technology to develop transformative products for a better tomorrow.",
      copyright: `© ${new Date().getFullYear()} UNILAB Vision. All rights reserved.`,
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      mainLinks: [
        {
          title: 'UNILAB Vision',
          items: [
            { label: 'Home', href: `/${locale}` },
            { label: 'About Us', href: `/${locale}/about` },
            { label: 'Contact', href: `/${locale}/contact` },
          ],
        },
        {
          title: 'What We Do',
          items: [
            { label: 'Innovation', href: `/en/about` },
            { label: 'Events', href: `https://unicom.net.tr` },
            { label: 'Research', href: `https://research.unilabvision.com/` },
          ],
        },
        {
          title: 'Our Expertise',
          items: [
            { label: 'R&D', href: `https://research.unilabvision.com/` },
            { label: 'Software', href: `https://unidevsoftware.com/` },
            { label: 'Media', href: `https://darkpost.net/` },
            { label: 'Events', href: `https://unicom.net.tr` },
            { label: 'Community', href: `https://unidc.org/` },
          ],
        },
        {
          title: 'Join Us',
          items: [
            { label: 'Become a Member', href: `https://unidc.org/en/join` },
            { label: 'Newsletter', href: `/en/newsletter` },
            { label: 'Careers', href: `/en/careers/` },
          ],
        },
      ],
    },
  };

  // Safely retrieve content (fall back to Turkish if locale is unsupported)
  const t = locale in content ? content[locale as keyof typeof content] : content.tr;

  // Social media links with locale-based handles
  const socialLinks = [
    { icon: Mail, href: 'mailto:info@unilabvision.com', label: 'Email' },
    {
      icon: Instagram,
      href: locale === 'tr' ? 'https://instagram.com/unilabvisiontr' : 'https://instagram.com/unilabvision',
      label: 'Instagram',
    },
    {
      icon: Linkedin,
      href: locale === 'tr' ? 'https://linkedin.com/company/unilabvisiontr' : 'https://linkedin.com/company/unilabvision',
      label: 'LinkedIn',
    },
    {
      icon: XIcon,
      href: locale === 'tr' ? 'https://x.com/unilabvisiontr' : 'https://x.com/unilabvision',
      label: 'X',
    },
  ];

  return (
    <footer className="bg-neutral-900 dark:bg-neutral-950 text-neutral-300 py-16 px-6">
      <div className="container mx-auto max-w-7xl sm:px-2 md:px-8 lg:px-8 xl:px-8 2xl:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <Link href={`/${locale}`} className="block mb-4">
              <Image
                src="/tr/logo-2.png"
                alt="UNILAB Vision"
                width={180}
                height={60}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 text-md leading-relaxed text-neutral-400">
              {t.description}
            </p>
            <div className="mt-6 flex space-x-5">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 hover:text-[#a90013] dark:hover:text-[#ffdee2] transition-colors duration-300"
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          {t.mainLinks.map((section, index) => (
            <div key={index}>
              <h3 className="text-md font-medium text-neutral-100 mb-5">{section.title}</h3>
              <ul className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <Link
                      href={item.href}
                      className="text-sm text-neutral-400 hover:text-[#a90013] dark:hover:text-[#ffdee2] transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-6 border-t border-neutral-800">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              <p className="text-neutral-500 text-sm text-center md:text-left">
                {t.copyright}
              </p>
            </div>
            <div className="flex space-x-6 mt-4 lg:mt-0">
              <Link 
                href={locale === 'tr' ? '/tr/gizlilik' : '/en/privacy'} 
                className="text-neutral-500 hover:text-[#a90013] dark:hover:text-[#ffdee2] transition-colors duration-200 text-sm"
              >
                {t.privacyPolicy}
              </Link>
              <Link 
                href={locale === 'tr' ? '/tr/sartlar-ve-kosullar' : '/en/terms'} 
                className="text-neutral-500 hover:text-[#a90013] dark:hover:text-[#ffdee2] transition-colors duration-200 text-sm"
              >
                {t.termsOfService}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;