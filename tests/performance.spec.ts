import { test } from '@playwright/test';
import { login } from './helpers/auth';

test.describe('Performance measurements on siseveeb', () => {
  test('measures tunniplaan page load time with performance.now()', async ({ page }) => {
    await login(page);

    const duration = await page.evaluate(async () => {
      const start = performance.now();
      await fetch('https://opilane.siseveeb.voco.ee/tunniplaan', {
        credentials: 'include',
      });
      const end = performance.now();
      return end - start;
    });

    console.log(`Tunniplaan lehe laadimisaeg (ligikaudne): ${duration.toFixed(2)} ms`);
  });
});

