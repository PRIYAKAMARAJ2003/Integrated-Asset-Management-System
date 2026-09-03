import { test, expect } from "@playwright/test";

test("dashboard loads", async ({ page }) => {
    await page.goto("http://localhost:3000/");

    await expect(
        page.getByText("Dashboard")
    ).toBeVisible();
});


test("assets page loads", async ({ page }) => {
    await page.goto(
        "http://localhost:3000/assets"
    );

    await expect(
        page.getByText("Assets")
    ).toBeVisible();
});


test("alerts page loads", async ({ page }) => {
    await page.goto(
        "http://localhost:3000/alerts"
    );

    await expect(
        page.getByText("Alerts Management")
    ).toBeVisible();
});


test("maintenance page loads", async ({ page }) => {
    await page.goto(
        "http://localhost:3000/maintenance"
    );

    await expect(
        page.getByText("Maintenance Management")
    ).toBeVisible();
});


test("reports page loads", async ({ page }) => {
    await page.goto(
        "http://localhost:3000/reports"
    );

    await expect(
        page.getByText("Reports")
    ).toBeVisible();
});


test("AI predictive page loads", async ({ page }) => {
    await page.goto(
        "http://localhost:3000/ai-predictive-intelligence"
    );

    await expect(
        page.getByText(
            "AI Predictive Intelligence"
        )
    ).toBeVisible();
});