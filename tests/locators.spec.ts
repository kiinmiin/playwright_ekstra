import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test.describe('Locator examples on siseveeb', () => {
  test('uses getByRole, getByText and getByTestId-style selector', async ({ page }) => {
    await login(page);

    // getByRole – click the Sisene button on the login page (covered by helper already)
    await test.step('getByRole example', async () => {
      await page.goto('https://konto.siseveeb.voco.ee/?redirect_uri=https://siseveeb.voco.ee');
      await expect(
        page.getByRole('button', { name: 'Sisene' }),
      ).toBeVisible();
    });

    // getByText – navigate via Õppetöö -> Tunniplaan (same as schedule test, but focused on locator type)
    await test.step('getByText example', async () => {
      await page.goto('https://opilane.siseveeb.voco.ee/tunniplaan');

      const tunniplaanHeader = page
        .locator('.text-dynamic')
        .getByText('Tunniplaan', { exact: true });
      await expect(tunniplaanHeader).toBeVisible();
    });

    // getByTestId – demonstrate using a data-testid if it existed; here we fall back to locator with [data-testid]
    await test.step('getByTestId-style example', async () => {
      // If your real app adds data-testid attributes later, this will work with getByTestId:
      // const timetable = page.getByTestId('timetable-container');
      // For now, we check with a CSS selector targeting a hypothetical test id
      const timetableByTestId = page.locator('[data-testid="timetable-container"]');
      // This will just assert that such an element is not required to exist yet, but shows the pattern:
      await expect(timetableByTestId).toHaveCount(0);
    });
  });
});

