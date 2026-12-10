'use client';

import React from 'react';
import { AlertCircle, Calendar, Database, Eye, FileText, Globe, Lock, Mail, Scale, Shield, Users } from 'lucide-react';

interface PrivacyPolicyProps {
  locale?: string;
}

const privacyData = {
  tr: {
    lastUpdated: 'Son güncelleme: 10 Aralık 2026',
    footerTitle: 'Aydınlatma Notu',
    footerContent: 'Bu metin, kişisel verilerinizin nasıl işlendiği konusunda sizi bilgilendirir; tek başına açık rıza beyanı değildir. Açık rızanın gerektiği işlemlerde onayınız ayrıca istenir. Haklarınız veya talepleriniz için info@unilabvision.com adresinden bize ulaşabilirsiniz.',
    sections: [
      {
        id: 'data-controller', title: 'Veri Sorumlusu ve Kapsam', icon: 'shield', content: [
          'UNILAB Vision, bu internet sitesi ile iletişim, bülten, kariyer ve diğer başvuru formları üzerinden elde edilen kişisel veriler bakımından 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu olarak hareket eder.',
          'Bu politika; ziyaretçiler, iletişim kuran kişiler, bülten aboneleri, adaylar ve platformdaki formları kullanan diğer kişiler için geçerlidir.',
        ],
      },
      {
        id: 'data-collection', title: 'İşlenen Kişisel Veriler', icon: 'database', content: [
          'Kullandığınız hizmete göre aşağıdaki veri kategorileri işlenebilir:',
          '• Kimlik ve iletişim bilgileri: ad, soyad, e-posta adresi ve isteğe bağlı telefon numarası',
          '• Başvuru bilgileri: özgeçmiş, eğitim ve mesleki deneyim, yetkinlikler, başvuru cevapları ve ek belgeler',
          '• Talep ve iletişim içeriği: mesajlar, tercihler ve geri bildirimler',
          '• İşlem güvenliği verileri: IP adresi, kullanıcı aracısı, tarayıcı, işletim sistemi, cihaz türü, form zamanı ve güvenlik doğrulama kayıtları',
          '• Çerez ve kullanım verileri: yalnızca tercihlerinize göre analitik araçlardan elde edilen ziyaret ve etkileşim bilgileri',
        ],
      },
      {
        id: 'collection-methods', title: 'Toplama Yöntemleri', icon: 'eye', content: [
          'Verileriniz; web formlarını doldurmanız, e-posta yoluyla iletişime geçmeniz, etkinlik veya projelere başvurmanız ve izin verdiğiniz çerezleri kullanmanız sırasında elektronik ortamda toplanır.',
          'Form güvenliği için hCaptcha kullanılır. Bu doğrulama sırasında hCaptcha sağlayıcısı cihaz ve ağ bilgilerini kendi koşulları kapsamında işleyebilir.',
        ],
      },
      {
        id: 'purposes-legal-bases', title: 'İşleme Amaçları ve Hukuki Sebepler', icon: 'scale', content: [
          'Kişisel verileriniz; talebinizi yanıtlamak, başvuruları değerlendirmek, etkinlik ve projeleri yürütmek, bülten aboneliğini yönetmek, site güvenliğini sağlamak, hizmetleri geliştirmek ve yasal yükümlülükleri yerine getirmek amaçlarıyla işlenir.',
          'İşleme faaliyetleri somut duruma göre KVKK madde 5 ve 6 kapsamındaki kanunlarda açıkça öngörülme, sözleşmenin kurulması veya ifası, hukuki yükümlülük, bir hakkın tesisi/kullanılması/korunması ve temel haklarınıza zarar vermemek kaydıyla meşru menfaat hukuki sebeplerine dayanır.',
          'Bülten ve ticari elektronik ileti gönderimleri ile zorunlu olmayan çerezler, gerektiği ölçüde açık rızanıza dayanır. Rızanızı dilediğiniz zaman geri çekebilirsiniz; geri çekme işlemi önceki işlemlerin hukuka uygunluğunu etkilemez.',
        ],
      },
      {
        id: 'data-sharing', title: 'Verilerin Aktarılması', icon: 'users', content: [
          'Kişisel verileriniz yalnızca amaçla sınırlı ve gerekli olduğu ölçüde aşağıdaki alıcı gruplarına aktarılabilir:',
          '• Barındırma, veri tabanı, e-posta, güvenlik doğrulama ve teknik destek hizmeti sağlayıcıları',
          '• Başvuru veya etkinliğin yürütülmesi için gerekli olduğunda ilgili UNILAB Vision birimleri ve proje ortakları',
          '• Yetkili kamu kurumları, mahkemeler ve diğer yasal merciler',
          'Verileriniz satılmaz ve bağımsız reklam amaçlarıyla üçüncü taraflara verilmez.',
        ],
      },
      {
        id: 'international-transfers', title: 'Yurt Dışına Aktarım', icon: 'globe', content: [
          'Bulut altyapısı, e-posta, güvenlik doğrulama veya analitik hizmetlerinin yurt dışında bulunması halinde verileriniz yurt dışına aktarılabilir.',
          'Bu aktarımlar KVKK madde 9 ve ilgili ikincil düzenlemelerdeki yeterlilik kararı, uygun güvence veya kanunda öngörülen istisnai hallerden uygulanabilir olana dayanılarak ve gerekli teknik/idari tedbirler alınarak gerçekleştirilir.',
        ],
      },
      {
        id: 'data-retention', title: 'Saklama ve İmha', icon: 'calendar', content: [
          'Kişisel veriler, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı/saklama süreleri boyunca muhafaza edilir.',
          'Bülten aboneliği verileri abonelik sona erene kadar; başvuru ve iletişim kayıtları ise talebin sonuçlandırılması ve olası hukuki uyuşmazlıklara ilişkin süreler boyunca saklanır.',
          'Saklama sebebi ortadan kalktığında veriler periyodik imha süreçleri kapsamında silinir, yok edilir veya anonim hâle getirilir.',
        ],
      },
      {
        id: 'data-security', title: 'Veri Güvenliği', icon: 'lock', content: [
          'Kişisel verilerin hukuka aykırı işlenmesini ve erişilmesini önlemek, verilerin muhafazasını sağlamak için erişim yetkilendirmesi, şifreli iletişim, kayıt/izleme, yedekleme ve güvenlik güncellemeleri gibi riskle orantılı teknik ve idari tedbirler uygulanır.',
          'İnternet üzerinden hiçbir aktarım yöntemi mutlak güvenlik sağlayamayacağından, güvenlik uygulamaları riskler ve teknolojik gelişmeler doğrultusunda düzenli olarak gözden geçirilir.',
        ],
      },
      {
        id: 'cookies', title: 'Çerezler ve Analitik Araçlar', icon: 'globe', content: [
          'Sitenin çalışması ve çerez tercihinizin saklanması için zorunlu teknolojiler kullanılabilir. Google Tag Manager ve Microsoft Clarity gibi analitik araçlar yalnızca analitik çerezlere onay verdiğinizde yüklenir.',
          'Çerez panelinden analitik, pazarlama ve işlevsel kategorileri ayrı ayrı yönetebilir veya zorunlu olmayanların tümünü reddedebilirsiniz. Tarayıcı ayarlarınızdan çerezleri silebilirsiniz.',
        ],
      },
      {
        id: 'automated-decisions', title: 'Otomatik Karar Verme', icon: 'eye', content: [
          'Web sitesi formlarından elde edilen kişisel veriler, kişi hakkında hukuki sonuç doğuran yalnızca otomatik bir karar verme sürecinde kullanılmaz. Böyle bir işlem gelecekte devreye alınırsa kapsamı, hukuki sebebi ve itiraz mekanizması ayrıca açıklanır.',
        ],
      },
      {
        id: 'user-rights', title: 'KVKK Kapsamındaki Haklarınız', icon: 'filetext', content: [
          'KVKK madde 11 uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme; işlenmişse bilgi talep etme; amacı ve amaca uygun kullanılıp kullanılmadığını öğrenme; aktarılan üçüncü kişileri bilme; eksik veya yanlış verilerin düzeltilmesini isteme haklarına sahipsiniz.',
          'Ayrıca şartları oluştuğunda verilerin silinmesini veya yok edilmesini, bu işlemlerin aktarım yapılan kişilere bildirilmesini, yalnızca otomatik analiz sonucu aleyhinize bir sonuca itiraz etmeyi ve hukuka aykırı işleme nedeniyle zararın giderilmesini talep edebilirsiniz.',
        ],
      },
      {
        id: 'contact', title: 'Başvuru ve İletişim', icon: 'mail', content: [
          'Haklarınıza ilişkin taleplerinizi, kimliğinizi ve talebinizi açıklayan bilgilerle info@unilabvision.com adresine iletebilirsiniz.',
          'Başvurular, niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca maliyet gerektirmesi hâlinde mevzuatta belirlenen ücret talep edilebilir.',
          '• Telefon: +90 (541) 944 46 34',
        ],
      },
      {
        id: 'changes', title: 'Politika Güncellemeleri', icon: 'calendar', content: [
          'Bu politika mevzuat, hizmet veya veri işleme süreçlerindeki değişikliklere göre güncellenebilir. Güncel sürüm ve yürürlük tarihi bu sayfada yayımlanır; önemli değişiklikler uygun kanallardan duyurulur.',
        ],
      },
    ],
  },
  en: {
    lastUpdated: 'Last updated: December 10, 2026',
    footerTitle: 'Privacy Notice',
    footerContent: 'This text explains how your personal data is processed; it is not, by itself, a declaration of explicit consent. Where explicit consent is required, it will be requested separately. Contact info@unilabvision.com to exercise your rights or submit a privacy request.',
    sections: [
      {
        id: 'data-controller', title: 'Data Controller and Scope', icon: 'shield', content: [
          'UNILAB Vision acts as the data controller under Turkish Personal Data Protection Law No. 6698 (KVKK) for personal data collected through this website and its contact, newsletter, career and other application forms.',
          'This policy applies to visitors, people who contact us, newsletter subscribers, candidates and other users of the platform forms.',
        ],
      },
      {
        id: 'data-collection', title: 'Personal Data We Process', icon: 'database', content: [
          'Depending on the service you use, we may process the following categories:',
          '• Identity and contact data: first and last name, email address and optional phone number',
          '• Application data: CV, education and work history, skills, application answers and attachments',
          '• Request and communication data: messages, preferences and feedback',
          '• Transaction security data: IP address, user agent, browser, operating system, device type, form timing and security verification records',
          '• Cookie and usage data: visit and interaction information obtained from analytics tools only according to your preferences',
        ],
      },
      {
        id: 'collection-methods', title: 'Collection Methods', icon: 'eye', content: [
          'We collect data electronically when you complete web forms, contact us by email, apply to events or projects, and allow optional cookies.',
          'We use hCaptcha to protect forms. During verification, the hCaptcha provider may process device and network information under its own terms.',
        ],
      },
      {
        id: 'purposes-legal-bases', title: 'Purposes and Legal Bases', icon: 'scale', content: [
          'We process personal data to respond to requests, assess applications, run events and projects, manage newsletter subscriptions, secure and improve the site, and comply with legal obligations.',
          'Depending on the activity, processing relies on the legal bases in Articles 5 and 6 of KVKK, including express provision by law, contract performance, legal obligation, establishment or protection of a right, and legitimate interests that do not override your fundamental rights.',
          'Newsletter or commercial communications and non-essential cookies rely on explicit consent where required. You may withdraw consent at any time without affecting processing already carried out lawfully.',
        ],
      },
      {
        id: 'data-sharing', title: 'Data Sharing', icon: 'users', content: [
          'We may disclose only the data necessary for the stated purpose to:',
          '• Hosting, database, email, security verification and technical support providers',
          '• Relevant UNILAB Vision teams and project partners when necessary to run an application or event',
          '• Competent public bodies, courts and other authorities where legally required',
          'We do not sell personal data or provide it to third parties for their independent advertising purposes.',
        ],
      },
      {
        id: 'international-transfers', title: 'International Transfers', icon: 'globe', content: [
          'Data may be transferred abroad where cloud, email, security verification or analytics services are hosted outside Türkiye.',
          'Such transfers are carried out under Article 9 of KVKK and applicable secondary legislation, relying on an adequacy decision, appropriate safeguards or an applicable statutory exception, together with proportionate technical and organisational safeguards.',
        ],
      },
      {
        id: 'data-retention', title: 'Retention and Disposal', icon: 'calendar', content: [
          'We retain personal data only for as long as necessary for the processing purpose and any statutory limitation or retention period.',
          'Newsletter data is kept while the subscription remains active; application and communication records are kept for the time needed to conclude the request and address potential legal claims.',
          'When no lawful reason to retain data remains, it is deleted, destroyed or anonymised through periodic disposal procedures.',
        ],
      },
      {
        id: 'data-security', title: 'Data Security', icon: 'lock', content: [
          'We apply risk-proportionate technical and organisational safeguards such as access controls, encrypted transmission, logging and monitoring, backups and security updates to prevent unlawful processing or access and to protect data availability.',
          'No internet transmission method is absolutely secure, so safeguards are reviewed in light of changing risks and technology.',
        ],
      },
      {
        id: 'cookies', title: 'Cookies and Analytics', icon: 'globe', content: [
          'Essential technologies may be used to operate the site and remember your cookie preference. Analytics tools such as Google Tag Manager and Microsoft Clarity load only after you consent to analytics cookies.',
          'You can separately manage analytics, marketing and functional categories in the cookie panel, reject all non-essential cookies, and delete cookies through your browser settings.',
        ],
      },
      {
        id: 'automated-decisions', title: 'Automated Decision-Making', icon: 'eye', content: [
          'Personal data submitted through website forms is not used for solely automated decisions that produce legal effects. If such processing is introduced, its scope, legal basis and objection mechanism will be disclosed separately.',
        ],
      },
      {
        id: 'user-rights', title: 'Your Rights Under KVKK', icon: 'filetext', content: [
          'Under Article 11 of KVKK, you may ask whether your data is processed; request information; learn the purpose and whether data is used accordingly; learn recipients; and request correction of incomplete or inaccurate data.',
          'Where the statutory conditions apply, you may also request deletion or destruction, notification of those actions to recipients, object to adverse results based solely on automated analysis, and seek compensation for unlawful processing.',
        ],
      },
      {
        id: 'contact', title: 'Requests and Contact', icon: 'mail', content: [
          'Send privacy requests, together with information identifying you and explaining the request, to info@unilabvision.com.',
          'Requests are answered free of charge as soon as possible and no later than 30 days, depending on their nature. A statutory fee may apply where responding creates an additional cost.',
          '• Phone: +90 (541) 944 46 34',
        ],
      },
      {
        id: 'changes', title: 'Policy Updates', icon: 'calendar', content: [
          'We may update this policy when laws, services or processing activities change. The current version and effective date are published here, and material changes are announced through appropriate channels.',
        ],
      },
    ],
  },
};

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  database: <Database className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  eye: <Eye className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  scale: <Scale className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  users: <Users className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  lock: <Lock className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  filetext: <FileText className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  globe: <Globe className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  mail: <Mail className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
  calendar: <Calendar className="w-6 h-6 text-[#990000] dark:text-white" strokeWidth={1.5} />,
};

export default function PrivacyPolicy({ locale = 'tr' }: PrivacyPolicyProps) {
  const content = privacyData[locale as keyof typeof privacyData] || privacyData.tr;

  return (
    <div className="bg-white dark:bg-neutral-900 min-h-screen">
      <section className="py-12 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="mb-10 text-sm text-neutral-500 dark:text-neutral-400">{content.lastUpdated}</p>
          <div className="space-y-12">
            {content.sections.map((section, index) => (
              <div key={section.id} className="text-left">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#990000]/5 dark:bg-[#990000]/10 flex-shrink-0">
                    {iconMap[section.icon]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-light text-neutral-900 dark:text-neutral-100">{section.title}</h2>
                    <div className="w-12 h-px bg-[#990000] mt-2" />
                  </div>
                </div>
                <div className="space-y-4">
                  {section.content.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex} className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-left">{paragraph}</p>
                  ))}
                </div>
                {index < content.sections.length - 1 && <div className="mt-12 w-full h-px bg-neutral-200 dark:bg-neutral-700" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-neutral-50 dark:bg-neutral-800/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-white dark:bg-neutral-800 rounded-lg p-8 border border-neutral-200 dark:border-neutral-700 text-left">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-3">{content.footerTitle}</h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{content.footerContent}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
