# Enterprise Playwright Cucumber BDD Automation Framework

A production-ready, scalable, and maintainable end-to-end Test Automation Framework built with **Playwright**, **Cucumber.js (BDD)**, and **TypeScript**.

---

## 🌟 Framework Highlights & Architecture

- **Page Object Model (POM)**: Complete separation of page locators, actions, and test assertions with an extensible `BasePage`.
- **BDD with Gherkin**: Clean business-readable feature files written in Gherkin syntax (`Given`, `When`, `Then`, `And`, `Scenario Outline`, `Examples`).
- **Custom World (`CustomWorld`)**: Strongly-typed Cucumber World providing shared access to Playwright `Browser`, `BrowserContext`, `Page`, logger, and Page Object instances.
- **Enterprise Lifecycle Hooks (`hooks.ts`)**:
  - Auto-manages browser context & page lifecycle per scenario.
  - Automatic full-page screenshot capture on test failure.
  - Playwright Trace generation on failure (`reports/traces/*.zip`) viewable via `npx playwright show-trace`.
  - Video recording support (`recordVideo`).
- **Multi-Browser & Cross-Platform**: Supports Chromium, Firefox, and WebKit (Safari engine) out-of-the-box.
- **Parallel & Tag-Based Execution**: Configurable parallel execution via Cucumber profiles (`default`, `smoke`, `regression`).
- **Centralized Environment Configuration**: Strongly typed configuration (`.env` + `environment.ts`) for timeouts, base URLs, headless flags, and logging.
- **Structured Logging**: Integrated `Winston` logger outputting formatted, timestamped logs to console and `logs/execution.log`.
- **Rich Enterprise Reporting**: Integrates `multiple-cucumber-html-reporter` and default Cucumber HTML reporting with metadata, platform details, duration, and embedded failure screenshots.
- **CI/CD Ready**: Pre-configured GitHub Actions workflow (`.github/workflows/e2e-tests.yml`).

---

## 📁 Project Directory Structure

```text
.
├── .github/
│   └── workflows/
│       └── e2e-tests.yml        # CI/CD GitHub Actions workflow
├── src/
│   ├── config/
│   │   └── environment.ts       # Typed config loader reading from .env
│   ├── features/
│   │   ├── login.feature        # Authentication BDD feature file & outlines
│   │   └── products.feature     # Catalog & cart BDD feature file
│   ├── pages/
│   │   ├── base.page.ts         # Base Page Object with reusable Playwright wrappers
│   │   ├── login.page.ts        # Login Page elements and actions
│   │   └── products.page.ts     # Products Catalog Page elements and actions
│   ├── step-definitions/
│   │   ├── login.steps.ts       # Cucumber step bindings for login scenarios
│   │   └── products.steps.ts    # Cucumber step bindings for catalog scenarios
│   ├── support/
│   │   ├── browser-manager.ts   # Multi-browser launcher (Chromium, Firefox, WebKit)
│   │   ├── custom-world.ts      # Custom Cucumber World holding context & page objects
│   │   ├── hooks.ts             # Before, After, AfterStep lifecycle hooks & failure capture
│   │   └── logger.ts            # Winston logger setup (console + rotating file)
│   └── utils/
│       ├── report-generator.js  # HTML Report generator (Multiple Cucumber HTML Reporter)
│       └── test-data.ts         # Centralized test credentials and mock data
├── .env                         # Local environment variables
├── .env.example                 # Template for environment configuration
├── .gitignore                   # Standard git ignore definitions
├── cucumber.js                  # Cucumber profiles (default, smoke, regression)
├── package.json                 # Project scripts and dependencies
├── tsconfig.json                # TypeScript compiler configuration
└── README.md                    # Documentation
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher

### 2. Installation
Install the project dependencies and Playwright browser binaries:

```bash
# Install npm dependencies
npm install

# Install Playwright browser engines (Chromium, Firefox, WebKit)
npx playwright install --with-deps
```

---

## ⚙️ Configuration (`.env`)

You can customize runtime behavior by editing the `.env` file:

```env
# Application Under Test
BASE_URL=https://www.saucedemo.com

# Browser to execute tests against (chromium | firefox | webkit)
BROWSER=chromium
HEADLESS=true
SLOW_MO=0

# Viewport
VIEWPORT_WIDTH=1920
VIEWPORT_HEIGHT=1080

# Timeouts in milliseconds
DEFAULT_TIMEOUT=30000

# Artifacts
RECORD_VIDEO=off
RECORD_TRACE=retain-on-failure
TAKE_SCREENSHOT=on-failure

# Logging level (debug | info | warn | error)
LOG_LEVEL=info
```

---

## 🧪 Executing Tests

### Run Default Test Suite (Headless Chromium)
```bash
npm test
```

### Run Tests in Headed Mode (Watch Execution)
```bash
npm run test:headed
```

### Run by Cucumber Tags
```bash
# Run only Smoke tests (@smoke)
npm run test:smoke

# Run only Regression tests (@regression)
npm run test:regression

# Pass a tag expression at runtime (PowerShell)
$env:TAGS='@amazon'
npm test

# Override the tag expression used by a profile
$env:TAGS='@smoke or @regression'
npm run test:regression
```

The `TAGS` environment variable accepts any Cucumber tag expression. If it is unset, the default run executes all scenarios, while the smoke and regression profiles keep their respective default tags.

### Run on Specific Browsers
```bash
# Run on Firefox
npm run test:firefox

# Run on WebKit (Safari engine)
npm run test:webkit
```

### Run in Parallel
```bash
npm run test:parallel
```

### Clean Test Artifacts
```bash
npm run clean
```

---

## 🐳 Running with Docker

You can build and execute the entire test suite inside an isolated Docker container without needing local browser or toolchain configurations.

### 1. Build the Docker Image
```bash
docker build -t playwright-cucumber-bdd .
```

### 2. Run Tests in Docker
Map the local `reports/` and `logs/` folders so you can inspect reports generated inside the container:

```bash
docker run --rm \
  -v "${PWD}/reports:/app/reports" \
  -v "${PWD}/logs:/app/logs" \
  playwright-cucumber-bdd
```

### 3. Run Specific Scenarios via Docker
```bash
# Run Smoke tests
docker run --rm -v "${PWD}/reports:/app/reports" playwright-cucumber-bdd npm run test:smoke

# Run Amazon test case
docker run --rm -v "${PWD}/reports:/app/reports" playwright-cucumber-bdd npm run test:amazon
```

### 4. Using Docker Compose
Alternatively, run everything with one command via Docker Compose:

```bash
# Build and run default test suite
docker compose up --build

# Run a specific npm script
docker compose run --rm e2e-tests npm run test:amazon
```

---

## 📊 Test Reports & Debugging

After test execution, the reports are automatically generated under the `reports/` folder:

1. **Rich HTML Report**:
   - Location: `reports/html-report/index.html`
   - Open in any web browser to see scenario breakdown, execution metrics, and embedded screenshots.
2. **Cucumber Default Report**:
   - Location: `reports/cucumber-report.html`
3. **Execution Logs**:
   - Location: `logs/execution.log`
4. **Playwright Traces (on failure)**:
   - Location: `reports/traces/<scenario-name>.zip`
   - Inspect traces using Playwright's trace viewer:
     ```bash
     npx playwright show-trace reports/traces/<scenario-name>.zip
     ```

---

## 🧩 How to Add a New Test Case

### 1. Write the Feature File
Add a `.feature` file inside `src/features/` using Gherkin syntax:
```gherkin
@checkout
Feature: Order Checkout
  Scenario: Customer completes a purchase
    Given the user is logged into the application
    When the user adds items to cart and proceeds to checkout
    Then the order confirmation message should be shown
```

### 2. Create the Page Object
Create a new page class in `src/pages/checkout.page.ts` extending `BasePage`:
```typescript
import { BasePage } from './base.page';

export class CheckoutPage extends BasePage {
  private readonly finishButton = this.page.locator('[data-test="finish"]');

  public async completeOrder(): Promise<void> {
    await this.click(this.finishButton);
  }
}
```

### 3. Register in `CustomWorld`
Add the new page to `src/support/custom-world.ts` to make it accessible across steps.

### 4. Implement Step Definitions
Add the step matching logic in `src/step-definitions/checkout.steps.ts`:
```typescript
import { When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/custom-world';

When('the user adds items to cart and proceeds to checkout', async function (this: CustomWorld) {
  await this.checkoutPage?.completeOrder();
});
```

---

## 🛡️ Best Practices Followed

1. **Strict Type Safety**: All step definitions and helper functions leverage TypeScript interfaces and classes.
2. **Resilient Locators**: Prefers user-facing or data attributes (`data-test`, role, text) over fragile CSS/XPath selectors.
3. **Auto-Waiting**: Leverages Playwright's native auto-waiting mechanisms before clicking, typing, or asserting.
4. **Clean Scenario State**: Each scenario executes in an isolated browser context, avoiding state leakage between tests.
5. **Traceability**: Every action is logged with `Winston` for immediate troubleshooting during test runs.
