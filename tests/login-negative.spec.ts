import { test, expect } from '@playwright/test';
import { loginWithInvalidPassword } from './helpers/auth';

test.describe('Invalid login', () => {
  test('shows an error message when password is wrong', async ({ page }) => {
    await loginWithInvalidPassword(page, 'totally-wrong-password-123');

    const error = page.getByText(/vale kasutajanimi või parool/i);

    await expect(error).toBeVisible();

    await expect(page).toHaveURL(/konto\.siseveeb\.voco\.ee/);
  });
});

