import { expect, test } from "@playwright/test";
import {
  adminEmail,
  login,
  loginAsAdmin,
  loginAsDriver,
  mainNav,
} from "./helpers/auth.js";

test.describe("Autenticación y RBAC", () => {
  test("el administrador inicia sesión y ve el dashboard", async ({ page }) => {
    await loginAsAdmin(page);
    await expect(
      page.getByRole("heading", { name: "Dashboard operativo" }),
    ).toBeVisible();
    const nav = mainNav(page);
    await expect(nav.getByRole("button", { name: "Pedidos" })).toBeVisible();
    await expect(nav.getByRole("button", { name: "Rutas" })).toBeVisible();
    await expect(
      nav.getByRole("button", { name: "Indicadores" }),
    ).toBeVisible();
  });

  test("credenciales inválidas muestran error", async ({ page }) => {
    await login(page, adminEmail, "ClaveIncorrecta999");
    await expect(page.locator("form").getByRole("alert")).toBeVisible();
    await expect(page.getByRole("button", { name: "Ingresar" })).toBeVisible();
  });

  test("el conductor solo ve Dashboard y Mi ruta", async ({ page }) => {
    test.skip(
      process.env.CI === "true" && process.env.PLAYWRIGHT_DRIVER_READY !== "1",
      "Requiere usuario conductor seed (PLAYWRIGHT_DRIVER_READY=1)",
    );
    await loginAsDriver(page);
    const nav = mainNav(page);
    await expect(nav.getByRole("button", { name: "Mi ruta" })).toBeVisible();
    await expect(nav.getByRole("button", { name: "Pedidos" })).toHaveCount(0);
    await expect(nav.getByRole("button", { name: "Rutas" })).toHaveCount(0);
  });
});
