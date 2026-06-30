# BDD Playwright Automation Framework

An end-to-end **BDD test automation framework** built with **Playwright**, **Cucumber.js**, and **TypeScript**, demonstrating both **UI test automation** (Page Object Model) and **API testing** in a single, CI-ready project.

This framework was built to showcase practical, real-world QA automation skills: Gherkin/BDD, POM design, API validation, Allure reporting, and CI/CD integration with GitHub Actions.

## Tech Stack

| Layer            | Tool / Library                     |
|-------------------|-------------------------------------|
| BDD Framework     | Cucumber.js (`@cucumber/cucumber`) |
| UI Automation     | Playwright                         |
| Language          | TypeScript                         |
| API Testing       | Axios                              |
| Assertions        | Chai                                |
| Design Pattern    | Page Object Model (POM)            |
| Reporting         | Allure (`allure-cucumberjs`)       |
| CI/CD             | GitHub Actions                     |

## What It Tests

- **UI Suite** — [SauceDemo](https://www.saucedemo.com/), a public e-commerce demo app:
  - Login (valid & invalid credentials, scenario outlines with examples tables)
  - Add to cart & checkout flow (single and multiple products)
- **API Suite** — [reqres.in](https://reqres.in), a public REST test API:
  - GET (list + single resource, including a 404 negative case)
  - POST (create user)
  - PUT (update user)
  - DELETE (remove user)

## Project Structure

```
bdd-playwright-automation-framework/
├── features/                  # Gherkin feature files (business-readable scenarios)
│   ├── ui/
│   │   ├── login.feature
│   │   └── cart_checkout.feature
│   └── api/
│       └── users_api.feature
├── src/
│   ├── pages/                 # Page Object Model classes
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPage.ts
│   ├── steps/                 # Step definitions binding Gherkin to code
│   │   ├── login.steps.ts
│   │   ├── cart_checkout.steps.ts
│   │   └── users_api.steps.ts
│   └── support/
│       ├── world.ts            # Custom Cucumber World (shared scenario state)
│       ├── hooks.ts            # Before/After hooks, browser lifecycle
│       └── api-client.ts        # Axios wrapper for API steps
├── .github/workflows/ci.yml    # GitHub Actions CI pipeline
├── cucumber.json                # Cucumber.js configuration
├── tsconfig.json
├── package.json
└── .env.example
```

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright's browser binaries
npm run install:browsers

# 3. Copy environment variables
cp .env.example .env
```

## Running Tests

```bash
# Run the full suite (UI + API)
npm test

# Run only UI tests
npm run test:ui

# Run only API tests
npm run test:api

# Run only @smoke-tagged scenarios
npm run test:smoke

# Validate that every Gherkin step has a matching step definition
# (does not launch a browser or hit the network)
npm run test:dry
```

## Viewing the Allure Report

```bash
npm run report:generate
npm run report:open
```

This generates an interactive HTML report with pass/fail breakdowns, step-by-step timelines, and attached screenshots for any failed UI scenario.

## CI/CD

The included GitHub Actions workflow (`.github/workflows/ci.yml`) runs the full suite — API tests, then UI tests in headless mode — on every push and pull request to `main`, and uploads the Allure report as a build artifact.

## Design Notes

- **Why a custom World class?** It gives every step definition typed access to the current Playwright `page`, the active page objects, and the API client/response — without relying on global variables.
- **Why tag-based hooks?** `@ui` scenarios get a fresh, isolated browser context per scenario; `@api` scenarios skip browser setup entirely, keeping the API suite fast.
- **Why POM?** Locators live in one place per page. If SauceDemo changes a selector, only one file needs updating — every scenario using that page keeps working.

## Adding a New Test

1. Write the scenario in a `.feature` file using Gherkin (`Given/When/Then`).
2. Run `npm run test:dry` — Cucumber will tell you exactly which step definitions are missing.
3. Implement the missing steps in `src/steps/`, reusing or extending a page object in `src/pages/` if it's a UI step.

---

*Built by Muhammad Hamza as a demonstration of BDD test automation, API validation, and CI/CD practices for SQA roles.*
