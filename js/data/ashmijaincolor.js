/**
 * Verified Case Study Data — Ashmija in Color
 * Source: Live inspection of https://www.ashmijaincolor.in/ (29 Dec 2026)
 *         and supplied Google Search Console screenshot (28 Sep – 27 Dec 2026).
 * Note: No admin dashboard or private details included.
 */
window.IKV_CASE_ASHMIJA = {
  slug: 'ashmijaincolor',
  title: 'Ashmija in Color',
  subtitle: 'Development & SEO Case Study — Wall Mural Studio',
  liveUrl: 'https://www.ashmijaincolor.in/',
  role: 'Web Development & SEO (End to End)',
  period: 'May 2026 – July 2026',
  nextVersionNote: 'A new version focused on preschools is currently in progress.',
  stack: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'PostgreSQL', 'Python'],
  targetSpaces: ['Schools', 'Residential', 'Cafes', 'Corporate', 'Hospitals', 'Hotels', 'Outdoor'],
  features: [
    'Mural gallery organised by space category',
    'Client testimonials & review section',
    'Frequently Asked Questions (FAQ)',
    'Direct contact form & floating WhatsApp button',
    'Python-based AI replies for customer reviews',
    'On-page SEO, LocalBusiness schema, sitemap & robots.txt'
  ],
  gscResults: {
    dateRange: '28 Sep 2026 – 27 Dec 2026 (3 months)',
    searchType: 'Web (text)',
    clicks: '500+',
    impressions: '2,500+',
    ctr: '20.0%',
    position: '15.8',
    enquiries: '100 (supplied studio figure, separate from Search Console)'
  },
  seoAuditDate: '29 Dec 2026',
  seoChecks: [
    { item: 'HTTP Status & HTML', status: 'Verified', detail: 'HTTP 200 · 84.9 KB HTML document at https://www.ashmijaincolor.in/' },
    { item: 'Title Tag', status: 'Verified', detail: 'Ashmija in color | Premium Wall Murals, Ceiling Art & Hand Painted Wall Art' },
    { item: 'Meta Description', status: 'Verified', detail: 'Present — describes wall murals, ceiling art, artistic interiors & Tamil Nadu/India coverage.' },
    { item: 'Robots & Canonical', status: 'Verified', detail: 'index, follow, max-image-preview:large · canonical https://www.ashmijaincolor.in/' },
    { item: 'Social Tags (OG & X)', status: 'Verified', detail: 'og:title, og:description, og:url, og:image & twitter:card (summary_large_image) set.' },
    { item: 'Heading Structure', status: 'Needs Fix', detail: 'One clear H1 ("Every Place Has A Heart. We Help It Beat."). Placeholder H3 tags ("Loading...", "Title") found in raw HTML.' },
    { item: 'Image Alt Text', status: 'Verified', detail: '15 of 15 <img> tags in initial HTML have non-empty alt attributes (0 missing).' },
    { item: 'Sitemap XML', status: 'Verified', detail: 'HTTP 200 at /sitemap.xml — currently lists 1 URL (homepage).' },
    { item: 'robots.txt', status: 'Verified', detail: 'HTTP 200 at /robots.txt — allows public crawling, points to sitemap, excludes non-public routes.' },
    { item: 'Structured Data', status: 'Verified', detail: '1 valid JSON-LD block (@type: LocalBusiness).' },
    { item: 'Page Speed / CWV', status: 'Pending', detail: 'Not lab-measured in this session. Verify with PageSpeed Insights / Lighthouse.' }
  ],
  media: {
    desktop: '../assets/images/projects/ashmijaincolor-desktop.jpg',
    mobile: '../assets/images/projects/ashmijaincolor-mobile.jpg',
    gsc: '../assets/images/projects/ashmijaincolor-gsc.jpg'
  }
};
