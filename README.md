# PeskAMO Web

Static website for the PeskAMO ecosystem. Canonical host: https://www.peskamo.com. Preserve CNAME and root legacy URLs used by app stores. No new hosting or runtime dependencies.

## Routes
- `/`: ecosystem
- `/coast/`, `/sea/`, `/river/`, `/lake/`: app pages
- `/legal/`: legal hub; `/privacy.html`, `/termini.html`, `/support.html`, `/faq.html`, `/abbonamenti.html`: existing documents
- `/account-deletion/`: deletion request via support

## Maintenance
Run `node tools/render-site.mjs` from repository root to regenerate ecosystem pages and sitemap. Product registry and shared markup live in that script. Legacy legal pages are maintained separately; if the navigation changes update their shared header/footer too. Never advertise unreleased products or unverified pricing.

## Release gate
Verify browser screenshots (mobile/desktop), existing store URLs, legal links, account deletion workflow, and actual production configuration before merge. Privacy and terms are not yet a full GDPR/data-flow audit: verify controller identity, SDKs, GPS sharing, analytics, Crew visibility, retention, deletion behavior, consumer terms and store disclosures. The existing newsletter endpoint is preserved with an explicit required consent checkbox; verify Formspree behavior, consent records and unsubscribe handling before production. Preserve coastline data path and CNAME.

Run `node tools/check-site.mjs` to verify generated pages, internal paths, CNAME, release status and store links.
