import { expect, test } from "@playwright/test";
import { siteProfile } from "../src/config/site-profile";

for (const prefix of ["", "/en"]) {
  for (const width of [390, 1440]) {
    test(`discovers projects and checks contacts in ${prefix || "es"} at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 844 });
      const external: string[] = [];
      page.on("request", (request) => {
        if (/instagram\.com|ig\.me/.test(request.url()))
          external.push(request.url());
      });
      await page.goto(prefix || "/");
      const section = page.locator("#experience + #personal-projects");
      await expect(section.getByRole("heading", { level: 2 })).toHaveText(
        prefix ? "Personal projects" : "Proyectos personales",
      );
      await expect(
        page.locator(`a[href="${siteProfile.social.instagram.href}"]`).first(),
      ).toBeAttached();
      for (const slug of ["betooxxdev", "betooxxmma"]) {
        const path = `${prefix}/${slug}`;
        const link = section.locator(`a[href="${path}"]`);
        await link.focus();
        await expect(link).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL((url) => url.pathname === path);
        const response = await page.reload();
        expect(response?.status()).toBe(200);
        await expect(page.locator("html")).toHaveAttribute(
          "lang",
          prefix ? "en" : "es",
        );
        const main = page.locator("main");
        const dev = slug === "betooxxdev";
        await expect(main.locator("h1")).toHaveText(
          dev ? "Betooxx Dev" : "Betooxx MMA",
        );
        await expect(
          main.getByRole("link", { name: `Instagram · @${slug}` }),
        ).toHaveAttribute("href", `https://www.instagram.com/${slug}/`);
        await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
          "href",
          new RegExp(`${path}$`),
        );
        await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
          "content",
          new RegExp(`/channels/${dev ? "dev" : "mma"}.png$`),
        );
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        if (dev) {
          await expect(main.locator('a[href*="/p/"]')).toHaveCount(0);
          await expect(
            main.getByRole("link", {
              name: prefix ? "Suggest a topic" : "Sugerir un tema",
            }),
          ).toHaveAttribute("href", "https://ig.me/m/betooxxdev");
          await expect(main.locator('a[href^="mailto:"]')).toHaveAttribute(
            "href",
            `mailto:${siteProfile.email}?subject=${encodeURIComponent("Colaboración con Betooxx Dev")}`,
          );
        } else {
          await expect(
            main.getByRole("link", {
              name: prefix ? /Watch the Reel/ : /Ver el Reel/,
            }),
          ).toHaveAttribute("href", "https://www.instagram.com/p/Dg8ahmnCr8c/");
          await expect(
            main.getByRole("link", {
              name: prefix ? /Join the debate/ : /Debatir en Instagram/,
            }),
          ).toHaveAttribute("href", "https://www.instagram.com/betooxxmma/");
          await expect(
            main.locator('a[href*="betooxxdev"],a[href^="mailto:"]'),
          ).toHaveCount(0);
        }
        await main.locator('a[href$="#personal-projects"]').click();
        await expect(section).toBeInViewport();
      }
      expect(external).toEqual([]);
    });
  }
}
test("preserves the channel when switching language", async ({ page }) => {
  await page.goto("/betooxxmma");
  await page.getByRole("combobox", { name: "Idioma" }).selectOption("en");
  await expect(page).toHaveURL(/\/en\/betooxxmma$/);
  await expect(
    page.getByRole("heading", { name: "What’s your take?" }),
  ).toBeVisible();
});
test("lists both locales and rejects unknown slugs", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const prefix of ["", "/en"]) {
    for (const slug of ["betooxxdev", "betooxxmma"])
      expect(xml).toContain(`${prefix}/${slug}</loc>`);
    expect((await request.get(`${prefix}/unknown-channel`)).status()).toBe(404);
  }
});
