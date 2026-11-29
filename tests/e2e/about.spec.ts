/**
 * V07.5 (audit F-22): Ich › Einstellungen › Datenschutz and Lizenzen. Both pages open from the
 * settings, name the voluntary date of birth and the license texts, and lead back to the settings,
 * without a single request leaving the device.
 */
import { expect, test } from '@playwright/test';
import licenses from '../../src/features/profile/licenses.json' with { type: 'json' };
import { completeOnboarding, guard, screens, ui } from './helpers.ts';

test('privacy and licenses open from the settings and lead back there (F-22)', async ({ page }, info) => {
  const problems = guard(page);
  const t = ui(info);
  const s = screens(info);
  await completeOnboarding(page, t);
  await page.goto('./#/me/settings');

  // Privacy in detail: the seven parts, the date of birth among them.
  await page.getByRole('button', { name: new RegExp(s.privacy.row) }).click();
  await expect(page.getByRole('heading', { level: 1, name: s.privacy.title })).toBeVisible();
  for (const title of [s.privacy.storedTitle, s.privacy.whereTitle, s.privacy.birthTitle, s.privacy.shareTitle, s.privacy.backupTitle, s.privacy.reminderTitle, s.privacy.deleteTitle]) {
    await expect(page.getByRole('heading', { level: 2, name: title })).toBeVisible();
  }
  await expect(page.getByText(s.privacy.birth)).toBeVisible();
  await page.getByRole('button', { name: t.common.back }).click();
  await expect(page).toHaveURL(/#\/me\/settings$/);

  // Licenses: every web package is listed; its license text opens on demand.
  await page.getByRole('button', { name: new RegExp(s.licenses.row) }).click();
  await expect(page.getByRole('heading', { level: 1, name: s.licenses.title })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: s.licenses.fontsTitle })).toBeVisible();
  const react = licenses.web.find((p) => p.name === 'react');
  expect(react?.text).toBeTruthy();
  const entry = page.locator('details', { has: page.locator('.about__name', { hasText: /^react$/ }) });
  await expect(entry.locator('pre')).toBeHidden();
  await entry.locator('summary').click();
  await expect(entry.locator('pre')).toContainText('MIT License');
  await page.getByRole('button', { name: t.common.back }).click();
  await expect(page).toHaveURL(/#\/me\/settings$/);

  expect(problems).toEqual([]);
});
