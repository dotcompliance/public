# DOT Compliance Demo - Static Website

A fully SEO-optimized static website for DOT compliance services with advanced technical SEO, structured data, and performance optimizations.

## 📁 Project Structure

```
├── public/                      # Static website root
│   ├── index.html              # Homepage
│   ├── services/               # Service pages
│   │   ├── new-usdot.html
│   │   ├── boc-3.html
│   │   ├── clearinghouse.html
│   │   ├── hazmat.html
│   │   └── trainings.html
│   ├── blog/                   # Blog posts
│   │   ├── blog-post-1.html
│   │   ├── blog-post-2.html
│   │   └── blog-post-3.html
│   ├── assets/                 # Static assets
│   │   ├── css/
│   │   │   └── style.css       # Main stylesheet
│   │   ├── js/
│   │   │   └── main.js         # Main JavaScript
│   │   └── images/             # Optimized WebP images
│   ├── thank-you.html          # Form submission confirmation (noindex)
│   ├── seo-checklist.html      # SEO implementation checklist (noindex)
│   ├── sitemap.xml             # Auto-generated sitemap
│   ├── robots.txt              # Search engine directives
│   ├── manifest.json           # PWA manifest
│   └── _redirects              # Sample redirect rules
├── generate-sitemap.js         # Sitemap generator script
├── design_guidelines.md        # Design system documentation
└── README.md                   # This file
```

## 🚀 Quick Start

### Run Local Development Server

The easiest way to serve the static site locally is using `npx serve`:

```bash
npx serve public
```

This will start a local server (typically on `http://localhost:3000`). Open the displayed URL in your browser.

### Generate Sitemap

Before deployment, generate the sitemap.xml:

```bash
node generate-sitemap.js
```

This scans all HTML files in the `public/` directory and creates `public/sitemap.xml` with:
- Automatic lastmod dates based on file modification times
- Proper priority and changefreq settings
- All pages except excluded ones (thank-you.html, seo-checklist.html)

## 🔍 SEO Implementation Checklist

### 1. Meta Tags (✓ Complete)
- **Unique title tags** on every page (≤60 characters)
- **Meta descriptions** on every page (120-155 characters)
- **Canonical tags** on all pages
- **Open Graph tags** for social media sharing
- **Twitter Card tags** for Twitter sharing
- **Robots meta tags** (index/follow or noindex based on page type)

**Verification:**
- View page source and search for `<title>`, `<meta name="description">`, and `<link rel="canonical">`
- Use browser extension: META SEO inspector
- Test Open Graph: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- Test Twitter Cards: [Twitter Card Validator](https://cards-dev.twitter.com/validator)

### 2. Structured Data (✓ Complete)
All pages include JSON-LD structured data:
- **Organization schema** on homepage
- **LocalBusiness schema** on homepage
- **Service schema** on each service page
- **BreadcrumbList schema** on nested pages
- **FAQPage schema** on service pages with FAQ sections
- **BlogPosting schema** on blog posts

**Verification:**
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)
- Search for "application/ld+json" in page source

### 3. Sitemap & Robots.txt (✓ Complete)
- Auto-generated sitemap.xml with proper formatting
- robots.txt blocking admin paths while allowing main content
- Sitemap referenced in robots.txt

**Verification:**
- Visit `/sitemap.xml` and `/robots.txt`
- [XML Sitemap Validator](https://www.xml-sitemaps.com/validate-xml-sitemap.html)
- [Google robots.txt Tester](https://support.google.com/webmasters/answer/6062598)

### 4. Performance Optimizations (✓ Complete)
- **Critical CSS** inlined in `<head>` for above-fold content
- **Lazy loading** for below-fold images (`loading="lazy"`)
- **WebP images** for better compression
- **Width/height attributes** on all images to prevent CLS
- **Preconnect** to Google Fonts CDN
- **Deferred JavaScript** for non-critical scripts

**Verification:**
- Run [Google PageSpeed Insights](https://pagespeed.web.dev/)
- Run [WebPageTest](https://www.webpagetest.org/)
- Check Core Web Vitals:
  - LCP (Largest Contentful Paint) < 2.5s
  - CLS (Cumulative Layout Shift) < 0.1
  - INP (Interaction to Next Paint) < 200ms

### 5. Accessibility (✓ Complete)
- **Semantic HTML5** structure (`<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`)
- **ARIA labels** for icon-only buttons and navigation
- **Alt text** for all images
- **Skip-to-content link** for keyboard navigation
- **Proper heading hierarchy** (single H1 per page)
- **Form labels** properly associated with inputs

**Verification:**
- Run Lighthouse audit in Chrome DevTools (target score > 90)
- Use [WAVE Web Accessibility Tool](https://wave.webaim.org/)
- Test keyboard navigation (Tab through entire page)

### 6. Analytics & Tracking (✓ Implemented as Placeholders)
- **Google Analytics 4 (GA4)** - Replace `G-XXXXXXXXXX` with your measurement ID
- **Google Tag Manager (GTM)** - Replace `GTM-XXXXXXX` with your container ID
- **Bing UET Tag** - Replace placeholder UET tag ID with your tracking ID

**How to Implement:**
1. Create accounts at [Google Analytics](https://analytics.google.com/), [Google Tag Manager](https://tagmanager.google.com/), and [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Find placeholder comments in `index.html` and other pages:
   ```html
   <!-- Replace G-XXXXXXXXXX with your GA4 measurement ID -->
   <!-- Replace GTM-XXXXXXX with your GTM container ID -->
   ```
3. Replace placeholder IDs with your actual tracking IDs
4. Verify installation using:
   - Google Tag Assistant extension
   - Bing UET Tag Helper extension
   - Real-time reports in Analytics dashboard

### 7. PWA Manifest (✓ Complete)
- manifest.json configured for progressive web app
- Includes app name, icons, theme color, and display mode

**Verification:**
- View `/manifest.json`
- Use Chrome DevTools → Application → Manifest

### 8. Mobile Optimization (✓ Complete)
- Mobile-first responsive design
- Proper viewport meta tag
- Touch-friendly buttons and links (min 44x44px)

**Verification:**
- Test with Chrome DevTools Device Toolbar
- Test on actual mobile devices
- [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)

### 9. 301 Redirects (✓ Sample Provided)
Sample redirect rules provided in `_redirects` file.

**Implementation:**
- For Netlify: Use `_redirects` file as-is
- For Vercel: Convert to `vercel.json` configuration
- For Apache: Convert to `.htaccess`
- For Nginx: Add to server configuration

### 10. Favicon & App Icons (✓ Placeholder)
Icons referenced in HTML but need to be created.

**TODO:** Generate actual favicon and app icons:
- favicon.png (32x32)
- icon-192.png (192x192)
- icon-512.png (512x512)

Use tools like [Favicon Generator](https://realfavicongenerator.net/)

## 📊 Testing Your Site

### PageSpeed Insights
1. Visit [PageSpeed Insights](https://pagespeed.web.dev/)
2. Enter your site URL
3. Review scores and recommendations:
   - **Performance**: Aim for 90+
   - **Accessibility**: Aim for 90+
   - **Best Practices**: Aim for 90+
   - **SEO**: Aim for 90+

**Understanding Core Web Vitals:**
- **LCP (Largest Contentful Paint)**: Measures loading performance. Should occur within 2.5 seconds.
- **INP (Interaction to Next Paint)**: Measures interactivity. Should be less than 200ms.
- **CLS (Cumulative Layout Shift)**: Measures visual stability. Should be less than 0.1.

### WebPageTest
1. Visit [WebPageTest.org](https://www.webpagetest.org/)
2. Enter your site URL
3. Choose test location and device
4. Review waterfall chart, filmstrip, and metrics
5. Check Time to First Byte (TTFB), Start Render, and fully loaded time

**Key Metrics to Monitor:**
- First Byte Time < 600ms
- Start Render < 1.5s
- Speed Index < 3s
- Time to Interactive < 3.5s

## 🔧 Bing Webmaster Tools Setup

### 1. Add Your Site
1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Click "Add a site"
3. Enter your site URL
4. Verify ownership using one of these methods:
   - Add meta tag to homepage
   - Upload XML file
   - Add DNS CNAME record

### 2. Submit Sitemap
1. After verification, go to "Sitemaps" section
2. Click "Submit sitemap"
3. Enter: `https://yourdomain.com/sitemap.xml`
4. Monitor indexing status in the dashboard

### 3. Optimize for Bing
- Use clear, descriptive keywords in content
- Implement FAQ structured data (already done)
- Create service-focused content (already done)
- Ensure fast page load times
- Use HTTPS (configure on hosting platform)

## 📧 Email Authentication (SPF/DKIM/DMARC)

If you'll be sending emails from your domain (e.g., for contact forms), configure email authentication:

### SPF (Sender Policy Framework)
Add TXT record to DNS:
```
v=spf1 include:_spf.google.com ~all
```
(Adjust based on your email provider)

### DKIM (DomainKeys Identified Mail)
1. Generate DKIM keys with your email provider
2. Add provided TXT record to DNS
3. Enable DKIM in email provider settings

### DMARC (Domain-based Message Authentication)
Add TXT record to DNS for `_dmarc.yourdomain.com`:
```
v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com
```

**Resources:**
- [Google SPF Setup](https://support.google.com/a/answer/33786)
- [DMARC.org](https://dmarc.org/)
- [MXToolbox](https://mxtoolbox.com/) for testing

## 🌐 Deployment Options

### Option 1: Netlify
1. Create account at [Netlify](https://www.netlify.com/)
2. Connect Git repository or drag-and-drop `public/` folder
3. Configure:
   - Build command: `node generate-sitemap.js`
   - Publish directory: `public`
4. Add custom domain in site settings
5. Enable HTTPS (automatic with Netlify)

### Option 2: Vercel
1. Create account at [Vercel](https://vercel.com/)
2. Import Git repository
3. Configure:
   - Build command: `node generate-sitemap.js`
   - Output directory: `public`
4. Add custom domain
5. HTTPS enabled automatically

### Option 3: GitHub Pages
1. Create GitHub repository
2. Push code to `main` branch
3. Enable GitHub Pages in repository settings
4. Choose source: `main` branch, `/public` folder
5. Access at `username.github.io/repository-name`

### Option 4: Custom Server
Upload `public/` contents to any web server with:
- HTTPS enabled
- Proper MIME types configured
- Gzip/Brotli compression enabled
- Caching headers configured

**Recommended Caching Headers:**
```
# CSS and JavaScript
Cache-Control: public, max-age=31536000, immutable

# Images
Cache-Control: public, max-age=31536000, immutable

# HTML
Cache-Control: public, max-age=3600, must-revalidate
```

## 🎨 Design & Branding

The site uses a professional blue/gray corporate theme:
- Primary Blue: `#1e40af`
- Grays: `#f9fafb` to `#111827`
- Fonts: Inter (body), Space Grotesk (headings)

Design guidelines documented in `design_guidelines.md`.

## 🔒 Security Best Practices

### Headers to Configure (on your web server):
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

## 📝 Content Updates

### Adding New Service Pages
1. Copy existing service page (e.g., `new-usdot.html`)
2. Update:
   - Page title and meta description
   - H1 heading and content
   - FAQ section with 3+ questions
   - Structured data (Service and FAQPage schemas)
   - Breadcrumb trail
3. Add link to navigation menu in all pages
4. Regenerate sitemap: `node generate-sitemap.js`

### Adding Blog Posts
1. Copy existing blog post template
2. Update:
   - Title, meta description, canonical URL
   - Content and featured image
   - BlogPosting structured data
   - Publish date
3. Add to blog index (if you create one)
4. Regenerate sitemap

## 📞 Support

For questions about this implementation or assistance with deployment:
- Review `seo-checklist.html` for detailed verification steps
- Check `design_guidelines.md` for design specifications
- Consult this README for technical setup

## 📄 License

This is a demo template. Customize content, branding, and contact information before production use.

---

**Last Updated:** 2024
**Version:** 1.0.0