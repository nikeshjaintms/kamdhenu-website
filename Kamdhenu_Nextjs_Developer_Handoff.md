# Kamdhenu Industries — Next.js Developer Handoff

Prepared: 14 December 2026  
Status: Implementation specification, not a completed website  
Audience: Developer, designer, business owner

## 1. Non-negotiable requirements

- Build an independent website in **Next.js with JavaScript**, using React and the App Router. Do not substitute TypeScript or a different framework.
- One website must cover **Kamdhenu Minerals** and **Kamdhenu Shuttering Store**, with distinct business pages.
- Support all three visitor goals: browse the company and products, request a quotation, and contact the team by telephone or WhatsApp.
- Include technical and on-page SEO from the first release.
- Use the supplied logo and brochure material; distinguish brochure claims from independently verified facts.
- This handoff is for a Next.js-compatible development and hosting environment. The current Lovable project is not a Next.js implementation and should not be treated as the application starter.

**Proposed umbrella brand:** Kamdhenu Industries, matching the uploaded logo. The two operating names remain visible on their respective pages. Final naming and legal business details need owner approval.

## 2. Source materials and evidence boundaries

| Source | Content to use |
|---|---|
| Uploaded `Kamdhenu_logo_website_use.zip` | Industries logo and favicon in SVG/PNG, colour and white variants |
| Uploaded `Kamdhenu_shuttering_store_1.pdf` | Six pages: rental positioning, history, props, 12-product range, benefits, contact details |
| `Kamdhenu minerals.pdf` in the shared Drive folder | Ten pages: silica sand, applications, processing, packaging, brochure-reported laboratory composition, contact details |

Shared folder: https://drive.google.com/drive/folders/1t0FCiziEmYm282Ac59ulTpPglZOdSPWf

Both brochures were reviewed. The original SGS laboratory report was **not supplied or independently verified**. Contact details, delivery coverage, photo ownership, and current stock were not independently verified. All quotations and commercial terms remain subject to confirmation by the business.

## 3. Audience and visitor journeys

Primary audiences are contractors, builders, procurement teams, and industrial buyers. Minerals applications mentioned by the brochure include construction, glass manufacturing, foundry, water filtration, and ceramics.

```text
Home
 ├─ Minerals → Silica sand → Quality information → Request quotation
 ├─ Shuttering Store → Rental range → Props detail → Request quotation
 ├─ About → Contact
 └─ Call / WhatsApp from any business page
```

A visitor must understand which business serves their requirement without navigating through an ambiguous combined product list. No account, checkout, online payment, or automated quotation calculation is required for the first release.

## 4. Recommended page structure

| URL | Purpose and required sections | Primary action |
|---|---|---|
| `/` | Combined introduction; two business cards; established-in-1975 statement; concise reasons to choose Kamdhenu; featured products; contact strip | Explore a business / Request quotation |
| `/about` | Heritage since 1975; description of each business; service approach; approved plant/site photographs | Contact the team |
| `/minerals` | “Refined from the earth.”; silica sand introduction; construction and industrial grades; applications; sourcing/processing/grading/delivery; bulk and bagged supply | Request minerals quotation |
| `/minerals/silica-sand` | Main product detail; custom grading on request; packaging; application guidance; reported composition with qualification; quantity and delivery enquiry | Request silica sand quotation |
| `/shuttering-store` | “Building Support. Built on Trust.”; rental service; 12-product range; delivery/pickup; rental periods; benefits and applications | Request rental quotation |
| `/shuttering-store/props` | Mild-steel adjustable props; slab/beam/formwork support; bulk rental; delivery/pickup; daily/weekly/monthly options; specifications only when confirmed | Request props quotation |
| `/quality` | Minerals laboratory information; qualified results table; actual report download only when provided; shuttering inspection statement as a brochure claim | Discuss specifications |
| `/contact` | Business selector; quotation form; telephone, email, WhatsApp; address; map/directions after location confirmation | Submit enquiry |
| `/privacy-policy` | Approved explanation of enquiry data, recipients, retention, providers, analytics, and contact rights | Contact about privacy |
| `/thank-you` | Confirm an enquiry was saved; explain the next step without promising an unapproved response time | Return to business page |

Set `/thank-you` to noindex and exclude it from the sitemap. Add a useful 404 page.

**Navigation:** Home, About, Minerals, Shuttering Store, Quality, Contact, and a prominent Request a Quote button. The quotation button opens `/contact` with the relevant business/product preselected. Keep Calls and WhatsApp visible on mobile without covering content.

Do not publish 12 thin product pages merely to target keywords. Start with the full rental catalogue and a substantial props page. Add individual pages for other products only when unique descriptions, specifications, and approved photographs are available. Warehouse space is mentioned in the shuttering brochure but is not confirmed as a third website business; omit a dedicated page from initial scope.

## 5. Brochure-based content bank

The following is source content and adapted draft website copy, not final owner-approved wording.

### Home — proposed adapted copy

**H1:** Materials and support for every build.  
**Introduction:** Discover silica sand supply from Kamdhenu Minerals and shuttering and scaffolding rentals from Kamdhenu Shuttering Store. Established in 1975, with solutions for construction and industrial requirements.  
**Actions:** Explore Minerals · Explore Shuttering Store · Request a Quote

Use “Established in 1975” consistently. The shuttering brochure’s “48+ years” is inconsistent with its founding year and the minerals brochure’s “50+ years”; do not copy the outdated figure or automatically increase a marketing claim without approval.

### Kamdhenu Minerals

**Brochure headline:** Refined from the earth.  
**Brochure positioning:** Premium silica sand, supplied with consistency and care — trusted since 1975.

**Adapted introduction:** Kamdhenu Minerals supplies clean, graded silica sand for construction and industrial requirements. Bulk and bagged supply, custom grain sizing on request, and volume-based quotations help buyers match material to their application.

**Product/service details from the brochure:**
- Construction-grade and industrial-grade variants.
- Custom grain sizing available on request; no numerical grain-size range is provided.
- Bulk truck loads and bagged supply; bag weights are not provided.
- Volume- and requirement-based pricing on request; no public prices or minimum order quantity are provided.
- Conveyor-fed screening and processing, with heavy machinery for stock movement and loading.
- Regional delivery is stated, but the specific service area is not defined.

**Applications:** Construction; glass manufacturing; foundry moulds and castings; water filtration; ceramic production. State that these are general applications and that grade selection and grain sizing must be confirmed with the team. Do not promise suitability or regulatory compliance for a particular buyer’s process.

**Proposed CTA:** Tell us your volume, intended application, grain-size requirement, and delivery location.

### Minerals quality table

Preserve values and precision exactly as printed. Label the table **“Results reported in the Kamdhenu Minerals brochure”** until the underlying report is supplied and reviewed. Even after verification, describe sample/test results, not guaranteed specifications for every shipment.

| Parameter | Reported result | Unit |
|---|---:|---|
| Silicon dioxide (SiO₂) | 97.90 | % |
| Iron oxide (Fe₂O₃) | 0.86 | % |
| Aluminium oxide (Al₂O₃) | 0.45 | % |
| Calcium oxide (CaO) | 0.13 | % |
| Magnesium oxide (MgO) | 0.03 | % |
| Sodium oxide (Na₂O) | 0.010 | % |
| Potassium oxide (K₂O) | 0.008 | % |
| Loss on ignition (LOI) | 0.21 | % |
| Bulk density | 1.47 | g/ml |

Do not invent a report number, test date, certified status, accreditation scope, or purity guarantee. Do not use an SGS logo without permission. A brochure’s “SGS lab tested” wording is not evidence that the business is SGS-certified.

### Kamdhenu Shuttering Store

**Brochure headline:** Building Support. Built on Trust.  
**Supporting line:** Shuttering props and scaffolding for rent.  
**Additional brochure line:** Reliable Support for Every Structure.

**Adapted introduction:** Kamdhenu Shuttering Store offers shuttering and scaffolding materials on rent for slab, beam, and formwork support. Bulk quantities, delivery and pickup support, and daily, weekly, and monthly rental options are described in the brochure.

**Complete brochure product range, in source order:**
1. Cuplock
2. Ledger
3. MS Plate
4. Span
5. Base Jack
6. Props
7. Joint Pin
8. Fixed Clamp
9. Moving Clamp
10. Channel
11. U Jack
12. Chali

Use the brochure names initially. Confirm preferred customer-facing names before renaming “Moving Clamp” or “Chali.”

**Props details provided:** Mild steel; adjustable height; described as heavy-duty; bulk rental. Applications are slab, beam, and formwork support. No dimensional range, load rating, weight, engineering certification, deposit, or numerical rental rate is supplied.

**Benefits described:** Adjustable height; high load-bearing capacity; maintained and inspected before dispatch; bulk quantities for large sites; delivery and pickup; flexible daily, weekly, and monthly rates. These are brochure claims requiring operational confirmation. Do not present a numerical safe working load without approved documentation.

**Proposed CTA:** Tell us the materials, quantities, rental dates, and site location you need. Availability and rates will be confirmed by the team.

### Contact details printed in both brochures

| Field | Brochure value |
|---|---|
| Contact person | Aarav Patel |
| Phone | +91 70160 38218 |
| Email | contact@kamdhenu.industries |
| Address | Kamdhenu Khandsari Udhyog, Nr. Gumandev Temple, Rajpipla Rd, Jhagadia, Gujarat 393001 |
| Website printed in shuttering brochure | www.kamdhenu.industries |

Confirm the contact person, telephone, email access, WhatsApp availability, address spelling, and map pin. The domain printed in the brochure is a proposed production-domain candidate, not evidence of ownership, DNS setup, or a live deployment.

## 6. Visual direction and asset handoff

- Preserve the supplied blue-gradient Industries logo; use its white version on dark surfaces. Do not recreate or distort it.
- Use blue and white as the shared identity. Minerals may use warm sand-toned backgrounds; Shuttering Store may use crisp white and deep-blue panels, following the brochures.
- Use readable typography, spacious layouts, visible focus states, and strong contrast. Avoid unnecessary animation or automatically rotating banners.
- Header should balance the logo with navigation and a quotation action; retain readable branding at phone widths.
- Use real approved photos of products, sand, plant, conveyors, loading equipment, and scaffolding. Brochure photos may be stock imagery; do not label them as Kamdhenu’s own site or completed projects without confirmation.
- Request original high-resolution photographs. Do not use whole brochure-page screenshots as website sections or text-bearing backgrounds.
- Prepare the existing favicon as a square icon and test its appearance at small sizes. Use the appropriate logo variant on each background.
- Optimize web images, preserve aspect ratios, reserve dimensions, and avoid loading all catalogue images immediately. Provide meaningful alt text for informative images and empty alt text for decorative ones.
- Preserve original PDFs separately. Offer brochure downloads only with owner approval and stable, publicly accessible URLs—not temporary Drive downloads or development-only file paths.

**Asset delivery checklist:** Original logo ZIP; original two brochures; approved extracted/original photographs; photo descriptions and rights; verified laboratory report if publishable; image manifest linking each asset to its page.

## 7. JavaScript implementation stack

These are recommendations for the independent Next.js project, not installed dependencies in the current project.

| Area | Recommended choice |
|---|---|
| Framework | Latest supported stable Next.js release at implementation time, security-patched and pinned in the lockfile |
| Language | JavaScript, `.js`/`.jsx`; no `.ts`/`.tsx` application files or TypeScript configuration |
| UI | React version compatible with the selected Next.js release; App Router |
| Rendering | Server Components for page content; small Client Components for interactive navigation and forms |
| Styling | CSS Modules plus shared CSS custom properties for brand tokens |
| Content | Version-controlled JavaScript objects/JSON for the small initial catalogue; CMS only if regular non-developer editing is required |
| Validation | Server-side schema validation; Zod is a suitable JavaScript-compatible option |
| Enquiries | Server Action or Route Handler; persistent storage plus owner email notification |
| Storage | Managed PostgreSQL for enquiry records; hosting/provider selection to be confirmed |
| Email | Transactional email provider with verified sender domain; provider and credentials to be selected |
| Testing | Unit tests for validation/routing rules; Playwright for visitor journeys; automated accessibility checks plus keyboard review |
| Quality tools | ESLint and formatting; dependency/security checks in CI |
| Hosting | Next.js-compatible managed hosting or Node.js deployment; preview and production separated |

Prefer statically rendered brochure pages. Only the enquiry submission path needs request-time processing. Avoid introducing user accounts, a complex admin system, AI, ecommerce, or unnecessary client-side state.

Next.js supports `metadata` and `generateMetadata` in Server Components, including JavaScript `layout.js` and `page.js`. Use those mechanisms rather than manually creating duplicate head tags. [2](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)

Server Actions can handle form submissions using FormData. Treat a public enquiry action as an externally reachable boundary: validate all input inside it and return controlled errors. Any later privileged action must verify authentication and authorization itself. [3](https://nextjs.org/docs/app/guides/forms)

### Suggested source layout

```text
src/
  app/
    layout.js
    page.js
    globals.css
    about/page.js
    minerals/page.js
    minerals/silica-sand/page.js
    shuttering-store/page.js
    shuttering-store/props/page.js
    quality/page.js
    contact/page.js
    privacy-policy/page.js
    thank-you/page.js
    not-found.js
    robots.js
    sitemap.js
    actions/enquiries.js
  components/
    Header.jsx
    Footer.jsx
    BusinessCard.jsx
    ProductGrid.jsx
    ContactActions.jsx
    QuoteForm.jsx
  content/
    company.js
    minerals.js
    shuttering.js
  lib/
    enquiries.js
    validation.js
    email.js
    seo.js
public/
  images/
  brochures/
  favicon.ico
```

Use one server-side configuration source for confirmed contact information and one canonical URL per product. Store monetary rates only if supplied and approved; none are supplied in this handoff.

## 8. Quotation, calling, and WhatsApp requirements

### Form design

**Common fields:** Business (required); name (required); phone (required); email (optional); company (optional); delivery/site location (required); requirements/message (optional); privacy notice with an appropriate acknowledgement.

**Minerals fields:** Volume and unit; intended application; grain-size/grade preference if known; bulk or bagged preference; requested delivery date. Allow “Need guidance” rather than forcing technical details the buyer may not know.

**Shuttering fields:** One or more product names; quantities where known; rental start date; duration or end date; delivery/pickup requirement. Allow “Need guidance” for incomplete material lists. Validate that an end date does not precede a start date when both are supplied.

These field requirements are proposed workflow choices for owner approval, not brochure facts. Do not request file uploads in the initial release unless there is a clear operational need.

### Submission behaviour

1. Validate and normalize input on the server; enforce sensible length limits and restrict selectable products to the approved catalogue.
2. Use a honeypot and, if needed, a provider-supported bot challenge. Do not trust browser validation alone.
3. Save the enquiry in persistent storage with a reference and timestamp before claiming success.
4. Notify the approved business inbox. Use a verified sender; place a validated customer email in Reply-To, not in From.
5. If storage fails, show a retry message and direct contact options; do not show success.
6. If email fails after storage succeeds, keep the enquiry, record notification status, and arrange retry/monitoring without telling the visitor their enquiry was lost.
7. Prevent accidental duplicate submissions and present pending, validation, error, and success states. Do not promise a response deadline without approval.
8. Protect saved enquiries from public access; keep credentials server-only, exclude personal data from URLs and analytics, and establish deletion/retention rules.

**Suggested enquiry record:** Reference; received timestamp; business; contact fields; location; business-specific requirement fields; message; privacy acknowledgement/version where used; notification status. No public list/read endpoint is needed.

### Direct contact

- Telephone link: `tel:+917016038218`, after number confirmation.
- WhatsApp link: `https://wa.me/917016038218`, only after confirming this number receives business WhatsApp messages.
- Add a short URL-encoded business/product message; never automatically send a message or insert sensitive customer information.
- Email link: `mailto:contact@kamdhenu.industries`, after confirmation.
- Open map/directions with the verified address or coordinates. A lazy-loaded map is optional; a directions link is sufficient initially.

## 9. SEO specification

### On-page SEO

- Each indexable page gets a unique title, description, self-referencing canonical, and Open Graph/Twitter metadata. Give business pages distinct search intent.
- Use one clear primary heading and logical subheadings. Render important product/service content in HTML, not only after browser interactions.
- Link the homepage to both businesses; link business pages to their substantial product pages and Contact. Use descriptive anchor text and breadcrumbs on deeper pages.
- Write original brochure-adapted copy rather than duplicating the same paragraphs across products.
- Publish a complete, approved name/address/phone block consistently. Describe Jhagadia, Gujarat naturally. Do not claim coverage in other cities until confirmed.
- Proposed keyword themes—not researched search-volume findings—include silica sand supplier Jhagadia, silica sand Gujarat, bulk silica sand, shuttering rental Jhagadia, scaffolding rental Gujarat, and shuttering props on rent. Do not keyword-stuff or create near-identical city pages.

### Proposed title and description examples

| Page | Draft title | Draft description |
|---|---|---|
| Home | Kamdhenu Industries — Minerals & Shuttering Rentals | Explore silica sand supply and shuttering and scaffolding rentals from Kamdhenu in Jhagadia, Gujarat. Contact the team for availability and quotations. |
| Minerals | Kamdhenu Minerals — Silica Sand Supply | Discover construction and industrial silica sand, custom grading on request, and bulk or bagged supply. Request a quotation from Kamdhenu Minerals. |
| Silica Sand | Silica Sand — Grades & Supply | Explore silica sand applications, brochure-reported composition, custom grain sizing, and packaging options. Ask the team about your requirements. |
| Shuttering Store | Kamdhenu Shuttering Store — Scaffolding Rentals | Browse 12 shuttering and scaffolding rental products, including props, cuplock, and jacks. Ask about bulk availability, delivery, and pickup. |
| Props | Shuttering Props on Rent — Kamdhenu | Enquire about adjustable mild-steel shuttering props for slab, beam, and formwork support, with bulk rental and delivery and pickup options. |
| Quality | Quality & Reported Test Results — Kamdhenu | Review silica sand composition reported in the Kamdhenu Minerals brochure and ask the team for supporting documentation and product specifications. |
| Contact | Contact Kamdhenu Industries — Request a Quote | Contact Kamdhenu in Jhagadia, Gujarat, for silica sand supply or shuttering rentals. Share your quantity, delivery, and rental requirements. |

Titles/descriptions are proposed copy and should be reviewed after domain and branding approval. Avoid adding unsupported “best,” “certified,” or “lowest-price” claims.

### Technical SEO

- Configure the production origin centrally after domain ownership is confirmed. Generate absolute production canonicals and social URLs in the independent Next.js application; never leave preview URLs or invented domains in production metadata.
- Choose one HTTPS hostname and redirect alternate hosts and HTTP consistently. Redirect replaced URLs permanently.
- Implement `app/sitemap.js` with only canonical, public, indexable pages. Use meaningful last-modified dates, not a fake update on every request.
- Implement `app/robots.js`; allow approved public production pages and reference the production sitemap. Keep staging inaccessible to public crawlers where possible and noindex previews. Robots rules are not security controls.
- Use 1200×630 share images with restrained file sizes, based on real approved page imagery, and verify social previews.
- Add Organization/LocalBusiness structured data with confirmed identity, phone, and address. Use BreadcrumbList on deep pages. Describe services accurately; do not invent ratings, reviews, stock availability, prices, certifications, or Product offers.
- Do not add FAQPage solely as an SEO tactic. A visible FAQ may still help visitors if answers are approved.
- Provide useful 404s and ensure missing pages return 404 status rather than a successful generic page.
- Validate metadata in deployed HTML, check broken links, and verify that scripts and styles do not block basic content access.
- Set up Google Search Console and submit the sitemap after launch using the owner’s account. Google Business Profile setup/update requires owner access and confirmed eligibility.
- SEO delivery does not guarantee search rankings or traffic.

Next.js documents generated `robots.js` and file-based sitemap/social metadata conventions. [1](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots) [5](https://nextjs.org/docs/app/api-reference/file-conventions/metadata)

### Performance and measurement

- Optimize and size images; prioritize the first visible major image and lazy-load lower-page media. Minimize third-party embeds and client JavaScript.
- Target good Core Web Vitals in real-user monitoring; use mobile performance audits before launch. Targets are acceptance goals, not promised results.
- If analytics is approved, measure business-page visits, quotation starts, successful saved enquiries, telephone clicks, WhatsApp clicks, and brochure downloads.
- A telephone/WhatsApp click is not proof of a completed call/message. A form-success event must occur only after persistent storage succeeds.
- Do not send names, phone numbers, emails, or free-text requirements to analytics. Add consent controls where required by the selected services and visitor jurisdictions.

## 10. Approvals and information needed from the owner

### Before final copy and design

- Approve Kamdhenu Industries as the umbrella brand and confirm official/legal names.
- Confirm whether both businesses share the 1975 founding history.
- Verify Aarav Patel’s role and all contact details; confirm WhatsApp access and the notification recipient.
- Confirm domain ownership and preferred hostname; provide hosting/DNS access securely.
- Confirm actual delivery/service areas and business hours; do not invent either.
- Supply approved original photographs and confirm usage rights for brochure imagery.
- Confirm whether warehouse rental should be mentioned at all.

### Before publishing claims and commercial information

- Provide the actual laboratory report, test date/reference, scope, and permission to publish it; approve how the values are described.
- Confirm available silica sand grades, grain sizes, bag weights, order minimums, and delivery terms.
- Confirm shuttering dimensions, load ratings and supporting documents, current product availability, deposits, and rental terms.
- Confirm quotation response expectations; no response time is currently approved.
- Approve enquiry retention, privacy wording, analytics, and any cookie/consent requirements.
- Decide who will maintain the content and whether a CMS is actually needed.

Use secure provider consoles or secret storage for credentials—not documents, emails containing application source, or browser-exposed environment variables.

## 11. Implementation sequence

1. Confirm the above business facts, final domain, hosting, storage, email provider, and asset rights.
2. Create the independent JavaScript Next.js project; pin compatible stable versions and configure CI.
3. Implement shared visual tokens, header/footer, mobile navigation, and static business content.
4. Build all agreed pages and metadata; complete the rental catalogue and silica sand/props details.
5. Implement persistent enquiry submission, notification monitoring, calling, and confirmed WhatsApp links.
6. Add sitemap, robots rules, schema, image optimization, accessibility, and approved analytics.
7. Complete owner copy review and staging acceptance tests; resolve failures before production deployment.
8. Launch on the confirmed domain; verify real submissions and email delivery, production SEO, and Search Console.
9. Deliver source code, lockfile, environment-variable names without values, setup/deploy instructions, asset manifest, test results, and maintenance ownership.

## 12. Acceptance checklist

### Business content

- Both businesses are easy to find and have distinct, useful pages.
- All 12 rental products appear with accurate names.
- Minerals values match the brochure exactly and retain a clear evidence qualification.
- No fabricated prices, load ratings, delivery locations, testimonials, certifications, or availability statements.
- No obsolete “48+ years” claim, placeholder contacts, or unreadable brochure screenshots.

### Visitor behaviour

- Mobile navigation, business links, quotation preselection, phone, email, and confirmed WhatsApp links work.
- Minerals and shuttering forms expose the right fields and preserve entered values on recoverable errors.
- Invalid dates and malformed inputs are rejected server-side.
- An end-to-end test creates a real stored enquiry and verifies receipt by the approved owner inbox; test data is labelled and removed appropriately.
- Storage failure does not show success; notification failure does not lose a saved enquiry.
- Duplicate clicks do not create accidental duplicate records.
- Keyboard access, visible focus, form labels, error announcements, contrast, and mobile layouts are checked.

### Technical and SEO

- The application is Next.js with JavaScript, not a substituted stack.
- Pages render useful content before client interaction; no console errors or broken media.
- Production titles, descriptions, canonicals, social images, schema, sitemap, robots, HTTPS, redirects, and 404 status are verified.
- Preview noindex does not carry over to production; thank-you stays noindex.
- No credentials or personal enquiry records are exposed publicly.
- Successful build, tests, security checks, and mobile performance/accessibility review are recorded by the implementing developer.

## 13. Scope exclusions and maintenance

Initial scope excludes ecommerce, customer accounts, automated pricing, payment collection, a third warehouse business, AI, multilingual content, and a large blog. Add these only through a separately agreed requirement.

The developer should arrange dependency patching, enquiry-delivery monitoring, backups/restore checks, and a content owner. Hosting, storage, domain, email, and optional analytics/CMS charges require separate provider estimates; no costs or launch date have been committed in this brief.

**Handoff status:** Brochure content and requirements have been reviewed and compiled. No Next.js source application has been created, no enquiry integration has been exercised, and no production website has been deployed. The acceptance checklist describes work for the implementing developer, not checks already passed.
