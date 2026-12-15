# RD International

A corporate site for operational asset management and freight brokerage, built from the original README-only repository. The site uses Node.js 24, static HTML, CSS, small ES modules and an optional Vercel Node function. Three pinned Fontsource packages supply Instrument Sans, DM Sans and IBM Plex Mono locally. There is no client framework or third-party script.

## Run locally

```sh
npm ci
npm run check
npm start
```

Open [localhost](http://localhost:3000). The check command builds all pages, then runs the Node test suite. Use `npm run dev` to rebuild on edits. The development server binds to loopback. The generated `dist` directory is disposable.

## Site architecture

| Area | Implementation |
| --- | --- |
| Pages and route metadata | `src/pages` |
| Shared components and document head | `src/ui.js` and `src/document.js` |
| Responsive layouts and reduced motion | `src/styles` |
| Menus, gallery and form behavior | `src/client` |
| Browser and server validation | `src/fields.js` |
| Optional inquiry handler | `api/inquiry.js` |
| Static build, font licenses and sitemap | `scripts/build.js` |
| Photography permissions and sources | [Photography register](PHOTOGRAPHY.md) |

The full site includes Home, About, Asset Management, Freight Brokerage, Industries, Approach, Contact, Request a Quote, Privacy Policy, Terms & Conditions and a custom 404. The freight page has direct links to `#shippers` and `#carriers`. Contact links can preselect the inquiry using `?topic=assets`, `shipping`, `carrier`, `partnership` or `privacy`.

## Preview and deployment

Use the existing project connected to this repository. Keep the preview branch separate from production. The configuration runs `npm run check`, serves `dist` with clean URLs and deploys the separate inquiry function. Preview pages carry a noindex directive. Production uses the confirmed origin in `SITE_URL` or the Vercel production hostname, with the deployment URL as a fallback. Provide an HTTPS origin without a path for a custom domain. Confirm the canonical URLs, robots file and sitemap on the destination after linking.

## Inquiries

The default experience checks the fields and downloads a plain-text draft on the visitor’s device. The primary button states the action and the page makes clear that the company receives nothing. No customer database is needed.

Email is optional. In a private deployment environment configure the following together, then rebuild.

| Setting | Purpose |
| --- | --- |
| `INQUIRY_TO` | Approved recipient inbox |
| `INQUIRY_FROM` | Sender on a verified domain |
| `RESEND_API_KEY` | Server-side sending access |

Never commit these values. The browser sees only the mode. The API checks the request origin when supplied, the content type, request size, field rules, honeypot and a per-instance rate limit. A retry of the same request reuses its idempotency key. The UI confirms provider acceptance only after a successful response with an identifier. Acceptance does not guarantee inbox placement. Test delivery to the approved mailbox after configuration. Consider a shared rate limit at the hosting edge if opening the endpoint to public traffic.

## Content decisions

The brief confirms both divisions. Asset classes, service modes, industries, territories and an official business address remain unspecified. The website frames industries as planning scenarios and invites a route review. The illustrated scheduling example is hypothetical. There are no portfolio, tracking, dispatch, certification, revenue or delivery-rate claims. Confirm service scope, public contacts, privacy arrangements and legal text with the business before publication.

## Research and design

The custom RD mark and angled amber strokes refer to road markings. An overhead freight photograph anchors the opening, with manual image controls and a different crop for phones. Ink backgrounds, amber calls to action, large type and restrained linework recur across the site. The asset schedule demonstrates a real decision with clearly labeled sample times.

The design review covered [C.H. Robinson](https://www.chrobinson.com/en-us/), [Uber Freight](https://www.uberfreight.com/), [Flexport](https://www.flexport.com/), [Maersk](https://www.maersk.com/), [XPO](https://europe.xpo.com/en/get-a-quote/), [Freightos](https://www.freightos.com/), [Ryder](https://www.ryder.com/en-us) and [Element](https://www.elementfleet.com/). RD uses concise service navigation, distinct shipper and carrier entry points, grouped quote fields and an explicit check of route availability.

## Validation

The automated build checks cover route metadata, structured data, links and anchors, image uniqueness, preview indexing, form validation, email acceptance and failure handling. Additional local Chromium checks covered all ten pages and the 404 at widths from 320 to 1920 pixels. Automated accessibility scans and the Lighthouse lab results are useful checks. Real traffic and other browser engines require separate measurement.
