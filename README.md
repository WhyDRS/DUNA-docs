<div align="center">
<a href="https://www.whydrs.org"><img alt="WhyDRS | Direct Register Your Shares to Protect Your Investment" src="static/imgs/brand/jpg/url-rounded.jpg" width="558" /></a>
<br/></div>

WhyDRS is a free educational resource about the financial markets in the United States – specifically direct registration, a method of personal ownership available to everyone but rarely used. Keeping long investments in your own name - [with the SEC approved Direct Registration System](https://www.sec.gov/resources-for-investors/investor-alerts-bulletins/investorpubsholdsechtm) - provides multiple benefits and safeties not available through other means.



## Quick Start

- **Small documentation change:** open the file on GitHub and use its pencil icon, or follow **Edit this page** from the published docs. Preview the Markdown, then commit to your own branch and propose the change for review. This needs no local software.
- **Several files, without installing tools:** open the [GitHub web editor](https://github.dev/WhyDRS/DUNA-docs). It can edit and commit, but cannot run the site locally.
- **A browser-based live preview:** open the repository's **Code → Codespaces** menu and create a codespace for the branch you want to edit. The [dev container configuration](.devcontainer/devcontainer.json) uses Node 24, installs the committed npm dependencies, and forwards port 3000 privately. In the terminal run `npm run start:container`, then open the forwarded port. If the setup was skipped or fails, run `npm ci` and retry. Codespaces availability and usage limits depend on your GitHub account.
- **A local preview:** install [Node.js 24 LTS](https://nodejs.org/en/download) (npm is included). If you use nvm, run `nvm install && nvm use` in the checkout to read `.nvmrc`. No Yarn or global Docusaurus installation is needed.

```bash
git clone https://github.com/WhyDRS/DUNA-docs.git
cd DUNA-docs
npm ci
npm run start
```

Open [localhost:3000](http://localhost:3000). To check the output before requesting review, run `npm run build`; it produces `build/`, which should not be committed. For an exact local preview of that output, stop the development server and run `npm run serve`. Do not put account secrets or production credentials in the container, docs, or PR.

## Repository Structure

- `/docs/` Contains all the documentation content.
- `/meetings/` Contains community meeting agendas and records.
- `/blog/` Contains community contributor posts.
- `/src/` Contains non-documentation code files.
- `/static/` Contains static assets like images.[^static]

[^static]: Anything in this directory will be copied to the root of the final `build` directory.

## Using Markdown

### Markdown Basics

If you're unfamiliar with Markdown, there are **loads** of good tutorials and cheat sheets out there. Check out some of these resources to get a handle on the basics:

- [CommonMark cheat sheet and tutorial][commonmark]
- [Interactive markdown tutorial][tutorial]
- [The markdown guide][guide]

[commonmark]: https://commonmark.org/help/
[tutorial]: https://www.markdowntutorial.com/
[guide]: https://www.markdownguide.org/
