import { type Page, expect } from '@playwright/test';

const LOGIN_URL =
  'https://konto.siseveeb.voco.ee/?redirect_uri=https://siseveeb.voco.ee';

export async function login(page: Page) {
  const username = process.env.SISEVEEB_USER;
  const password = process.env.SISEVEEB_PASS;

  if (!username || !password) {
    throw new Error(
      'Missing SISEVEEB_USER or SISEVEEB_PASS environment variables for login.',
    );
  }

  await page.goto(LOGIN_URL);

  await page.locator('#Kasutajatunnus_id').fill(username);
  await page.locator('#Parool_id').fill(password);

  await page.getByRole('button', { name: 'Sisene' }).click();

  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/siseveeb\.voco\.ee/);
}

export async function loginWithInvalidPassword(page: Page, wrongPassword: string) {
  const username = process.env.SISEVEEB_USER;

  if (!username) {
    throw new Error(
      'Missing SISEVEEB_USER environment variable for invalid login test.',
    );
  }

  await page.goto(LOGIN_URL);

  await page.locator('#Kasutajatunnus_id').fill(username);
  await page.locator('#Parool_id').fill(wrongPassword);

  await page.getByRole('button', { name: 'Sisene' }).click();
}

