# Pengcheng Xu — personal website

Five standalone HTML pages and a legacy news redirect based on master ed76e6b.
The site uses local assets, system fonts, CSS and optional JavaScript.

## Local development and build

- Run `npm run dev` to serve the source on http://127.0.0.1:4173.
- Run `npm run build` followed by `npm test` to check the static output. No package installation is needed.
- For Cloudflare Pages use `npm run build` and output directory `dist`. Check extension normalization and legacy links on the final host. Canonical and Open Graph URLs use https://pengchengxu.com/. Keep sitemap.xml and llms.txt in sync with public pages. GitHub Pages serves these files from the repository root and the build copies them to dist.
- Serve only dist. The build includes the original assets and sketches and excludes development files.

## Content

- index.html contains the topic index, selected projects and links for moved sections. Topic menu options match the data-topic labels on details elements.
- projects.html links each project selector to a corresponding article ID. Keep the selector and article order in sync. Without JavaScript all project descriptions are readable.
- articles.html lists signed blog posts and engineering essays. Research holds the paper, findings, interactive comparison and data. Old study fragments on articles.html forward to research.html.
- The homepage pairs a single blue pencil portrait with a blue SVG print background. The source photo is not included.

## Sources for the facts on the site


- Speak: Engineering since July 2026, working mainly on infrastructure and agentic consumer products for learners (owner's description, November 2026). Product description from https://www.speak.com/.
- AgentConnect summary based on https://github.com/agentconnect-md/agentconnect/blob/main/README.md.
- Research entry: arXiv:2608.13568, a 2026 preprint. The summary, the "usually not" conclusion and the three figures in the finding section (+6% to +118%, 0-6%, three-quarters of renames) are taken from its abstract.
- Microsoft end year is recorded without an exact departure month.
- Eventstreams throughput (up to 200 MB/s per eventstream at the High level) is Microsoft's published lab figure: https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/configure-settings. The earlier "~5M events/day" and "~180% YoY" figures were removed because no public source supports them.
- Other biographical content and repository links were retained from the previous version of the site.
- The AgentConnect wordmark comes from the project's official `docs/assets/logo-wordmark.svg`, unmodified.

## Research and About

The research page reads the eight comparisons from its static HTML table. The chart uses rounded mean token counts. Percentages come from unrounded means. With JavaScript disabled the entire table remains visible. The about page contains systems work, background and contact links. Moved homepage anchors use the legacy links in index.html.

To regenerate the research table, use a local clone of https://github.com/agentconnect-md/lsp-vs-grep-token-study at 2ec96435445bff7a83ac590b31dca6fb4c342f00. Run `node scripts/study.mjs /path/to/clone` before the normal build. This optional step reads the eight pinned JSONL files from Git. It uses all 264 A/B episodes for sample counts, only successful localization episodes for localization means, and all caller-search episodes for mean tokens and mean F1. The separate edit results reported in the arXiv abstract are outside this comparison.
