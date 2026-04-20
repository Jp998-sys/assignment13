const { test, expect } = require('@playwright/test');

test('register with valid data', async ({ page }) => {
  const unique = Date.now();
  const username = `testuser${unique}`;
  const email = `user${unique}@example.com`;

  await page.goto('/register-page');

  await page.fill('#username', username);
  await page.fill('#email', email);
  await page.fill('#password', 'password123');
  await page.fill('#confirm-password', 'password123');
  await page.click('button[type="submit"]');

  await expect(page.locator('#success-message')).toContainText('Registration successful');
});

test('register with short password shows error', async ({ page }) => {
  const unique = Date.now();
  const username = `shortuser${unique}`;
  const email = `short${unique}@example.com`;

  await page.goto('/register-page');

  await page.fill('#username', username);
  await page.fill('#email', email);
  await page.fill('#password', '123');
  await page.fill('#confirm-password', '123');
  await page.click('button[type="submit"]');

  await expect(page.locator('#error-message')).toContainText('Password must be at least 8 characters');
});

test('login with correct credentials redirects to dashboard', async ({ page }) => {
  const unique = Date.now();
  const username = `loginuser${unique}`;
  const email = `login${unique}@example.com`;

  await page.goto('/register-page');
  await page.fill('#username', username);
  await page.fill('#email', email);
  await page.fill('#password', 'password123');
  await page.fill('#confirm-password', 'password123');
  await page.click('button[type="submit"]');

  await expect(page.locator('#success-message')).toContainText('Registration successful');

  await page.goto('/login-page');
  await page.fill('#email', email);
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');

  await page.waitForURL('**/dashboard', { timeout: 10000 });
  await expect(page.locator('h1')).toContainText('Dashboard');
});

test('login with wrong password shows error', async ({ page }) => {
  const unique = Date.now();
  const username = `wronguser${unique}`;
  const email = `wrong${unique}@example.com`;

  await page.goto('/register-page');
  await page.fill('#username', username);
  await page.fill('#email', email);
  await page.fill('#password', 'password123');
  await page.fill('#confirm-password', 'password123');
  await page.click('button[type="submit"]');

  await expect(page.locator('#success-message')).toContainText('Registration successful');

  await page.goto('/login-page');
  await page.fill('#email', email);
  await page.fill('#password', 'wrongpass999');
  await page.click('button[type="submit"]');

  await expect(page.locator('#error-message')).toContainText('Invalid email or password');
});