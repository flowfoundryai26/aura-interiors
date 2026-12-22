import { test, expect, type Page } from "@playwright/test";
import { validMobile, whatsappURL, messageFor } from "../src/lib/enquiry";
const live = !!process.env.NEXT_PUBLIC_WHATSAPP;
async function swipe(page: Page, selector: string) {
  const box = (await page.locator(selector).first().boundingBox())!;
  const c = await page.context().newCDPSession(page);
  for (let i = 0; i <= 10; i++)
    await c.send("Input.dispatchTouchEvent", {
      type: i ? "touchMove" : "touchStart",
      touchPoints: [
        {
          x: box.x + box.width * (0.85 - i * 0.073),
          y: box.y + box.height * 0.47,
        },
      ],
    });
  await c.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await c.detach();
}
test("room, navigation, filters, lightbox and consultation", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.context().route("https://wa.me/**", (r) => r.abort());
  await page.route("https://www.google.com/**", (r) => r.abort());
  await page.goto("/");
  const by = (name: string) => page.getByRole("button", { name, exact: true });
  const phone = testInfo.project.name === "phone";
  const mobileNav = testInfo.project.name !== "desktop";
  await expect(page.locator(".hero img").first()).toBeVisible();
  await expect(page.locator(".hero .swiper-initialized")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await by("Next room").click();
  await expect(page.locator(".roomChat")).toContainText("Modular Kitchen");
  await by("Previous room").click();
  if (mobileNav) {
    await swipe(page, ".hero .swiper");
    await expect(page.locator(".roomChat")).toContainText("Modular Kitchen");
    await by("Open menu").click();
  }
  await page
    .locator(mobileNav ? ".drawer" : "header .shell nav")
    .getByText("Services", { exact: true })
    .click();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.locator("#services h2")).toBeInViewport();
  const firstService = page.locator(".services .textlink").first();
  if (live) {
    expect(
      decodeURIComponent((await firstService.getAttribute("href"))!),
    ).toContain("Residential Interiors");
  } else {
    await firstService.click();
    await expect(page.locator(".preview textarea")).toHaveValue(
      /Residential Interiors/,
    );
    await page.keyboard.press("Escape");
  }
  await page.locator(".heroBody a[href='#portfolio']").click();
  await expect(page.locator("#portfolio h2")).toBeInViewport();
  for (const f of [
    "Living Rooms",
    "Bedrooms",
    "Modular Kitchens",
    "Villas",
    "Apartments",
    "Commercial",
    "All Projects",
  ]) {
    await page
      .locator(".filters")
      .getByRole("button", { name: f, exact: true })
      .click();
    await expect(
      page.locator(".filters").getByRole("button", { name: f, exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(await page.locator(".gallery button").count()).toBeGreaterThan(0);
  }
  await by("Bedrooms").click();
  const tiles = page.locator(".gallery button");
  await expect(tiles).toHaveCount(3);
  await tiles.first().click();
  const title = page.locator(".lightControls h3");
  await expect(title).toHaveText("Olive & Oak");
  await page.keyboard.press("ArrowLeft");
  await expect(title).toHaveText("Lightwell");
  await by("Next project").click();
  await expect(title).toHaveText("Olive & Oak");
  if (mobileNav) await swipe(page, ".lightbox .swiper");
  else await page.keyboard.press("ArrowRight");
  await expect(title).toHaveText("The Quiet Suite");
  if (!live) {
    await by("Get a Similar Design").click();
    await expect(page.locator(".preview textarea")).toHaveValue(
      /The Quiet Suite/,
    );
    await by("Close preview").click();
  } else
    expect(
      decodeURIComponent(
        (await page.locator(".lightbox .btn").getAttribute("href"))!,
      ),
    ).toContain("The Quiet Suite");
  await page.keyboard.press("Escape");
  await expect(page.locator(".lightbox")).toHaveCount(0);
  await expect(tiles.first()).toBeFocused();

  if (await page.locator(".compare input").count()) {
    const compare = page.locator(".compare input");
    await compare.focus();
    await page.keyboard.press("ArrowRight");
    await expect(compare).toHaveValue("51");
    if (mobileNav) await swipe(page, ".compare");
    else await compare.click({ position: { x: 20, y: 16 } });
    expect(Number(await compare.inputValue())).toBeLessThan(40);
  }
  if (await page.locator(".reviews .arrows").count()) {
    const prior = await page
      .locator(".reviews .swiper-slide-active")
      .innerText();
    await by("Next review").click();
    await expect(page.locator(".reviews .swiper-slide-active")).not.toHaveText(
      prior,
    );
  }
  await page.locator("#process button").last().click();
  await expect(page.locator("#step4")).toBeVisible();
  await page.locator("#faq summary").first().click();
  await expect(page.locator("#faq p").first()).toBeVisible();
  await page.locator("#process a").click();
  const submit = by("Get Free Consultation on WhatsApp");
  await submit.click();
  await expect(page.locator("form [role=alert]")).toHaveCount(6);
  const input = (name: string) =>
    page.locator('form [name="' + name + '"]').first();
  await input("Full name").fill("Demo & Test");
  await input("Mobile").fill("+91 12345 67890");
  await input("Email").fill("bad");
  await input("City").fill("Vijayawada");
  await input("Property type").selectOption("3 BHK");
  await input("Estimated budget").selectOption("₹5–10 lakh");
  await input("Services").check();
  await input("Notes").fill("Wood + stone?");
  await submit.click();
  await expect(page.locator("form [role=alert]")).toHaveCount(2);
  await input("Mobile").fill("+91 98765 43210");
  await input("Email").fill("");
  if (live) {
    const popup = page.context().waitForEvent("page");
    const sent = page
      .context()
      .waitForEvent("request", (req) => req.url().startsWith("https://wa.me/"));
    await submit.click();
    const url = (await sent).url();
    expect(url).toContain("Demo%20%26%20Test");
    expect(url).toContain("%E2%82%B95");
    expect(url).toContain("Wood%20%2B%20stone%3F");
    await (await popup).close();
  } else {
    await submit.click();
    const area = page.locator(".preview textarea");
    await expect(area).toHaveValue(
      "Hello Aura Interiors, I’d like a free consultation.\nFull name: Demo & Test\nMobile: +91 98765 43210\nCity: Vijayawada\nProperty type: 3 BHK\nEstimated budget: ₹5–10 lakh\nServices: Residential Interiors\nNotes: Wood + stone?",
    );
    await page
      .context()
      .grantPermissions(["clipboard-read", "clipboard-write"]);
    await by("Copy Message").click();
    await expect(page.getByRole("status")).toHaveText("Copied");
    await by("Close preview").click();
    await page.locator("form .textlink").click();
    await expect(area).toHaveValue(/₹5–10 lakh/);
    await by("Close preview").click();
  }
  await page.locator("footer a[href='#home']").last().click();
  await expect(page.locator("h1")).toBeInViewport();
  await expect(page.locator(phone ? ".bar" : ".floating")).toBeVisible();
  expect(errors).toEqual([]);
});
test("number and encoding", () => {
  expect(validMobile("+91 98765 43210")).toBeTruthy();
  expect(validMobile("5555555555")).toBeFalsy();
  const msg = messageFor({
    kind: "consultation",
    fields: { Notes: "₹3–5 & +", Email: "" },
  });
  expect(whatsappURL(msg, "+91 90000 00000")).toBe(
    "https://wa.me/919000000000?text=" + encodeURIComponent(msg),
  );
  expect(whatsappURL(msg, "")).toBeNull();
});
