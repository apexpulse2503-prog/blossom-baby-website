const fs = require('node:fs');
const { chromium } = require('playwright');

const baseUrl = process.env.QA_BASE_URL || 'http://127.0.0.1:4173';
const chromePath =
  process.env.CHROME_PATH ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const widths = [320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1600, 1920];
const routes = [
  '/en',
  '/en/healthcare',
  '/en/community',
  '/en/advertisers',
  '/en/investors',
  '/en/knowledge',
  '/en/contact',
  '/en/leia',
  '/en/leia/videos',
  '/en/leia/shorts',
  '/en/leia/podcast',
  '/en/leia/articles',
  '/en/ask-leia',
  '/en/about-leia',
  '/en/leia-story',
  '/en/privacy',
  '/en/terms',
  '/en/cookies',
  '/en/gdpr',
  '/en/healthcare-disclaimer',
  '/en/advertising-policy',
  '/en/blog',
  '/en/press',
  '/en/careers',
  '/en/does-not-exist',
];

async function inspectPage(page, path) {
  const consoleErrors = [];
  const failedRequests = [];
  const pageErrors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('requestfailed', (request) => {
    failedRequests.push({ url: request.url(), reason: request.failure()?.errorText });
  });

  const response = await page.goto(`${baseUrl}${path}`, {
    waitUntil: 'networkidle',
    timeout: 30000,
  });
  await page.waitForTimeout(500);
  const audit = await page.evaluate(() => {
    const root = document.documentElement;
    const unnamedButtons = [...document.querySelectorAll('button')].filter((button) => {
      const text = button.textContent?.trim();
      return !text && !button.getAttribute('aria-label') && !button.getAttribute('title');
    }).length;
    const unnamedFields = [...document.querySelectorAll('input,select,textarea')].filter((field) => {
      const labels = field.labels?.length ?? 0;
      return (
        labels === 0 &&
        !field.getAttribute('aria-label') &&
        !field.getAttribute('aria-labelledby') &&
        !field.getAttribute('placeholder')
      );
    }).length;
    const brokenImages = [...document.images]
      .filter((image) => image.complete && image.naturalWidth === 0)
      .map((image) => image.currentSrc || image.src);
    const metadata = {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      hreflang: document.querySelectorAll('link[rel="alternate"][hreflang]').length,
      schemas: document.querySelectorAll('script[type="application/ld+json"]').length,
    };
    const navigation = performance.getEntriesByType('navigation')[0];
    return {
      language: document.documentElement.lang,
      horizontalOverflow: root.scrollWidth - root.clientWidth,
      unnamedButtons,
      unnamedFields,
      brokenImages,
      metadata,
      timing: navigation
        ? {
            domContentLoaded: Math.round(navigation.domContentLoadedEventEnd),
            load: Math.round(navigation.loadEventEnd),
            transferSize: navigation.transferSize,
          }
        : null,
      localOptimizedImageUsed: [...document.images].some((image) =>
        image.currentSrc.includes('/images/optimized/'),
      ),
    };
  });
  return {
    path,
    status: response?.status() ?? null,
    ...audit,
    consoleErrors,
    pageErrors,
    failedRequests,
  };
}

(async () => {
  const browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--disable-gpu', '--no-sandbox'],
  });
  const result = {
    engine: 'Google Chrome',
    routes: [],
    viewports: [],
    forms: [],
    languagePersistence: null,
    generatedAt: new Date().toISOString(),
  };

  const routeContext = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  for (const route of routes) {
    const page = await routeContext.newPage();
    result.routes.push(await inspectPage(page, route));
    await page.close();
  }
  await routeContext.close();

  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: width < 700 ? 900 : 1000 } });
    const page = await context.newPage();
    const inspection = await inspectPage(page, '/en');
    result.viewports.push({ width, overflow: inspection.horizontalOverflow, pageErrors: inspection.pageErrors });
    if ([320, 390, 768, 1024, 1440, 1920].includes(width)) {
      await page.screenshot({
        path: `/private/tmp/task12-${width}.png`,
        fullPage: true,
      });
    }
    await context.close();
  }

  const formContext = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  const contact = await formContext.newPage();
  await contact.goto(`${baseUrl}/en/contact`, { waitUntil: 'networkidle' });
  const contactForm = contact.locator('#contact-form form');
  await contactForm.locator('button[type="submit"]').click();
  result.forms.push({
    form: 'contact-validation',
    invalidFields: await contactForm.locator(':invalid').count(),
  });
  await contactForm.locator('input[name="name"]').fill('QA User');
  await contactForm.locator('input[name="email"]').fill('qa@example.test');
  await contactForm.locator('textarea[name="message"]').fill('Production QA test');
  await contactForm.locator('input[name="consent"]').check();
  await contactForm.locator('button[type="submit"]').click();
  await contactForm.getByRole('status').waitFor({ state: 'visible', timeout: 5000 });
  result.forms.push({
    form: 'contact-submit',
    success: await contactForm.getByRole('status').isVisible().catch(() => false),
  });

  const ask = await formContext.newPage();
  await ask.goto(`${baseUrl}/en/ask-leia`, { waitUntil: 'networkidle' });
  const askForm = ask.locator('textarea[name="question"]').locator('xpath=ancestor::form');
  await askForm.locator('textarea[name="question"]').fill('What can Leia help with?');
  await askForm.locator('button[type="submit"]').click();
  await ask.waitForTimeout(100);
  result.forms.push({
    form: 'ask-leia-submit',
    success: await askForm.locator('p.text-text-secondary').isVisible().catch(() => false),
  });

  const home = await formContext.newPage();
  await home.goto(`${baseUrl}/en`, { waitUntil: 'networkidle' });
  const early = home.locator('#family-early-access');
  await early.locator('input[type="email"]').fill('qa@example.test');
  await early.locator('button[type="button"]').last().click();
  await early.locator('select').selectOption('PL');
  await early.locator('button[type="button"]').last().click();
  await early.locator('select').selectOption('en');
  await early.locator('button[type="button"]').last().click();
  await early.locator('select').selectOption('planning');
  await early.locator('button[type="button"]').last().click();
  await early.locator('input[type="checkbox"]').check();
  await early.locator('button[type="submit"]').click();
  await early.waitFor({ state: 'detached', timeout: 5000 });
  result.forms.push({
    form: 'early-access-submit',
    success: await home.locator('#family-early-access').count() === 0,
  });

  const languageContext = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  await languageContext.addInitScript(() => {
    localStorage.setItem('blossom-baby-locale', 'ua');
  });
  const language = await languageContext.newPage();
  await language.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await language.waitForTimeout(500);
  result.languagePersistence = {
    url: language.url(),
    lang: await language.locator('html').getAttribute('lang'),
  };
  await languageContext.close();
  await formContext.close();

  await browser.close();
  fs.writeFileSync('TASK_12_BROWSER_QA.json', JSON.stringify(result, null, 2));
  console.log(JSON.stringify({
    routes: result.routes.length,
    routeFailures: result.routes.filter((route) =>
      route.consoleErrors.length ||
      route.pageErrors.length ||
      route.failedRequests.length ||
      route.brokenImages.length ||
      route.horizontalOverflow ||
      route.unnamedFields ||
      route.unnamedButtons
    ).length,
    responsiveWidths: result.viewports.length,
    responsiveFailures: result.viewports.filter((item) => item.overflow).length,
    forms: result.forms,
    languagePersistence: result.languagePersistence,
  }, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
