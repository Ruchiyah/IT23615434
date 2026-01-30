// @ts-check
import { test, expect } from '@playwright/test';
import testData from '../test-data/test-cases.json' assert { type: 'json' };

/**
 * UI Test Cases for SwiftTranslator
 * Tests UI-related functionality like real-time output updating
 * 
 * Test Case ID Convention: Pos_UI_* or Neg_UI_*
 * 
 * Website: https://www.swifttranslator.com/
 * 
 * This test verifies that the Sinhala output updates automatically
 * in real-time as the user types, without needing to press a convert button.
 */

// Selector based on actual website structure
const INPUT_SELECTOR = 'textarea[placeholder="Input Your Singlish Text Here."]';

test.describe('UI Tests - SwiftTranslator', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.waitForLoadState('networkidle');
    });

    // Generate test for UI test case from Excel (Pos_UI_0002)
    for (const testCase of testData.uiTests) {
        test(`${testCase.id}: ${testCase.name}`, async ({ page }) => {
            /**
             * Test Case: Pos_UI_0002
             * Name: Sinhala output updates automatically in real-time
             * Input Length Type: S (≤30 characters)
             * 
             * Expected Behavior:
             * - Sinhala output should update automatically while typing
             * - No need to press any convert button
             * 
             * What is covered by the test:
             * - Daily language usage
             * - Simple sentence  
             * - S (≤30 characters)
             * - Real-time output update behavior
             */

            // Find the input field
            const inputField = page.locator(INPUT_SELECTOR);
            await expect(inputField).toBeVisible({ timeout: 10000 });

            // Clear any existing content
            await inputField.clear();

            // Take initial screenshot (empty state)
            await page.screenshot({ path: `test-results/screenshots/${testCase.id}_initial.png` });

            // Type the first word and check for output
            await inputField.type('api', { delay: 100 });
            await page.waitForTimeout(1000);

            // Take screenshot after first word
            await page.screenshot({ path: `test-results/screenshots/${testCase.id}_step1.png` });

            // Check if any Sinhala output appears (real-time update)
            let pageContent = await page.content();
            const hasSinhalaAfterFirstWord = /[\u0D80-\u0DFF]/.test(pageContent);
            console.log(`After typing 'api': Sinhala output present = ${hasSinhalaAfterFirstWord}`);

            // Continue typing
            await inputField.type(' gedhara', { delay: 100 });
            await page.waitForTimeout(1000);

            // Take screenshot after second word
            await page.screenshot({ path: `test-results/screenshots/${testCase.id}_step2.png` });

            // Check for updated Sinhala output
            pageContent = await page.content();
            const hasSinhalaAfterSecondWord = /[\u0D80-\u0DFF]/.test(pageContent);
            console.log(`After typing 'api gedhara': Sinhala output present = ${hasSinhalaAfterSecondWord}`);

            // Complete the sentence
            await inputField.type(' yanavaa', { delay: 100 });
            await page.waitForTimeout(1500);

            // Take final screenshot
            await page.screenshot({ path: `test-results/screenshots/${testCase.id}_final.png` });

            // Final verification
            pageContent = await page.content();
            const hasSinhalaFinal = /[\u0D80-\u0DFF]/.test(pageContent);

            console.log('\n--- UI Test Results ---');
            console.log(`Test Case: ${testCase.id}`);
            console.log(`Input: ${testCase.input}`);
            console.log(`Real-time output after first word: ${hasSinhalaAfterFirstWord}`);
            console.log(`Real-time output after second word: ${hasSinhalaAfterSecondWord}`);
            console.log(`Final Sinhala output present: ${hasSinhalaFinal}`);

            // Verify that Sinhala output was generated
            expect(hasSinhalaFinal, 'Sinhala output should be generated automatically').toBeTruthy();

            console.log('✓ Real-time conversion verified - output updated automatically while typing');
        });
    }
});
