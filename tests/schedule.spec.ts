import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test.describe('My timetable', () => {
  test('can open my timetable and take a screenshot', async ({ page }) => {
    await login(page);

    await page.locator('#apppilt').getByText('Õppetöö', { exact: true }).click();
    await page.locator('#apppilt').getByText('Tunniplaan', { exact: true }).click();

    await expect(page).toHaveURL(/opilane\.siseveeb\.voco\.ee\/tunniplaan/);
    await expect(
      page.locator('.text-dynamic', { hasText: 'Tunniplaan' }),
    ).toBeVisible();

    await page.screenshot({
      path: 'screenshots/my-timetable.png',
      fullPage: true,
    });
  });
});

test('Õpetaja tunniplaanid (mitu õpetajat, test.each lähenemine)', async ({
  page,
}) => {
  await login(page);

  await page.goto('https://siseveeb.voco.ee/');
  await page.waitForLoadState('networkidle');

  await page.locator("a[href='https://siseveeb.voco.ee/kutseope']").click();
  await page.waitForLoadState('networkidle');

  const teachers = ['Valvas, Aly', 'Vaabel, Maret', 'Frolov, Max'];

  for (const teacher of teachers) {
    await test.step(`Leian tunniplaani õpetajale ${teacher}`, async () => {
      await page.locator('#opetaja_chosen').click();

      await page
        .locator('.chosen-results li', { hasText: teacher })
        .click();

      await page.waitForLoadState('networkidle');

      const safeName = teacher.replace(/[\s,]/g, '_');

      await page.screenshot({
        path: `screenshots/teacher-${safeName}.png`,
        fullPage: true,
      });
    });
  }
});

