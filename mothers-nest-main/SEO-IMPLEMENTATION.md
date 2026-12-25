# SEO implementation and audit notes

## Page metadata

The homepage has the title `Mattresses & Custom Sofas in Karimnagar | Mothers Nest` and a local showroom description. Dynamic pages generate unique titles from their page headings, unique descriptions from page copy, canonical URLs, and Open Graph metadata.

| URL | Title intent |
| --- | --- |
| `/` | Mattresses & Custom Sofas in Karimnagar |
| `/mattresses` | Mattresses in Karimnagar |
| `/mattresses/orthopedic` | Orthopedic Mattresses |
| `/mattresses/latex` | Latex Mattresses |
| `/mattresses/memory-foam` | Memory Foam Mattresses |
| `/mattresses/spring` | Spring Mattresses |
| `/mattresses/hr-foam` | HR Foam Mattresses |
| `/mattresses/coir` | Coir Mattresses |
| `/mattresses/bonded-foam` | Bonded Foam Mattresses |
| `/sofas-furniture` | Sofas & Furniture in Karimnagar |
| `/sofas-furniture/l-shape` | L-Shape Sofas |
| `/sofas-furniture/luxury` | Luxury Sofas |
| `/sofas-furniture/customized` | Customized Sofas |
| `/custom-manufacturing` | Custom Sofas in Karimnagar |
| `/furniture` | Home Furniture Showroom in Karimnagar |
| `/mattress-buying-guide` | Mattress Buying Guide |
| `/blog` | Sleep and Home Comfort Guides |
| `/contact` | Contact Mothers Nest Mattresses |
| Other established informational routes | Unique title from the existing page heading |

## Technical SEO and local details

- `app/sitemap.ts` produces `/sitemap.xml`; `app/robots.ts` points crawlers to it.
- Root and dynamic routes have canonical URLs. Open Graph, Twitter, language and index directives are set.
- Local business JSON-LD uses the supplied name, address, phone, email and map link. No opening hours, latitude/longitude, reviews or price ranges are invented.
- The homepage includes a visible Karimnagar showroom address, map and directions. Verified primary phone and email are present.
- Existing mattress and sofa category URLs are preserved and linked from the collections. The buying guide and journal are linked through the site navigation/footer.
- Call, WhatsApp and map/directions clicks send GA4 events when a GA4 ID is configured.

## Configuration still required

Copy `.env.example` to the deployment environment and set the actual `NEXT_PUBLIC_GA4_ID` and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` from the business-owned accounts. Those IDs were not in the project or supplied, so no placeholder or guessed ID is shipped. Verify the domain property and submit `https://mothersnestmattresses.com/sitemap.xml` in Search Console after deployment.

## Availability and structured data limits

The supplied facts confirm the Karimnagar showroom and a local delivery radius of approximately 30 km, subject to confirmation. No Hyderabad delivery, service or showroom coverage was verified, so Hyderabad landing pages were not added. Product-specific prices, model numbers, exact materials, warranty details and specifications were also not supplied; Product offer markup is therefore omitted rather than made up. No enquiry form currently exists, so form submission tracking has no event to attach to.

## Performance and indexing checks

The existing Next image component and lazy loading are retained; hero images remain prioritized. Validate production Core Web Vitals, rendered metadata, sitemap URLs and Google rich-result eligibility after publishing. This repository review cannot confirm live Search Console coverage, GA4 event receipt, indexed URLs, or the current production redirect map. No route changes were made, so no redirects were introduced.
