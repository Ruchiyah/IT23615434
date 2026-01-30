# SwiftTranslator Test Automation

Automated tests for [SwiftTranslator](https://www.swifttranslator.com/) - Singlish to Sinhala converter.

---

## Installation

### Prerequisites
- Node.js (v18 or higher)

### Install Dependencies

```bash
npm install
```

### Install Playwright Browser

```bash
npx playwright install chromium
```

---

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests with Visible Browser

```bash
npm run test:headed
```

### Run Tests in Interactive UI Mode

```bash
npm run test:ui
```

### Run Specific Test Files

```bash
# Positive tests only
npm run test:positive

# Negative tests only
npm run test:negative

# UI tests only
npm run test:ui-tests
```

### View Test Report

```bash
npm run report
```

---

**Assignment:** IT3040 - ITPM Assignment 1  
**Student ID:** IT23615434
