import { expect, test } from '@playwright/test';

test('single PrintMix entry point opens presentations and exposes teacher test tools', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Create tests, worksheets and presentations' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'New presentation' })).toBeEnabled();

  const chooserPromise = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Open presentation' }).click();
  await chooserPromise;

  await page.getByRole('button', { name: 'Recent files' }).click();
  await expect(page.getByRole('dialog', { name: 'Recent files' })).toBeVisible();
  await expect(page.getByText("No recent decks yet. Open a .pptx and it'll appear here.")).toBeVisible();

  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'New presentation' }).click();
  await expect(page).toHaveURL(/#editor$/);
  await expect(page.locator('.cs-titlebar')).toBeVisible();

  await page.getByRole('button', { name: 'Test Tools' }).click();
  await expect(page.getByRole('menu', { name: 'PrintMix Test Tools' })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: 'Multiple-choice checkboxes' })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: 'Student labels' })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: 'Answer lines' })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: /MixValues/ })).toBeVisible();
  await page.getByRole('menuitem', { name: 'Multiple-choice checkboxes' }).click();
  await expect(page.getByRole('menu', { name: 'PrintMix Test Tools' })).toHaveCount(0);
});
