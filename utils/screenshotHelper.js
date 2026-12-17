const fs = require('fs');
const path = require('path');

class ScreenshotHelper {

    static async captureFailure(page, testInfo) {

        const folder = path.join(
            process.cwd(),
            'screenshots',
            'failed'
        );

        fs.mkdirSync(folder, { recursive: true });

        const safeName = testInfo.title
            .replace(/[^a-zA-Z0-9]/g, '_')
            .slice(0, 80);

        const filename =
            `${safeName}_${testInfo.workerIndex}_${testInfo.retry}_${Date.now()}.png`;

        const screenshotPath = path.join(folder, filename);

        await page.screenshot({
            path: screenshotPath,
            fullPage: true
        });

        // Attach screenshot to Playwright/Allure reports
        await testInfo.attach('Failure Screenshot', {
            path: screenshotPath,
            contentType: 'image/png'
        });

        return screenshotPath;
    }
}

module.exports = ScreenshotHelper;