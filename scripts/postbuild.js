/**
 * Post-build script to generate prerendered static HTML entry points for every route.
 * 
 * Guarantees:
 * 1. HTTP 200 OK on direct page reload across Vercel / Netlify / GitHub Pages.
 * 2. Route-specific, unique <title>, <meta name="description">, and canonical URLs.
 * 3. Route-specific OpenGraph and Twitter card metadata.
 * 4. Route-specific, 100% valid Schema.org JSON-LD (WebApplication, BreadcrumbList, WebSite, FAQPage).
 * 5. Route-specific semantic <noscript> content with matching <h1>, introduction, and crawlable links.
 * 6. Generates dist/404.html for universal SPA fallback.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');

// Also create 404.html for universal SPA fallback
fs.writeFileSync(path.join(distDir, '404.html'), templateHtml);
console.log('✓ Created dist/404.html fallback');

const routes = [
  {
    path: '/online-ruler-inches',
    title: 'Online Ruler in Inches – Free Screen Ruler with Fractional Marks',
    desc: 'Use a free online ruler in inches with fractional markings. Calibrate your display before measuring physical objects on a phone, laptop or monitor.',
    h1: 'Online Ruler in Inches — Actual Size Imperial Screen Ruler',
    keyword: 'Online Ruler Inches',
    faqs: [
      {
        q: 'How do I read fractional inches on an online ruler?',
        a: 'Each inch is partitioned into 16 sections. The longest tick is the 1-inch mark, followed by the 1/2-inch, 1/4-inch, 1/8-inch, and shortest 1/16-inch ticks. Our tool labels key fractions and displays automated simplified fractions on hover.'
      },
      {
        q: 'How accurate is 1 inch on my computer screen?',
        a: 'After calibration, compare the on-screen inch marks with a physical ruler to verify the scale. Results depend on the quality of the reference and calibration.'
      },
      {
        q: 'Can I switch from inches to centimeters without losing my measurement?',
        a: 'Yes! Toggle the top scale selector to "Cm / Mm" or "Dual" at any time; your caliper positions and relative distance will instantly convert to metric.'
      }
    ]
  },
  {
    path: '/online-ruler-cm',
    title: 'Online Ruler in CM – Free Centimeter & Millimeter Screen Ruler',
    desc: 'Use an online ruler in cm with millimeter marks. Calibrate your phone, laptop or monitor and measure everyday lengths with a free centimeter screen ruler.',
    h1: 'Online Ruler in Centimeters (CM) — Free Screen Ruler & MM Scale',
    keyword: 'Online Ruler CM',
    faqs: [
      {
        q: 'How many millimeters are in 1 centimeter?',
        a: 'There are exactly 10 millimeters in 1 centimeter. Each centimeter is divided into ten millimeter intervals.'
      },
      {
        q: 'How do I measure in centimeters on my phone or laptop?',
        a: 'Open RuleScale in your browser, calibrate using a standard debit card (85.60 mm width), and place your item against the centimeter markings.'
      },
      {
        q: 'Is this centimeter scale accurate without calibration?',
        a: 'Uncalibrated displays may not show physical centimeters at the correct size. Match the on-screen guide to a known card, then verify the scale with a ruler.'
      }
    ]
  },
  {
    path: '/online-ruler-mm',
    title: 'Online Ruler in MM – Free Millimeter Screen Ruler',
    desc: 'Use an online ruler in millimeters with screen calibration and movable measurement markers for everyday size checks.',
    h1: 'Online Ruler in Millimeters (MM) — High-Precision Screen Ruler',
    keyword: 'Online Ruler MM',
    faqs: [
      {
        q: 'Can this online ruler measure down to single millimeters?',
        a: 'The ruler displays millimeter divisions. Calibration helps match their physical size to your display, but it does not make the tool a certified precision instrument.'
      },
      {
        q: 'What small objects can I measure with a millimeter screen ruler?',
        a: 'Small screws, bolt diameters, watch straps, SIM cards, jewelry rings, drill bits, and electronics pins.'
      }
    ]
  },
  {
    path: '/actual-size-ruler',
    title: 'Actual Size Ruler – Calibrate a Screen Ruler in CM, MM & Inches',
    desc: 'True actual size ruler on screen. Calibrate with any credit card or coin for improved scale matching after calibration in cm, mm, and inches. Free & fast.',
    h1: 'Actual Size Ruler on Screen — Calibrated 1:1 Physical Scale',
    keyword: 'Actual Size Ruler',
    faqs: [
      {
        q: 'Why do most screen rulers fail to show actual size?',
        a: 'Different screens pack different numbers of pixels into every inch (PPI). A standard 24" 1080p monitor has 92 PPI while a MacBook has 227 PPI. Without calibration, 1 inch appears vastly different on each display.'
      },
      {
        q: 'How does card calibration create 100% actual size?',
        a: 'All standard bank debit and credit cards follow ISO/IEC 7810 ID-1, measuring exactly 85.60 mm wide. Matching the on-screen box to your card calculates your exact display PPI.'
      }
    ]
  },
  {
    path: '/real-online-ruler',
    title: 'Real Online Ruler – Free Calibrated Screen Ruler',
    desc: 'Use this free real online ruler to measure in cm, mm and inches. Calibrate the display with a physical reference before checking object sizes.',
    h1: 'Real Online Ruler — Calibrated 1:1 Actual Size Screen Measure',
    keyword: 'Real Online Ruler',
    faqs: [
      {
        q: 'What is a real online ruler?',
        a: 'A real online ruler is a calibrated web measuring tool that matches true physical real-world centimeters, millimeters, and inches on your display glass once adjusted for your device\'s pixels per inch (PPI).'
      },
      {
        q: 'How do I make an online ruler show real actual size?',
        a: 'Align a standard ID-1 bank card (85.60 mm wide) with the on-screen guide to adjust the display scale. Verify the result with a physical ruler before relying on it.'
      },
      {
        q: 'How does a real online ruler compare to a physical plastic ruler?',
        a: 'When calibrated, holding a physical plastic or wooden ruler against the screen shows an exact 1:1 match across all millimeter and inch markings, with the added benefit of digital caliper sliders.'
      }
    ]
  },
  {
    path: '/screen-ruler',
    title: 'Screen Ruler — Measure Screen Elements & Physical Items Online',
    desc: 'Versatile screen ruler for measuring on-display graphics and physical objects. Switch between pixels, cm, mm, and inches. Free, zero downloads.',
    h1: 'Screen Ruler — Interactive Digital & Physical Measuring Tool',
    keyword: 'Screen Ruler',
    faqs: [
      {
        q: 'What can I measure with an online screen ruler?',
        a: 'You can measure physical objects placed gently on the glass (like keys, screws, cards) or digital UI layouts in pixels.'
      },
      {
        q: 'How do the interactive caliper sliders work?',
        a: 'Drag Caliper A to one edge of the item and Caliper B to the opposite edge. The tool displays the exact distance in cm, mm, inches, and px with one-click copying.'
      }
    ]
  },
  {
    path: '/camera-ruler',
    title: 'Online Ruler Camera — Measure Objects with Your Phone or Webcam',
    desc: 'Measure physical objects using your phone camera or laptop webcam. Live video feed with calibrated ruler overlay, freeze-frame, and calipers. 100% free.',
    h1: 'Online Ruler Camera — Live Screen & Camera Measurement',
    keyword: 'Online Ruler Camera',
    faqs: [
      {
        q: 'How does the camera ruler work?',
        a: 'It uses your device camera or webcam via the standard browser MediaDevices API to display a live feed with an interactive calibrated caliper overlay. No video is ever recorded or uploaded.'
      },
      {
        q: 'Can I freeze the frame to measure moving or awkward items?',
        a: 'Yes, click "Freeze Frame" to take an instantaneous snapshot on screen and slide calipers comfortably.'
      }
    ]
  },
  {
    path: '/ruler-overlay',
    title: 'Ruler Overlay — Full-Screen Viewport Edge Ruler with Crosshairs',
    desc: 'Full-screen ruler overlay hugging all 4 display edges. Drag guidelines across your viewport, track mouse coordinates, and measure in cm or inches.',
    h1: 'Ruler Overlay — Full-Screen Multi-Edge Viewport Measuring Tool',
    keyword: 'Ruler Overlay',
    faqs: [
      {
        q: 'What is a ruler overlay?',
        a: 'A ruler overlay places perimeter edge scales along the top, bottom, and side borders of your browser viewport, allowing you to gauge physical papers or digital layouts without leaving the browser tab.'
      },
      {
        q: 'Does the overlay use the same calibration as the main ruler?',
        a: 'Yes, all calibrations performed with a card or coin synchronize automatically across the standard ruler, overlay, and specialized tools.'
      }
    ]
  },
  {
    path: '/virtual-ruler',
    title: 'Virtual Ruler — Free Online Virtual Measuring Tool (Actual Size)',
    desc: 'Free virtual ruler on screen. Measure items in inches, centimeters, and millimeters with hardware PPI calibration. Zero installation, accurate when properly calibrated.',
    h1: 'Virtual Ruler — Zero-Install Actual Size Measuring Tool',
    keyword: 'Virtual Ruler',
    faqs: [
      {
        q: 'Is there a virtual ruler that is accurate when properly calibrated on screen?',
        a: 'Yes. RuleScale is a calibrated virtual ruler that adjusts to your screen scale, ensuring on-screen millimeters and inches match physical instruments.'
      }
    ]
  },
  {
    path: '/digital-ruler',
    title: 'Digital Ruler — High Precision Caliper Readouts & Screen Measure',
    desc: 'Precision digital ruler with instant numeric readouts in mm, cm, inches, and px. Features interactive sliding calipers and one-click copy.',
    h1: 'Digital Ruler — Precision Electronic Caliper & Screen Measure',
    keyword: 'Digital Ruler',
    faqs: [
      {
        q: 'How do digital calipers improve measurement accuracy?',
        a: 'Instead of estimating distance by eye, sliding calipers compute the mathematical distance between two coordinate markers down to decimal fractions.'
      }
    ]
  },
  {
    path: '/1-cm-on-screen',
    title: '1 CM Visualised on Screen — Exact 1 Centimeter Actual Size',
    desc: 'See exactly how big 1 centimeter is on your screen. Calibrate to 100% actual size and compare 1cm against real-world items like staples and pencil tips.',
    h1: '1 Centimeter on Screen — Exact 1 CM Actual Size Reference',
    keyword: '1 CM Visualised',
    faqs: [
      {
        q: 'How big is 1 centimeter in reality?',
        a: '1 centimeter equals 10 millimeters, or roughly the width of an average adult fingernail or a standard staple.'
      }
    ]
  },
  {
    path: '/1-inch-on-screen',
    title: '1 Inch on Screen — Actual Size 1" Imperial Reference Guide',
    desc: 'See exactly what 1 physical inch looks like on your display. Calibrate with a coin or card for 100% actual size 1-inch reference with 16th tick marks.',
    h1: '1 Inch on Screen — True 1" Physical Size Reference Guide',
    keyword: '1 Inch on Screen',
    faqs: [
      {
        q: 'How big is 1 physical inch on screen?',
        a: '1 physical inch equals exactly 2.54 centimeters or 25.4 millimeters. Calibrating with a card ensures 1 inch on your screen matches a physical ruler.'
      }
    ]
  },
  {
    path: '/ruler-for-phone',
    title: 'Ruler for Phone — Touch-Friendly Actual Size Mobile Ruler',
    desc: 'Turn your iPhone or Android into an accurate pocket ruler. Touch-drag calipers, zoom-lock mode, and coin calibration for true physical cm and inches.',
    h1: 'Ruler for Phone — Touch-Friendly Mobile Screen Ruler',
    keyword: 'Ruler for Phone',
    faqs: [
      {
        q: 'Can I use an online ruler on an iPhone or Android phone?',
        a: 'Yes, RuleScale is fully touch-optimized with pinch-zoom locking so you can place small items on the screen and drag calipers with your thumb.'
      }
    ]
  },
  {
    path: '/ruler-for-laptop',
    title: 'Computer Ruler — Calibrated Laptop & Desktop Screen Ruler',
    desc: 'Turn your laptop or desktop monitor into a calibrated physical ruler. Presets for MacBook, Dell, HP, Lenovo, and 24"-27" external displays. Free.',
    h1: 'Computer Ruler for Laptop & Desktop PC Displays',
    keyword: 'Computer Ruler',
    faqs: [
      {
        q: 'How do I calibrate my laptop screen ruler?',
        a: 'Select your laptop diagonal size from our pre-configured presets (e.g. MacBook Air 13.3", MacBook Pro 14", Dell XPS 15") or calibrate with any credit card.'
      }
    ]
  },
  {
    path: '/ruler-widget',
    title: 'Free Ruler Widget — Embed a Responsive Online Ruler on Your Site',
    desc: 'Embed a free, responsive online ruler widget on your website, blog, or educational portal. Clean iframe code with customizable units and zero ads.',
    h1: 'Embeddable Ruler Widget for Webmasters & Educators',
    keyword: 'Ruler Widget',
    faqs: [
      {
        q: 'Is this ruler widget free to embed on my website?',
        a: 'Yes, the iframe widget is 100% free for educational, DIY, e-commerce, and personal websites with standard attribution.'
      }
    ]
  },
  {
    path: '/about',
    title: 'About RuleScale — Precision Virtual Measuring Technology',
    desc: "Learn about RuleScale's mission to provide the world's most accessible, calibrated, and privacy-first online measuring instruments.",
    h1: 'About RuleScale & Precision Virtual Measuring Technology',
    keyword: 'About RuleScale',
    faqs: []
  },
  {
    path: '/contact',
    title: 'Contact Us — RuleScale Engineering & Support',
    desc: 'Get in touch with our engineering team for inquiries, bug reports, feature requests, or partnership opportunities.',
    h1: 'Contact the RuleScale Engineering Team',
    keyword: 'Contact RuleScale',
    faqs: []
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — 100% Client-Side Processing Guarantee',
    desc: "Read RuleScale's privacy policy. All camera video, sensor data, and measurement coordinates are processed 100% locally on your device.",
    h1: 'Privacy Policy & Zero Server Data Guarantee',
    keyword: 'Privacy Policy',
    faqs: []
  },
  {
    path: '/terms',
    title: 'Terms of Service — RuleScale Online Utility',
    desc: 'Terms and conditions governing the use of the RuleScale online ruler and measuring utilities.',
    h1: 'Terms of Service & Usage Guidelines',
    keyword: 'Terms of Service',
    faqs: []
  },
  {
    path: '/disclaimer',
    title: 'Accuracy Disclaimer & Measurement Limitations',
    desc: 'Important legal and technical accuracy disclaimer regarding display pixel calibration, hardware variations, and industrial tolerances.',
    h1: 'Accuracy Disclaimer & Display Measurement Limitations',
    keyword: 'Accuracy Disclaimer',
    faqs: []
  },
];

for (const route of routes) {
  const routeDir = path.join(distDir, route.path.replace(/^\//, ''));
  fs.mkdirSync(routeDir, { recursive: true });

  let pageHtml = templateHtml;

  // 1. Replace Title
  pageHtml = pageHtml.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`);

  // 2. Replace Meta Description
  pageHtml = pageHtml.replace(
    /<meta name="description" content=".*?" \/>/i,
    `<meta name="description" content="${route.desc}" />`
  );

  // 3. Replace Canonical Link
  pageHtml = pageHtml.replace(
    /<link rel="canonical" href=".*?" \/>/i,
    `<link rel="canonical" href="https://rulerscale.vercel.app${route.path}" />`
  );

  // 4. Replace OpenGraph Title & Desc & URL
  pageHtml = pageHtml.replace(
    /<meta property="og:title" content=".*?" \/>/i,
    `<meta property="og:title" content="${route.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta property="og:description" content=".*?" \/>/i,
    `<meta property="og:description" content="${route.desc}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta property="og:url" content=".*?" \/>/i,
    `<meta property="og:url" content="https://rulerscale.vercel.app${route.path}" />`
  );

  // 5. Replace Twitter Title & Desc
  pageHtml = pageHtml.replace(
    /<meta name="twitter:title" content=".*?" \/>/i,
    `<meta name="twitter:title" content="${route.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta name="twitter:description" content=".*?" \/>/i,
    `<meta name="twitter:description" content="${route.desc}" />`
  );

  // 6. Generate Route-Specific Schema.org JSON-LD
  const canonicalUrl = `https://rulerscale.vercel.app${route.path}`;
  const graphElements = [
    {
      '@type': 'WebSite',
      '@id': 'https://rulerscale.vercel.app/#website',
      'url': 'https://rulerscale.vercel.app/',
      'name': 'RuleScale - Online Ruler & Screen Measure',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://rulerscale.vercel.app/#organization',
        'name': 'RuleScale',
        'url': 'https://rulerscale.vercel.app/',
        'logo': 'https://rulerscale.vercel.app/favicon.svg'
      }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': 'https://rulerscale.vercel.app/'
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': route.keyword,
          'item': canonicalUrl
        }
      ]
    },
    {
      '@type': 'WebApplication',
      '@id': `${canonicalUrl}#webapp`,
      'name': route.title,
      'description': route.desc,
      'url': canonicalUrl,
      'applicationCategory': 'UtilitiesApplication',
      'operatingSystem': 'All',
      'browserRequirements': 'Requires HTML5 Support and JavaScript',
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'USD'
      },
      'featureList': [
        'Card calibration to help match physical size',
        'Dual Imperial inches and Metric cm/mm scale',
        'Interactive caliper sliders with copyable measurements',
        'Full-screen ruler overlay with crosshairs',
        'Privacy-first 100% client-side calculation'
      ]
    },
    {
      '@type': 'HowTo',
      '@id': `${canonicalUrl}#howto`,
      'name': `How to Use ${route.keyword} after screen calibration`,
      'description': `Calibrate and measure physical items or screen elements using ${route.keyword}.`,
      'totalTime': 'PT1M',
      'step': [
        {
          '@type': 'HowToStep',
          'position': 1,
          'name': 'Calibrate Display PPI',
          'text': 'Align a standard debit/credit card (85.60 mm) to the calibration box to adjust the displayed scale, then verify it with a physical ruler.',
          'url': `${canonicalUrl}#calibrate`
        },
        {
          '@type': 'HowToStep',
          'position': 2,
          'name': 'Align Physical Item',
          'text': 'Place your physical object gently against your display aligned with the zero marker.',
          'url': `${canonicalUrl}#align`
        },
        {
          '@type': 'HowToStep',
          'position': 3,
          'name': 'Read Dimensions or Slide Calipers',
          'text': 'Read the measurement markings directly or slide calipers A and B for precise digital readings.',
          'url': `${canonicalUrl}#measure`
        }
      ]
    }
  ];

  const commonFaqs = [
    {
      q: 'How do I get the ruler on my screen?',
      a: 'Simply visit RuleScale in any modern browser on your phone, tablet, laptop, or desktop. The interactive ruler renders immediately without any downloads, app installations, or extensions. For true 1:1 actual-size measurement, click Calibrate to match your display\'s exact pixel density with a standard debit card or coin.'
    },
    {
      q: 'Can I transform my screen into a ruler?',
      a: 'Yes. Any glass screen can function as a high-precision physical measuring scale. RuleScale uses calibrated pixels-per-inch (PPI) rendering so on-screen markings match real-world physical centimeters, millimeters, and inches. You can lay small items directly on the glass surface or align items with the edge markings.'
    },
    {
      q: 'Is there a virtual ruler that is accurate when properly calibrated?',
      a: 'A web ruler is only accurate if it accounts for your display\'s unique physical pixel density. While uncalibrated tools guess standard 96 DPI (which can differ from the physical pixel density of a display), RuleScale provides interactive credit card and coin calibration to help match the physical scale true-to-scale physical dimensions.'
    },
    {
      q: 'How do I show 1 cm or 1 inch actual size on my screen?',
      a: 'After calibrating with a bank card or coin, refer to our actual-size reference bars or the main dual ruler scale. The displayed markings for 1 cm and 1 inch correspond to real physical dimensions, allowing you to visually verify physical items directly against the glass.'
    },
    {
      q: 'Can I use this online ruler on my iPhone or Android phone?',
      a: 'Yes. RuleScale is fully responsive and touch-optimized for mobile browsers including Safari, Chrome, and Firefox on iOS and Android. You can touch and drag Calipers A and B with your fingers or switch between horizontal and vertical orientations.'
    },
    {
      q: 'How does the ruler overlay work on a computer or phone?',
      a: 'The ruler overlay opens a full-screen viewport display with perimeter edge markings along the top, bottom, and side borders. Because it shares your active DPI calibration, you can align physical paper, envelopes, cards, or on-screen windows directly against the screen borders without losing your place.'
    },
    {
      q: 'What is the difference between screen ruler pixels and physical millimeters?',
      a: 'Pixels are digital display picture elements whose physical density varies across different monitors and phones (typically 96 PPI on desktop monitors to over 400 PPI on smartphones). Millimeters and inches are fixed physical units. Calibration calculates the exact conversion ratio between your screen\'s pixel grid and physical units.'
    },
    {
      q: 'Can I use this virtual measuring tape without installing an app?',
      a: 'Yes, RuleScale is 100% browser-based. It requires no downloads from app stores, no software installations, and no permissions. It loads in milliseconds, respects user privacy with zero tracking, and saves your calibration locally in your browser.'
    },
    {
      q: 'How do I measure an object that is longer than my screen?',
      a: 'For items longer than your active display window, calibrate your screen, measure the first segment up to a known reference point using the calipers, mark the position gently with a sticky note or finger, and slide the item along to measure the remaining segment.'
    },
    {
      q: 'Why is a calibrated screen ruler better than an uncalibrated ruler online?',
      a: 'Standard uncalibrated web rulers blindly assume 96 DPI, which is rarely correct for modern displays. For instance, a MacBook Retina screen has roughly 227 PPI, so an uncalibrated ruler would appear less than half its real size. Calibration helps match the scale, but verify it with a physical ruler.'
    }
  ];

  const fullRouteFaqs = [
    ...(route.faqs || []),
    ...commonFaqs.filter(cf => !(route.faqs || []).some(rf => rf.q.toLowerCase() === cf.q.toLowerCase()))
  ];

  // Mark up only FAQs included in the route's initial HTML.
  const visibleRouteFaqs = route.faqs || [];
  if (visibleRouteFaqs.length > 0) {
    graphElements.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      'mainEntity': visibleRouteFaqs.map(f => ({
        '@type': 'Question',
        'name': f.q,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': f.a
        }
      }))
    });
  }

  const routeJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphElements
  }, null, 2);

  // Replace JSON-LD in HTML
  pageHtml = pageHtml.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${routeJsonLd}\n    </script>`
  );

  // 7. Generate Route-Specific Semantic <noscript> Prerender Content
  const faqHtml = route.faqs && route.faqs.length > 0
    ? `<h2>Frequently Asked Questions About ${route.keyword}</h2>
       <dl>${route.faqs.map(f => `<dt><strong>${f.q}</strong></dt><dd>${f.a}</dd>`).join('\n')}</dl>`
    : '';

  const noscriptHtml = `<noscript>
      <div style="font-family: system-ui, -apple-system, sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; color: #222; line-height: 1.6;">
        <h1>${route.h1}</h1>
        <p>${route.desc}</p>
        <h2>How to Measure with a Calibrated Screen</h2>
        <ol>
          <li>Open this page on your computer monitor, laptop, tablet, or phone.</li>
          <li>Calibrate your display using a standard bank card (85.60 mm) or coin to adjust the displayed scale. Verify it against a physical ruler.</li>
          <li>Gently place your physical object on screen and read precise dimensions or slide the interactive calipers.</li>
        </ol>
        ${faqHtml}
        <h3>Related Measurement Tools:</h3>
        <ul>
          <li><a href="/">Online Ruler (Dual CM & Inches Hub)</a></li>
          <li><a href="/online-ruler-cm">Centimeter Ruler Online (CM)</a></li>
          <li><a href="/online-ruler-mm">Millimeter Ruler Online (MM)</a></li>
          <li><a href="/online-ruler-inches">Online Ruler in Inches (1/16")</a></li>
          <li><a href="/actual-size-ruler">Actual Size Screen Ruler (1:1 Scale)</a></li>
          <li><a href="/ruler-overlay">Ruler Overlay (4-Edge Viewport Ruler)</a></li>
          <li><a href="/camera-ruler">Camera Ruler (Measure with webcam/phone)</a></li>
          <li><a href="/screen-ruler">Screen Ruler (Pixels & Calipers)</a></li>
        </ul>
        <p><em>Measurements are calculated in your browser.</em></p>
      </div>
    </noscript>`;

  pageHtml = pageHtml.replace(/<noscript>[\s\S]*?<\/noscript>/i, noscriptHtml);

  // Serve useful route content in the initial HTML, before the client app mounts.
  // React replaces this fallback with the interactive tool on startup.
  pageHtml = pageHtml.replace(/<noscript>([\s\S]*?)<\/noscript>/i, '')
    .replace('<div id="root"></div>', '<div id="root">' + noscriptHtml.replace(/<\/?noscript>/g, '') + '</div>');
  fs.writeFileSync(path.join(routeDir, 'index.html'), pageHtml);
  console.log(`✓ Generated prerendered static route: ${route.path}/index.html`);
}

console.log('Static route generation complete. All reloads will return HTTP 200 OK with dedicated metadata.');

// Provide a crawlable, useful homepage before JavaScript loads. The same
// information is available in the interactive app after React mounts.
const homeFallback = `<main style="max-width:800px;margin:0 auto;padding:24px;font-family:system-ui;line-height:1.6">
<h1>Online Ruler — Screen Measurement Tool</h1>
<p>RuleScale is a free online ruler for centimeters, millimeters and inches. Calibrate the display against a physical reference before measuring.</p>
<h2>How to use the screen ruler</h2>
<ol><li>Open the ruler on your phone, tablet or computer.</li><li>Use the calibration control and align the guide with a standard bank card or another known reference.</li><li>Check the scale with a physical ruler, then align your object with the zero mark or use the movable calipers.</li></ol>
<p>Screen size and browser zoom can affect the scale. Recheck calibration when you change displays or zoom. For precision work, use a suitable physical measuring instrument.</p>
<h2>Measurement tools</h2>
<ul><li><a href="/online-ruler-cm">Online ruler in centimeters</a></li><li><a href="/online-ruler-mm">Online ruler in millimeters</a></li><li><a href="/online-ruler-inches">Online ruler in inches</a></li><li><a href="/ruler-overlay">Full-screen ruler overlay</a></li><li><a href="/camera-ruler">Camera ruler</a></li></ul>
</main>`;
const homeHtml = templateHtml.replace(/<noscript>[\s\S]*?<\/noscript>/i, '')
  .replace('<div id="root"></div>', '<div id="root">' + homeFallback + '</div>');
fs.writeFileSync(templatePath, homeHtml);
