import { expect, test } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3004";

test("la página de inicio carga y tiene el título correcto", async ({ page }) => {
  const respuesta = await page.goto(BASE_URL);

  expect(respuesta?.ok()).toBe(true);
  await expect(page).toHaveTitle("Registro de Contratos");
});
