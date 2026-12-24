# Updating the site

| To change | Edit |
| --- | --- |
| Application links, "applications open" lines and partner email | `src/site/links.js` |
| Batches and companies | `src/site/data/companies.js` |
| Team and alumni | `src/site/data/team.js`, with a square photo in `public/people` |
| Founders headline and result logos | `src/site/data/results.js`, with a white PNG in `public/results` |
| Partner logos | `src/site/data/partners.js`, with a white PNG in `public/partners` |
| Page text | `src/site/pages` |
| Redirects from old addresses | `public/_redirects` |

Run `npm install` once, then `npm start` to see the site at http://localhost:3000.
