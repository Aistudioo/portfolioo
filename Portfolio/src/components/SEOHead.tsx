import { useEffect } from 'react';

export function SEOHead() {
  useEffect(() => {
    // Set document title
    document.title = 'Albasith — Digital Marketing Specialist | E-commerce & Social Media Expert';

    // Create or update meta tags
    const metaTags = [
      { name: 'description', content: 'Digital Marketing Specialist dengan pengalaman 4+ tahun di e-commerce, Shopee Ads, dan social media management. Fokus pada strategi data-driven yang meningkatkan penjualan.' },
      { name: 'keywords', content: 'digital marketing, shopee ads, e-commerce, social media marketing, marketplace optimization, content strategy, digital marketer indonesia' },
      { name: 'author', content: 'Albasith Bahlefi Syahbahar' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      { name: 'theme-color', content: '#F59E0B' },
      
      // Open Graph / Facebook
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://albasith.com' },
      { property: 'og:title', content: 'Albasith — Digital Marketing Specialist' },
      { property: 'og:description', content: 'Crafting data-driven marketing strategies that boost visibility and sales across digital platforms.' },
      { property: 'og:image', content: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6' },
      
      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:url', content: 'https://albasith.com' },
      { name: 'twitter:title', content: 'Albasith — Digital Marketing Specialist' },
      { name: 'twitter:description', content: 'Digital Marketing Specialist | E-commerce & Social Media Expert' },
      { name: 'twitter:image', content: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6' },
    ];

    metaTags.forEach(tag => {
      const attribute = tag.property ? 'property' : 'name';
      const value = tag.property || tag.name;
      
      let meta = document.querySelector(`meta[${attribute}="${value}"]`);
      
      if (!meta) {
        meta = document.createElement('meta');
        if (tag.property) {
          meta.setAttribute('property', tag.property);
        } else {
          meta.setAttribute('name', tag.name);
        }
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', tag.content);
    });

    // Add canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://albasith.com');

    // Add JSON-LD structured data
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Albasith Bahlefi Syahbahar',
      jobTitle: 'Digital Marketing Specialist',
      description: 'Digital Marketing Specialist dengan fokus pada e-commerce, marketplace ads, dan social media strategy',
      url: 'https://albasith.com',
      email: 'hello@albasith.com',
      telephone: '+6281249801812',
      sameAs: [
        'https://linkedin.com/in/username',
        'https://instagram.com/albasithabs',
        'https://threads.net/@ingfo.ai',
      ],
      knowsAbout: [
        'Digital Marketing',
        'E-commerce',
        'Shopee Ads',
        'Social Media Marketing',
        'Content Strategy',
        'Marketplace Optimization',
      ],
    };

    let script = document.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, []);

  return null;
}
