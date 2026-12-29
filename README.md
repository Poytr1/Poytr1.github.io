# Pengcheng Xu — personal website

Three standalone HTML pages and a legacy news redirect based on master ed76e6b.
The site uses local assets, system fonts, CSS and optional JavaScript.

## Local development and build

- Run `npm run dev` to serve the source on http://127.0.0.1:4173.
- Run `npm run build` followed by `npm test` to check the static output. No package installation is needed.
- For Cloudflare Pages use `npm run build` and output directory `dist`. Check extension normalization and legacy links on the final host. Canonicals use the existing public GitHub Pages origin.
- Serve only dist. The build includes the original assets and sketches and excludes development files.

## Content

- index.html contains the topic index, original section anchors, research questions and experience. Topic buttons match the data-topic labels on details elements.
- projects.html links each project selector to a corresponding article ID. Keep the selector and article order in sync. Without JavaScript all five are readable.
- articles.html presents the preprint, published article, findings and resource links.
- The portrait selector pairs the blue pencil sketch with a separate SVG print background, then offers plain pencil and pen-and-ink views. Only the illustrated portraits are included. site.js enhances navigation and selection. styles.css respects dark mode and reduced motion.

## Sources for the facts on the site


- Speak: Engineering since July 2026, working mainly on infrastructure and agentic consumer products for learners (owner's description, November 2026). Product description from https://www.speak.com/.
- AgentConnect summary based on https://github.com/agentconnect-md/agentconnect/blob/main/README.md.
- Research entry: arXiv:2608.13568, a 2026 preprint. The summary, the "usually not" conclusion and the three figures in the finding section (+6% to +118%, 0-6%, three-quarters of renames) are taken from its abstract.
- Microsoft end year is recorded without an exact departure month.
- Eventstreams throughput (up to 200 MB/s per eventstream at the High level) is Microsoft's published lab figure: https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/configure-settings. The earlier "~5M events/day" and "~180% YoY" figures were removed because no public source supports them.
- Other biographical content and repository links were retained from the previous version of the site.
- The AgentConnect wordmark comes from the project's official `docs/assets/logo-wordmark.svg`, unmodified.
