import { test, expect } from "@playwright/test";

test.describe("Asset Management Portal", () => {

    test("Dashboard should load successfully", async ({ page }) => {

        await page.goto("/");

        await expect(page).toHaveTitle(/Asset/i);

        await expect(
            page.getByText("Asset Manager")
        ).toBeVisible();

    });

    test("Assets page should load successfully", async ({ page }) => {

        await page.goto("/assets");

        await expect(
            page.getByText(/Assets/i).first()
        ).toBeVisible();

    });

    test("Live Monitoring page should load successfully", async ({ page }) => {

        await page.goto("/monitor");

        await expect(
            page.getByText(/Live Monitoring/i).first()
        ).toBeVisible();

    });

    test("Alerts page should load successfully", async ({ page }) => {

        await page.goto("/alerts");

        await expect(
            page.getByText(/Alerts/i).first()
        ).toBeVisible();

    });

    test("Maintenance page should load successfully", async ({ page }) => {

        await page.goto("/maintenance");

        await expect(
            page.getByText(/Maintenance/i).first()
        ).toBeVisible();

    });

    test("AI Predictive Intelligence page should load successfully", async ({ page }) => {

        await page.goto("/ai-predictive-intelligence");

        await expect(
            page.getByText(/AI Predictive Intelligence/i).first()
        ).toBeVisible();

    });

});