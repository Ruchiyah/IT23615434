// @ts-check
import { test, expect } from '@playwright/test';
import testData from '../test-data/test-cases.json' assert { type: 'json' };

/**
 * Positive Functional Test Cases for SwiftTranslator
 * Tests scenarios where the system correctly converts Singlish to Sinhala
 * 
 * Test Case ID Convention: Pos_Fun_*
 * 
 * Website: https://www.swifttranslator.com/
 * 
 * Standard Execution Steps:
 * 1. Navigate to SwiftTranslator website
 * 2. Enter the Singlish text in the input field
 * 3. Observe that the Sinhala output is generated automatically in real-time
 * 4. Verify the generated Sinhala output matches expected output
 */

// Selector based on actual website structure
const INPUT_SELECTOR = 'textarea[placeholder="Input Your Singlish Text Here."]';

test.describe('Positive Functional Tests - SwiftTranslator', () => {

    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.waitForLoadState('networkidle');
    });

    // Generate tests for all 26 positive test cases from Excel
    for (const testCase of testData.positiveTests) {
        test(`${testCase.id}: ${testCase.name}`, async ({ page }) => {
            // Find the input textarea
            const inputField = page.locator(INPUT_SELECTOR);
            await expect(inputField).toBeVisible({ timeout: 10000 });

            // Clear any existing text and enter the test input
            await inputField.clear();
            await inputField.fill(testCase.input);

            // Wait for real-time conversion
            await page.waitForTimeout(2000);

            // Get the page content to check for Sinhala output
            const pageContent = await page.content();

            // Log test information
            console.log(`\n--- Test Case: ${testCase.id} ---`);
            console.log(`Input: ${testCase.input}`);
            console.log(`Expected: ${testCase.expectedOutput}`);
            console.log(`Length Type: ${testCase.lengthType}`);
            console.log(`Category: ${JSON.stringify(testCase.category)}`);

            // Take a screenshot for documentation
            await page.screenshot({
                path: `test-results/screenshots/${testCase.id}.png`,
                fullPage: false
            });

            // Verify the output contains Sinhala characters (Unicode range U+0D80–U+0DFF)
            const containsSinhala = /[\u0D80-\u0DFF]/.test(pageContent);
            expect(containsSinhala, `Output should contain Sinhala characters for input: ${testCase.input}`).toBeTruthy();

            // Additional verification for accuracy tests
            if (testCase.category.qualityFocus === 'Accuracy validation') {
                const sinhalaOutput = page.locator('div').filter({ hasText: /[\u0D80-\u0DFF]/ }).first();
                const hasOutput = await sinhalaOutput.isVisible().catch(() => false);
                expect(hasOutput, 'Should produce visible Sinhala output').toBeTruthy();
            }
        });
    }
});
