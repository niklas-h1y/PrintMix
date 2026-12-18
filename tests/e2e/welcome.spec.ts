import { expect, test } from '@playwright/test';

test('application picker routes into Slides and preserves presentation actions', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'What would you like to create?' })).toBeVisible();
  await expect(page.getByRole('button', { name: /PrintMix Writer/ })).toBeDisabled();
  await expect(page.getByRole('button', { name: /PrintMix Sheets/ })).toBeDisabled();
  await expect(page.getByRole('button', { name: /PrintMix Slides/ })).toBeEnabled();

  await page.getByRole('button', { name: /PrintMix Slides/ }).click();
  await expect(page.getByRole('heading', { name: 'PrintMix Slides' })).toBeVisible();

  const chooserPromise = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Open presentation' }).click();
  await chooserPromise;

  await page.getByRole('button', { name: 'Recent presentations' }).click();
  await expect(page.getByRole('dialog', { name: 'Recent files' })).toBeVisible();
  await expect(page.getByText("No recent decks yet. Open a .pptx and it'll appear here.")).toBeVisible();

  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'New presentation' }).click();
  await expect(page).toHaveURL(/#editor$/);
  await expect(page.locator('.cs-titlebar')).toBeVisible();
});
