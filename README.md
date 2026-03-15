# Trello Playwright Automation PoC

This repository contains a **Proof of Concept (PoC)** automation framework using **Playwright with JavaScript** to demonstrate modern QA automation best practices.

The framework showcases:

- UI automation
- API automation
- Hybrid UI + API tests
- Page Object Model
- Data factories
- Test fixtures
- Environment management
- Authentication reuse (storage state)
- Network interception
- Cleanup strategies
- Tag-based execution
- Multi-environment configuration

The test target for this PoC is **Trello**.

---

# Table of Contents

- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Running Tests](#running-tests)
- [Test Types](#test-types)
- [Tagging Strategy](#tagging-strategy)
- [Authentication Strategy](#authentication-strategy)
- [Data Management](#data-management)
- [Cleanup Strategy](#cleanup-strategy)
- [Environment Support](#environment-support)
- [Reporting](#reporting)
- [Framework Best Practices Demonstrated](#framework-best-practices-demonstrated)

---

# Architecture Overview

The framework is organized around three layers of testing:

| Layer | Purpose |
|------|--------|
| **UI Tests** | End-to-end user flows using Playwright browser automation |
| **API Tests** | Backend validation using Playwright's APIRequestContext |
| **Hybrid Tests** | Combine API setup with UI verification |

The goal is to demonstrate how automation frameworks can:

- reduce UI test flakiness
- accelerate test execution
- validate both frontend and backend behavior

---

# Project Structure

```text
trelloPlaywright/
│
├── api/
│   └── trello.client.js
│
├── pages/
│   ├── base.page.js
│   ├── board.page.js
│   ├── home.page.js
│   └── login.page.js
│
├── fixtures/
│   └── test.js
│
├── utils/
│   ├── env.js
│   ├── data.factory.js
│   └── cleanup.registry.js
│
├── tests/
│   ├── ui/
│   │   ├── login.spec.js
│   │   └── board.spec.js
│   │
│   ├── api/
│   │   └── boards.api.spec.js
│   │
│   └── hybrid/
│       └── boards.hybrid.spec.js
│
├── auth/
│   └── user.json
│
├── .env.prod
├── .env.qa
├── .env.staging
│
├── playwright.config.js
└── package.json
```

# Installation

## 1. Clone the repository
```bash
git clone <repository-url>
cd trelloPlaywright
```

## 2. Install dependencies
```bash
npm install
```

## 3. Install Playwright browsers
```bash
npx playwright install
```

# Environment Configuration
The framework supports multiple environments using `.env` files.

### Example environment files:
- `.env.prod`
- `.env.qa`
- `.env.staging`

### Example `.env.prod`:
```plaintext
BASE_URL=https://trello.com
TRELLO_API_URL=https://api.trello.com/1
TRELLO_EMAIL=your_email
TRELLO_PASS=your_password
TRELLO_API_KEY=your_api_key
TRELLO_API_TOKEN=your_api_token
ENV_NAME=prod
```
### Example `.env.qa` (demonstration only):
```plaintext
BASE_URL=https://qa.trello.com
trelAPI_URL=https://api.qa.trello.com/1
trello_EMAIL=qa_user
trello_PASS=qa_pass
trello_API_KEY=qa_key
trello_API_TOKEN=qa_token
env_NAME=qa
```
The environment is selected using:
```bash
test_env=<environment>
```
Example: 
```bash
cross-env TEST_ENV=qa playwright test
```
# Running Tests 
- **Run all tests:** `npm test`
- **Run UI tests:** `npm run test:ui`
- **Run API tests:** `npm run test:api`
- **Run Hybrid tests:** `npm run test:hybrid`
- **Run Smoke tests:** `npm run test:smoke`
- **Run Regression tests:** `npm run test:regression`
- **Run login tests:** `npm run test:auth`

# Running Tests Against Different Environments 
demo example:
```bash
npm run test:ui:qa  # or directly:
cross-env TEST_ENV=qa playwright test \
'tests/ui/board.spec.js'
defaults to QA environment.
```
# Test Types 
## UI Tests 
tests located in: `tests/ui/`  
and simulate real user interactions through the browser.
e.g., `tests/ui/board.spec.js`  
details include board creation, list creation, card creation, and interaction.
## API Tests 
tests located in: `tests/api/`  
and validate backend behavior directly.
e.g., `tests/api/boards.api.spec.js`  
details include board creation, retrieval, list creation, and card interaction.
## Hybrid Tests 
tests located in: `tests/hybrid/`  
and combine API setup with UI verification.
e.g., create a board via API then open it and validate display.
benefits include faster setup, reduced UI dependencies, and improved reliability.
## Tagging Strategy 
tests are tagged for flexible execution:
- a. @ui - UI automation,
- b. @api - API validation,
- c. @hybrid - combined UI + API,
- d. @boards - feature grouping,
- e. @smoke - critical flows,
- f. @regression - full coverage,
- g. @auth - authentication tests.


---

# Authentication Strategy 
The framework uses Playwright storage state to avoid repeated login.

Workflow:
- Runs auth.setup.spec.js
- Saves session in `auth/user.json`
- Reuses session in UI tests.
- Benefits include faster execution, avoiding MFA interruptions.
- Default data location:`utils/data.factory.js`
- Test cleanup strategy involves registering resources in a registry (`utils/cleanup.registry.js`) and removing them after tests to prevent leftovers and keep environments clean.

