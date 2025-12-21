'use client';

import { useEffect } from 'react';

export default function FaviconLinks() {
  useEffect(() => {
    // Add favicon links to document head
    const links = [
      { rel: 'icon', type: 'image/png', href: '/favicons/favicon-96x96.png', sizes: '96x96' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicons/favicon.svg' },
      { rel: 'shortcut icon', href: '/favicons/favicon.ico' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicons/apple-touch-icon.png' },
      { rel: 'manifest', href: '/favicons/site.webmanifest' },
    ];

    // Remove existing favicon links to avoid duplicates
    const existingLinks = document.querySelectorAll('link[rel*="icon"], link[rel="manifest"]');
    existingLinks.forEach(link => link.remove());

    // Add new favicon links
    links.forEach(linkProps => {
      const link = document.createElement('link');
      Object.entries(linkProps).forEach(([key, value]) => {
        if (value) link.setAttribute(key, value);
      });
      document.head.appendChild(link);
    });

    // Add apple-mobile-web-app-title meta tag
    let metaTag = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('name', 'apple-mobile-web-app-title');
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', 'Dentisterie');
  }, []);

  return null;
}

