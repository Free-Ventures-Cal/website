# Updating the site

| To change | Edit |
| --- | --- |
| Application links, social links and "applications open" lines | `src/site/links.js` |
| Batches and companies | `src/site/data/companies.js` |
| "The next:" logos on Portfolio | `src/site/data/berkeleyFounders.js`, with a white SVG in `public/berkeley` |
| Team and alumni | `src/site/data/team.js`, with a square photo in `public/people` |
| Founders results line and logos | `src/site/data/results.js`, with a white PNG in `public/results` |
| Founder testimonials | `testimonials` in `src/site/data/results.js` |
| News articles on the Founders page | `press` in `src/site/data/results.js`, with a white PNG in `public/press` |
| Partner logos | `src/site/data/partners.js`, with a PNG in `public/partners` (its own colors, dark ones lightened to show on black) |
| Page text | `src/site/pages` |
| Redirects from old addresses | `public/_redirects` |

Run `npm install` once, then `npm start` to see the site at http://localhost:3000.
