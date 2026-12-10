'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

interface CookiePreferences {
  analytics?: boolean;
}

const CONSENT_EVENT = 'cookie-consent-updated';

function hasAnalyticsConsent(): boolean {
  try {
    const storedConsent = localStorage.getItem('cookie-consent');
    if (!storedConsent) return false;

    const preferences = JSON.parse(storedConsent) as CookiePreferences;
    return preferences.analytics === true;
  } catch {
    return false;
  }
}

export default function ConsentScripts() {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);

  useEffect(() => {
    const syncConsent = () => setAnalyticsAllowed(hasAnalyticsConsent());

    syncConsent();
    window.addEventListener(CONSENT_EVENT, syncConsent);
    window.addEventListener('storage', syncConsent);

    return () => {
      window.removeEventListener(CONSENT_EVENT, syncConsent);
      window.removeEventListener('storage', syncConsent);
    };
  }, []);

  if (!analyticsAllowed) return null;

  return (
    <>
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-W94586N6');
        `}
      </Script>

      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "rx8jtq7mkd");
        `}
      </Script>
    </>
  );
}

export { CONSENT_EVENT };
