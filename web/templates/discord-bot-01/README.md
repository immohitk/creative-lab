# Nexora — Discord Bot Website Concept

A modern, responsive website concept for **Nexora**, a fictional all-in-one Discord community management bot.

This project demonstrates how a professional Discord bot website could present its features, command directory, documentation, onboarding guidance, and supporting information through a polished static website.

> **Important:** Nexora is a fictional product concept. This repository contains a website demonstration only. It does not include a functioning Discord bot, backend, Discord API integration, OAuth authentication, bot invitation, or server-management functionality. All commands, features, examples, and dashboard previews are illustrative.

## Overview

Nexora explores a unified website experience for a conceptual Discord community management platform.

The website focuses on clear navigation, responsive layouts, accessible interactions, structured documentation, and search-engine-friendly static pages.

## Features

### Website Experience

- Responsive homepage with a conceptual product presentation.
- Dedicated features page covering proposed bot capabilities.
- Documentation and getting-started sections.
- FAQ, changelog, support, privacy policy, and terms pages.
- Shared navigation, layouts, and reusable UI components.

### Conceptual Bot Features

The website presents nine proposed capability categories:

1. Smart Moderation
2. Auto Moderation
3. Welcome & Onboarding
4. Auto Roles
5. Server Management
6. Community Engagement
7. XP & Leaderboards
8. Tickets & Support
9. Utility Commands

These are proposed product capabilities, not implemented bot functionality.

### Command Directory

- 24 illustrative command specifications.
- Seven command categories.
- Command search.
- Category filtering.
- Combined search and category filtering.
- Usage examples and permission information.
- Copy-to-clipboard interactions with accessible feedback.

Commands are documentation examples only and cannot be executed through Discord.

### Quality and Accessibility

- Semantic page structure and accessible navigation.
- Keyboard interaction support.
- Responsive layout coverage.
- Automated accessibility checks using axe-core.
- End-to-end browser tests using Playwright.
- SEO and runtime-health checks.

## Technology Stack

| Technology | Purpose |
|---|---|
| Astro 7 | Static website framework |
| TypeScript 6 | Type-safe development |
| CSS | Styling and responsive layouts |
| Playwright | End-to-end browser testing |
| axe-core | Automated accessibility testing |
| @astrojs/sitemap | Sitemap generation |

## Requirements

- Node.js >=22.12.0
- npm
- Git

## Getting Started

### 1. Clone the Repository

    git clone https://github.com/immohitk/creative-lab.git
    cd creative-lab/web/templates/discord-bot-01

### 2. Install Dependencies

    npm install

### 3. Install the Playwright Browser

    npx playwright install chromium

### 4. Start the Development Server

    npm run dev

The development server is available at:

    http://localhost:4321

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Astro development server |
| `npm run build` | Generate the production website |
| `npm run preview` | Preview the production build locally |
| `npm run astro` | Run the Astro CLI |
| `npm run test:e2e` | Run the Playwright end-to-end test suite |
| `npm run test:e2e:ui` | Open the Playwright interactive test UI |
| `npm run test:e2e:report` | View the HTML test report |

## Production Build

Generate the static production website:

    npm run build

The generated website is written to the `dist/` directory.

Preview the production build:

    npm run preview

## Environment Configuration

The project supports an optional `SITE_URL` environment variable.

`SITE_URL` must be a valid absolute HTTPS URL.

Example for a production deployment:

    $env:SITE_URL = "https://your-domain.example"
    npm run build

Replace the example URL with the actual production domain.

When `SITE_URL` is configured:

- Astro receives the production site URL.
- The sitemap integration is enabled.
- The production `robots.txt` allows crawling and references the generated sitemap index.

Without `SITE_URL`:

- Local development remains available.
- Sitemap integration is not enabled.
- The generated `robots.txt` does not publish a sitemap URL.

## Testing

The project includes seven Playwright end-to-end test files:

| Test file | Coverage |
|---|---|
| `accessibility.spec.ts` | Accessibility checks |
| `interactions.spec.ts` | Interactive functionality |
| `links.spec.ts` | Navigation and links |
| `responsive.spec.ts` | Responsive layouts |
| `runtime-health.spec.ts` | Runtime health |
| `seo.spec.ts` | SEO requirements |
| `site-smoke.spec.ts` | General website functionality |

Run the complete suite:

    npm run test:e2e

Run the interactive test interface:

    npm run test:e2e:ui

Generate and view the HTML report:

    npm run test:e2e:report

### Verified Project Checks

The following results were recorded during project development:

- **Playwright:** 317 passed, 3 skipped, 0 failed (320 total).
- **Astro check:** 0 errors, 0 warnings, 1 hint.
- **Production build:** Successful.
- **npm audit:** 0 reported vulnerabilities.

These are recorded development results, not a guarantee that every future environment or execution will produce identical results.

## Project Structure

    discord-bot-01/
    ├── public/                  # Public static assets
    ├── src/
    │   ├── components/          # Shared Astro components
    │   ├── layouts/             # Page layouts
    │   ├── pages/               # Website routes
    │   ├── scripts/             # Client-side TypeScript
    │   └── styles/              # CSS stylesheets
    ├── tests/
    │   └── e2e/                 # Playwright end-to-end tests
    ├── .gitignore
    ├── astro.config.mjs
    ├── package.json
    ├── package-lock.json
    ├── playwright.config.ts
    └── tsconfig.json

## Website Pages

| Route | Description |
|---|---|
| `/` | Homepage |
| `/features/` | Proposed product features |
| `/commands/` | Illustrative command directory |
| `/docs/` | Conceptual feature documentation |
| `/getting-started/` | Illustrative onboarding guide |
| `/faq/` | Frequently asked questions |
| `/changelog/` | Website concept milestones |
| `/support/` | Support resources and guidance |
| `/privacy/` | Privacy information |
| `/terms/` | Website terms |

## Project Scope and Limitations

This repository is a frontend website concept.

It does not currently provide:

- A working Discord bot.
- Discord API connectivity.
- Discord OAuth or user authentication.
- Bot installation or invitation.
- Live moderation or automation.
- Server configuration or management.
- A backend, database, or ticketing service.
- Operational technical support.

The website's proposed features, command examples, dashboard previews, and onboarding steps are illustrative demonstrations.

## License

No license has been added to this repository. All rights remain with their respective owners. Do not assume that the source code or other project materials are available for reuse or redistribution without permission.
