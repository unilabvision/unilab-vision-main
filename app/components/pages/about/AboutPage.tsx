'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { Code, Lightbulb, Share2, CalendarDays, Users, Target, Award, Heart, Globe, Search, TrendingUp, Rocket, Building, Handshake, Compass, Eye } from 'lucide-react';
import Image from 'next/image';

interface ServicesSectionProps {
  locale: string;
}

interface Service {
  id: string;
  title: string;
  description: string;
}

interface Value {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: {
    linkedin: string;
    x?: string; // Changed from twitter to x
    email: string;
  };
}

interface HistoryItem {
  year: string;
  title: string;
  description: string;
  icon: string;
  stats: string;
  highlight?: boolean;
}

interface ServicesData {
  servicesTitle: string;
  servicesSubtitle: string;
  services: Service[];
  teamTitle: string;
  teamSubtitle: string;
  valuesTitle: string;
  valuesSubtitle: string;
  historyTitle: string;
  historySubtitle: string;
}

interface ContentData {
  values: Value[];
  team: TeamMember[];
  history: HistoryItem[];
}

// Icon mapping for services and values - Updated for dark mode
const iconMap: { [key: string]: React.ReactNode } = {
  research: <Lightbulb className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  vision: <Eye className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  mission: <Compass className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  community: <Users className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  innovation: <Lightbulb className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  partnership: <Handshake className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  software: <Code className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  media: <Share2 className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  events: <CalendarDays className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  collaboration: <Users className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  excellence: <Award className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  impact: <Target className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  Search: <Search className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  Globe: <Globe className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  Heart: <Heart className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  BookOpen: <TrendingUp className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  // History icons
  foundation: <Rocket className="w-5 h-5 text-white" strokeWidth={1.5} />,
  projects: <Building className="w-5 h-5 text-white" strokeWidth={1.5} />,
  events_history: <CalendarDays className="w-5 h-5 text-white" strokeWidth={1.5} />,
  global: <Globe className="w-5 h-5 text-white" strokeWidth={1.5} />
};

// Services data - Moved outside to prevent recreation
const servicesData: { [key: string]: ServicesData } = {
  tr: {
    servicesTitle: "Biz kimiz?",
    servicesSubtitle: "UNILAB Vision olarak, bilim ve teknoloji dünyasında fark yaratan kimliğimizi ve değerlerimizi tanımlayan beş temel unsur.",
    services: [
      {
        id: "vision",
        title: "Vizyonumuz",
        description: "Gençlerin ve genç hissedenlerin bilim ve teknoloji alanında potansiyellerini keşfetmelerine ilham veren, küresel çapta tanınan bir platform olmayı hedefliyoruz."
      },
      {
        id: "mission",
        title: "Misyonumuz",
        description: "Geleceğe yönelik yenilikçi projeler geliştirerek bilim ve teknoloji alanında toplumsal fayda ve etki yaratmayı hedefliyoruz."
      },
      {
        id: "community",
        title: "Topluluğumuz",
        description: "50.000'den fazla takipçi kitlemiz ve yüzlerce üyemizle bilgi paylaşımını ve işbirliğini teşvik ediyoruz."
      },
      {
        id: "innovation",
        title: "İnovasyon Anlayışımız",
        description: "Her projede yaratıcılığı ve teknolojik yeniliği ön planda tutarak, sektörde öncü çözümler geliştiriyoruz."
      },
      {
        id: "partnership",
        title: "İşbirliği Felsefemiz",
        description: "Akademisyenler, sektör uzmanları ve genç yetenekler arasında köprü kurarak güçlü bir ekosistem oluşturuyoruz."
      }
    ],
    teamTitle: "Yönetim Ekibimiz",
    teamSubtitle: "UNILAB Vision'ı oluşturan deneyimli ve tutkulu yönetim ekibimiz.",
    valuesTitle: "Değerlerimiz",
    valuesSubtitle: "UNILAB Vision olarak benimsediğimiz temel değerler.",
    historyTitle: "Tarihçemiz",
    historySubtitle: "2019'dan bugüne UNILAB Vision'ın gelişim hikayesi."
  },
  en: {
    servicesTitle: "Who we are?",
    servicesSubtitle: "As UNILAB Vision, five fundamental elements that define our identity and values that make a difference in the world of science and technology.",
    services: [
      {
        id: "vision",
        title: "Our Vision",
        description: "We aim to become a globally recognized platform that inspires young people and those who feel young to discover their potential in science and technology."
      },
      {
        id: "mission",
        title: "Our Mission",
        description: "We aim to create social benefit and impact in the field of science and technology by developing innovative projects for the future."
      },
      {
        id: "community",
        title: "Our Community",
        description: "With over 50,000 followers and hundreds of members, we encourage knowledge sharing and collaboration."
      },
      {
        id: "innovation",
        title: "Our Innovation Approach",
        description: "We develop pioneering solutions in the industry by prioritizing creativity and technological innovation in every project."
      },
      {
        id: "partnership",
        title: "Our Collaboration Philosophy",
        description: "We create a strong ecosystem by building bridges between academics, industry experts and young talents."
      }
    ],
    teamTitle: "Our Management Team",
    teamSubtitle: "Our experienced and passionate team that makes up UNILAB Vision.",
    valuesTitle: "Our Values",
    valuesSubtitle: "The core values we embrace as UNILAB Vision.",
    historyTitle: "Our History",
    historySubtitle: "The development story of UNILAB Vision from 2019 to today."
  }
};

// Content data
const contentData: { [key: string]: ContentData } = {
  tr: {
    values: [
      {
        id: "innovation",
        title: "İnovasyon",
        description: "Geleceği şekillendiren yenilikçi fikirler üretmek ve bunları hayata geçirmek için sürekli araştırma yapıyoruz.",
        icon: "innovation"
      },
      {
        id: "collaboration",
        title: "İşbirliği",
        description: "Farklı disiplinlerden uzmanlar ve gençlerle birlikte çalışarak daha güçlü ve etkili çözümler geliştiriyoruz.",
        icon: "collaboration"
      },
      {
        id: "excellence",
        title: "Mükemmellik",
        description: "Her projede en yüksek kalite standartlarını hedefleyerek sürekli gelişim ve öğrenme kültürünü benimseriz.",
        icon: "excellence"
      },
      {
        id: "impact",
        title: "Etki",
        description: "Toplumsal faydaya odaklanarak, projelerimizin gerçek dünyada pozitif değişim yaratmasını sağlıyoruz.",
        icon: "impact"
      }
    ],
    team: [
      {
        id: 1,
        name: "Yasin Polat",
        role: "Founder & Co-CEO",
        bio: "UNILAB Vision’ın kurucusu ve eş yöneticisi olarak, yapay zeka ve biyomühendislik alanlarında disiplinler arası projelere liderlik ediyor. Stratejik vizyonuyla, yenilikçi ve sürdürülebilir çözümler geliştiriyor.",
        image: "/tr/yasin-polat.webp",
        socials: {
          linkedin: "https://www.linkedin.com/in/yasin-polat/",
          x: "http://x.com/iamyasinpolat",
          email: "mailto:yasin@unilabvision.com"
        }
      },
      {
        id: 2,
        name: "Burcu Özmenteşe",
        role: "Co-CEO",
        bio: "UNILAB Vision’ın eş yöneticisi olarak, liderlik ve organizasyonel gelişim süreçlerinde kilit rol üstleniyor. Platformumuzun sürdürülebilir büyümesini ve vizyoner ilerleyişini destekliyor.",
        image: "/tr/burcu-nisa-ozmentese.webp",
        socials: {
          linkedin: "https://www.linkedin.com/in/burcuozmentese/",
          email: "mailto:burcu@unilabvision.com"
        }
      },
      {
        id: 3,
        name: "Hatice Eliz Meraklı",
        role: "UNICOM Event Genel Koordinatörü",
        bio: "UNICOM Event'in genel koordinatörü olarak, bilim ve teknoloji temelli etkinliklerin planlanmasında ve yürütülmesinde aktif rol alıyor. Katılımcılara ilham veren deneyimler oluşturma vizyonunu benimsiyor.",
        image: "/tr/hatice-eliz-merakli.webp",
        socials: {
          linkedin: "https://www.linkedin.com/in/hatice-eliz-merakl%C4%B1/",
          email: "haticeeliz@unilabvision.com"
        }
      },
      {
        id: 4,
        name: "Hatice Kübra Orhan",
        role: "Darkpost Media Genel Koordinatörü",
        bio: "Dark Science dergimizin yayın süreçlerini yöneten Kübra, Darkpost Media'nın genel koordinatörü olarak medya üretimi, içerik yönetimi ve kitle etkileşimi alanlarında stratejik çalışmalar yürütüyor.",
        image: "/tr/kubra-orhan.webp",
        socials: {
          linkedin: "https://www.linkedin.com/in/hatice-k%C3%BCbra-orhan-a34142325/",
          email: "haticekubra@unilabvision.com"
        }
      }
    ],
    history: [
      {
        year: "2020",
        title: "Kuruluş",
        description: "UNILAB Vision, 2020 yılında bilim ve teknoloji odaklı bir platform olarak kuruldu.",
        icon: "foundation",
        stats: "İlk adım",
        highlight: true
      },
      {
        year: "2020",
        title: "İlk Projeler",
        description: "Medya ve bilim iletişimi alanlarında ilk projelerimizi hayata geçirdik ve platformumuz büyümeye başladı.",
        icon: "projects",
        stats: "5+ Proje"
      },
      {
        year: "2023",
        title: "Etkinlik Düzenleme",
        description: "Online ve fiziki etkinlikler düzenleyerek bilgi paylaşımı ve networking imkanları sunduk.",
        icon: "events_history",
        stats: "1000+ Katılımcı"
      },
      {
        year: "2025",
        title: "Küresel Vizyon",
        description: "Uluslararası projeler ve işbirlikleri ile küresel çapta tanınan bir platform haline geldik.",
        icon: "global",
        stats: "50K+ Takipçi",
        highlight: true
      }
    ]
  },
  en: {
    values: [
      {
        id: "innovation",
        title: "Innovation",
        description: "We continuously research to generate innovative ideas that shape the future and bring them to life.",
        icon: "innovation"
      },
      {
        id: "collaboration",
        title: "Collaboration",
        description: "We develop stronger and more effective solutions by working with experts and young people from different disciplines.",
        icon: "collaboration"
      },
      {
        id: "excellence",
        title: "Excellence",
        description: "We aim for the highest quality standards in every project and embrace a culture of continuous improvement and learning.",
        icon: "excellence"
      },
      {
        id: "impact",
        title: "Impact",
        description: "Focusing on social benefit, we ensure that our projects create positive change in the real world.",
        icon: "impact"
      }
    ],
    team: [
    {
      id: 1,
      name: "Yasin Polat",
      role: "Founder & Co-CEO",
      bio: "As the founder of UNILAB Vision, he leads with a vision to unleash the potential of young people in science and technology.",
      image: "/tr/yasin-polat.webp", // Güncellendi
      socials: {
        linkedin: "https://www.linkedin.com/in/yasin-polat/", // Güncellendi
        x: "http://x.com/iamyasinpolat", // Güncellendi
        email: "mailto:yasin@unilabvision.com" // Güncellendi
      }
    },
    {
      id: 2,
      name: "Burcu Nisa Özmenteşe",
      role: "Co-CEO",
      bio: "Specializing in strategic planning and operational management, she leads UNILAB Vision's growth.",
      image: "/tr/burcu-nisa-ozmentese.webp", // Güncellendi
      socials: {
        linkedin: "https://www.linkedin.com/in/burcuozmentese/", // Güncellendi
        email: "mailto:burcu@unilabvision.com" // Güncellendi
      }
    },
    {
      id: 3,
      name: "Hatice Eliz Meraklı",
      role: "UNICOM Event General Coordinator",
      bio: "With her experience in event management, she organizes effective and inspiring events.",
      image: "/tr/hatice-eliz-merakli.webp", // Güncellendi
      socials: {
        linkedin: "https://www.linkedin.com/in/hatice-eliz-merakl%C4%B1/", // Güncellendi
        email: "haticeeliz@unilabvision.com" // Güncellendi
      }
    },
    {
      id: 4,
      name: "Kübra Orhan",
      role: "Darkpost Media General Coordinator",
      bio: "Specializing in media and content strategies, she ensures effective communication with the community.",
      image: "/tr/kubra-orhan.webp", // Güncellendi
      socials: {
        linkedin: "https://www.linkedin.com/in/hatice-k%C3%BCbra-orhan-a34142325/", // Güncellendi
        email: "haticekubra@unilabvision.com" // Güncellendi
      }
      }
    ],
    history: [
      {
        year: "2019",
        title: "Foundation",
        description: "UNILAB Vision was founded in 2020 as a platform focused on science and technology.",
        icon: "foundation",
        stats: "First Step",
        highlight: true
      },
      {
        year: "2020",
        title: "First Projects",
        description: "We realized our first projects in the fields of media and science communication and our platform started to grow.",
        icon: "projects",
        stats: "5+ Projects"
      },
      {
        year: "2022",
        title: "Event Organization",
        description: "We organized online and physical events, providing knowledge sharing and networking opportunities.",
        icon: "events_history",
        stats: "1000+ Participants"
      },
      {
        year: "2024",
        title: "Global Vision",
        description: "We became a globally recognized platform through international projects and collaborations.",
        icon: "global",
        stats: "50K+ Followers",
        highlight: true
      }
    ]
  }
};

// Memoized Team Section Component
const TeamSection = React.memo<{ content: ServicesData & ContentData }>(function TeamSection({ content }) {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  // Memoize team data processing
  const team = useMemo(() => {
    return (content.team || []).map((member: TeamMember) => ({
      ...member,
      image: member.image || `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format`,
      socials: member.socials || {
        linkedin: "#",
        x: "#",
        email: "#"
      }
    }));
  }, [content.team]);

  // Debounced hover handlers
  const handleMouseEnter = useCallback((id: number) => {
    setActiveCard(id);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setActiveCard(null);
  }, []);

  return (
    <section className="py-24 bg-white dark:bg-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 text-left">
          <h2 className="text-3xl font-light text-neutral-900 dark:text-neutral-100 mb-4">
            {content.teamTitle}
          </h2>
          <div className="w-16 h-px bg-[#990000] mb-6"></div>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
            {content.teamSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member: TeamMember) => (
            <div
              key={member.id}
              className="relative group"
              onMouseEnter={() => handleMouseEnter(member.id)}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className={`
                  rounded-xl overflow-hidden bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700
                  transition-transform duration-300 ease-out shadow-sm hover:shadow-md will-change-transform
                  ${activeCard === member.id ? 'transform -translate-y-2' : ''}
                `}
              >
                {/* Resim Alanı */}
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent z-10"></div>
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={200}
                    height={256}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 will-change-transform"
                  />

                  {/* Sosyal Medya İkonları - Updated with X icon */}
                  <div className={`
                    absolute bottom-4 right-4 z-20 flex gap-3
                    opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-out
                  `}>
                    <a
                      href={member.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#990000] hover:bg-[#990000] hover:text-white transition-colors duration-200"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M6 9H2V21H6V9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                    {member.socials.x && (
                      <a
                        href={member.socials.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#990000] hover:bg-[#990000] hover:text-white transition-colors duration-200"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </a>
                    )}
                    <a
                      href={member.socials.email}
                      className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#990000] hover:bg-[#990000] hover:text-white transition-colors duration-200"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  </div>
                </div>

                {/* İçerik Alanı */}
                <div className="p-6">
                  <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#990000] dark:text-[#fff] font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Simplified border animation */}
                <div className={`
                  absolute inset-0 border-2 border-transparent rounded-xl pointer-events-none
                  transition-colors duration-300 ease-out
                  ${activeCard === member.id ? 'border-[#990000]' : ''}
                `}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

// Memoized History Section Component
const HistorySection = React.memo<{ content: ServicesData & ContentData }>(function HistorySection({ content }) {
  return (
    <section className="py-12 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 text-left">
          <h2 className="text-3xl font-light text-neutral-900 dark:text-neutral-100 mb-4">
            {content.historyTitle}
          </h2>
          <div className="w-16 h-px bg-[#990000] mb-6"></div>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
            {content.historySubtitle}
          </p>
        </div>

        <div className="relative">
          {/* Simplified vertical line */}
          <div className="absolute left-6 top-0 w-px h-full bg-neutral-200 dark:bg-neutral-700"></div>

          <div className="space-y-12">
            {content.history.map((item: HistoryItem, index: number) => (
              <div key={index} className="relative flex items-start group">
                <div className="flex-shrink-0 relative">
                  <div className="w-12 h-12 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-full flex items-center justify-center relative z-10 transition-colors duration-200 group-hover:border-neutral-300 dark:group-hover:border-neutral-600">
                    <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      {item.year.slice(-2)}
                    </div>
                  </div>
                  <div className="absolute top-6 left-12 w-8 h-px bg-neutral-200 dark:bg-neutral-700"></div>
                </div>

                <div className="flex-1 ml-8 transition-transform duration-200 group-hover:translate-x-1">
                  <div className="bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-6 border border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-light text-neutral-900 dark:text-neutral-100">
                          {item.year}
                        </span>
                        {item.stats && (
                          <span className="px-3 py-1 bg-white dark:bg-neutral-700 rounded-full text-xs text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-600">
                            {item.stats}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        {Array.from({ length: 4 }, (_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                              i <= index
                                ? 'bg-neutral-400 dark:bg-neutral-500'
                                : 'bg-neutral-200 dark:bg-neutral-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-xl font-light text-neutral-900 dark:text-neutral-100 mb-3 tracking-wide">
                      {item.title}
                    </h3>

                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                      {item.description}
                    </p>

                    <div className="mt-4 w-8 h-px bg-gradient-to-r from-neutral-300 to-transparent dark:from-neutral-600"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default function ServicesSection({ locale }: ServicesSectionProps) {
  // Memoize content calculation
  const content = useMemo(() => {
    const currentServices = servicesData[locale as keyof typeof servicesData] || servicesData.tr;
    const currentContent = contentData[locale as keyof typeof contentData] || contentData.tr;
    return { ...currentServices, ...currentContent };
  }, [locale]);

  return (
    <div className="bg-white dark:bg-neutral-900">
      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-medium text-neutral-900 dark:text-neutral-100 mb-3">
              {content.servicesTitle}
            </h2>
            <div className="w-16 h-px bg-[#990000] mb-6"></div>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl">
              {content.servicesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.services.map((service: Service) => (
              <div
                key={service.id}
                className="group bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg p-8 transition-all duration-200 hover:shadow-md hover:border-[#990000]/20"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#990000]/5 dark:bg-[#990000]/10 mb-6 transition-colors duration-200 group-hover:bg-[#990000]/10">
                  {iconMap[service.id]}
                </div>

                <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 mb-4">
                  {service.title}
                </h3>

                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-800/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-medium text-neutral-900 dark:text-neutral-100 mb-3">
              {content.valuesTitle}
            </h2>
            <div className="w-16 h-px bg-[#990000] mb-6"></div>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl">
              {content.valuesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.values.map((value: Value, index: number) => (
              <div
                key={`value-${index}`}
                className="bg-white dark:bg-neutral-800 p-6 rounded-lg border border-neutral-200 dark:border-neutral-700 transition-all duration-200 hover:shadow-md hover:border-[#990000]/20"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#990000]/5 dark:bg-[#990000]/10 mb-4">
                  {iconMap[value.icon] || iconMap.innovation}
                </div>

                <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-3">
                  {value.title}
                </h3>

                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <TeamSection content={content} />

      {/* History Section */}
      <HistorySection content={content} />
    </div>
  );
}