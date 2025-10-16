import { useEffect } from 'react';

export function Analytics() {
  useEffect(() => {
    // Google Analytics 4 (GA4)
    const ga4Script = document.createElement('script');
    ga4Script.async = true;
    ga4Script.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX';
    document.head.appendChild(ga4Script);

    const ga4Config = document.createElement('script');
    ga4Config.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX', {
        page_path: window.location.pathname
      });
    `;
    document.head.appendChild(ga4Config);

    // Facebook Pixel
    const fbPixelScript = document.createElement('script');
    fbPixelScript.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', 'YOUR_PIXEL_ID_HERE');
      fbq('track', 'PageView');
    `;
    document.head.appendChild(fbPixelScript);

    const fbPixelNoscript = document.createElement('noscript');
    fbPixelNoscript.innerHTML = `
      <img height="1" width="1" style="display:none"
      src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID_HERE&ev=PageView&noscript=1"/>
    `;
    document.body.appendChild(fbPixelNoscript);

    // Google Search Console verification (add your verification code)
    const gscMeta = document.createElement('meta');
    gscMeta.name = 'google-site-verification';
    gscMeta.content = 'YOUR_SEARCH_CONSOLE_VERIFICATION_CODE';
    document.head.appendChild(gscMeta);

    return () => {
      // Cleanup scripts on unmount
      document.head.removeChild(ga4Script);
      document.head.removeChild(ga4Config);
      document.head.removeChild(fbPixelScript);
      if (fbPixelNoscript.parentNode) {
        document.body.removeChild(fbPixelNoscript);
      }
      if (gscMeta.parentNode) {
        document.head.removeChild(gscMeta);
      }
    };
  }, []);

  return null;
}

// Track page views when navigation happens
export function trackPageView(path: string, title: string) {
  // GA4 tracking
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', 'G-XXXXXXXXXX', {
      page_path: path,
      page_title: title,
    });
  }

  // Facebook Pixel tracking
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', 'PageView');
  }
}

// Track custom events
export function trackEvent(eventName: string, eventParams?: object) {
  // GA4 custom event
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, eventParams);
  }

  // Facebook Pixel custom event
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('trackCustom', eventName, eventParams);
  }
}
