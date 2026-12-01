// Generated from tests/e2e/specs/cadastros-produtos-insumos.json (spec 75e440abe7c0a14a). Edit the spec, not this file.
import { test } from "@e2e-dev/web";
import type { Locator, Screen } from "e2e";
import { expect } from "e2e";

/** Steps this flow's recording found already done; strict replay skips them, as they have nothing to replay. */
const skippedSteps: readonly number[] = JSON.parse(process.env.CAFFEINE_E2E_SKIP_STEPS ?? "[]");

const recording = process.env.CAFFEINE_E2E_MODE === "record" || process.env.CAFFEINE_E2E_MODE === "heal";

/** Whether `holds` turns true within the assertion timeout. */
async function eventually(holds: () => Promise<boolean>): Promise<boolean> {
  const deadline = Date.now() + 5000;
  for (;;) {
    if (await holds()) return true;
    if (Date.now() >= deadline) return false;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
}

function flowChecks() {
  let failed = 0;
  return {
    /** Spec check `index`: a failure fails a strict replay at once and is kept otherwise. */
    async check(index: number, verify: () => Promise<void>, holds: () => Promise<boolean>): Promise<void> {
      if (!recording) return verify();
      if (failed === 0) {
        try {
          return await verify();
        } catch (error) {
          if ((error as { code?: unknown }).code !== "ASSERTION_FAILED") throw error;
        }
      } else if (await eventually(holds)) {
        return;
      }
      failed += 1;
      expect.soft(false, `check ${String(index)}`).toBe(true);
    },
  };
}

/** `text` as a case-insensitive pattern in which each run of spaces also matches none. */
function spacedText(text: string): RegExp {
  const words = text.trim().split(/\s+/).map((word) => word.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&"));
  return new RegExp(words.join("\\s*"), "i");
}

/** Words the screen shows: visible text, the placeholder of an input that shows it, or a field that holds it right after the step that typed it. */
async function shownText(screen: Screen, text: string, typed = false, pattern?: RegExp): Promise<Locator> {
  const asText = screen.getByText(pattern ?? spacedText(text), { visible: true }).first();
  const field = pattern === undefined ? { exact: false, visible: true } : { exact: true, visible: true };
  const asPlaceholder = screen.getByPlaceholder(text, field).first();
  const asValue = screen.getByDisplayValue(text, field).first();
  for (let waited = 0; waited < 5000; waited += 250) {
    if (await asText.isVisible()) return asText;
    if (await asPlaceholder.isVisible()) return asPlaceholder;
    if (typed && (await asValue.isVisible())) return asValue;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return asText;
}

const SIGN_IN_CONTROL_WAIT_MS = 15000;
const SIGN_IN_CONTROL_GRACE_MS = 1500;
const SIGN_IN_CONTROL_POLL_MS = 250;

function signInControlSettled(state, elapsed, sawGate) {
  if (state.ready || elapsed >= SIGN_IN_CONTROL_WAIT_MS) return true;
  if (!state.gate && !state.blank && (sawGate || elapsed >= SIGN_IN_CONTROL_GRACE_MS)) return true;
  return false;
}

/** Waits until a sign-in or sign-out control is visible, or the page has settled without the auth loading gate. */
async function waitForSignInControl(browser) {
  const started = Date.now();
  let sawGate = false;
  for (;;) {
    const state = await browser.evaluate("(() => {\n  const text = document.body?.innerText ?? \"\";\n  const nameOf = (element) => (element.getAttribute(\"aria-label\") || element.innerText || \"\").replace(/\\s+/gu, \" \").trim();\n  const visible = (element) => {\n    const rect = element.getBoundingClientRect();\n    const style = getComputedStyle(element);\n    return rect.width > 0 && rect.height > 0 && style.visibility !== \"hidden\" && style.display !== \"none\";\n  };\n  const controls = [...document.querySelectorAll(\"button, [role=button], a[href]\")].filter(visible);\n  const disabled = (element) => element.disabled || element.getAttribute(\"aria-disabled\") === \"true\";\n  const gateText = /\\b(?:signing|logging) in\\b|\\bloading (?:your session|sign-?in)\\b/iu.test(text);\n  const loadingName = /^(?:loading(?:\\.{3}|\\u2026)?|signing in|logging in|loading sign-?in)\\b/iu;\n  const loadingControl = controls.some((element) => disabled(element) && loadingName.test(nameOf(element)));\n  const readyName = /\\b(?:sign|log)[\\s-]?(?:in|out)\\b|\\binternet identity\\b/iu;\n  const busyName = /\\bloading\\b|\\b(?:signing|logging) in\\b/iu;\n  const ready = controls.some((element) => {\n    const name = nameOf(element);\n    return !disabled(element) && readyName.test(name) && !busyName.test(name);\n  });\n  return { gate: gateText || loadingControl, ready, blank: text.trim() === \"\" };\n})()");
    if (state.gate) sawGate = true;
    if (signInControlSettled(state, Date.now() - started, sawGate)) return;
    await new Promise((resolve) => setTimeout(resolve, SIGN_IN_CONTROL_POLL_MS));
  }
}

test("cadastros-produtos-insumos", async ({ app, agent, screen, browser }) => {
  const flow = flowChecks();
  await app.open("/");

  if (!skippedSteps.includes(0)) {
    await waitForSignInControl(browser);
    await agent.act("Sign in\nDo not do the next step yet: Open the Cadastros menu and press Produtos");
  }
  await flow.check(0, async () => { await expect(await shownText(screen, "UNIPHAR MRP")).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "UNIPHAR MRP")).isVisible());

  if (!skippedSteps.includes(1)) await agent.act("Open the Cadastros menu and press Produtos\nDo not do the next step yet: Press Novo produto", { maxModelCalls: 20 });
  await flow.check(1, async () => { await expect(await shownText(screen, "Produtos", true)).toBeVisible(); }, async () => (await shownText(screen, "Produtos", true)).isVisible());

  if (!skippedSteps.includes(2)) await agent.act("Press Novo produto\nDo not do the next step yet: Create a product with código PA-100, descrição Paracetamol 500mg, unidade CX and press Salvar", { maxModelCalls: 20 });
  await flow.check(2, async () => { await expect(await shownText(screen, "Código")).toBeVisible(); }, async () => (await shownText(screen, "Código")).isVisible());

  if (!skippedSteps.includes(3)) await agent.act("Create a product with código PA-100, descrição Paracetamol 500mg, unidade CX and press Salvar\nDo not do the next step yet: Press Novo insumo", { maxModelCalls: 20 });
  await flow.check(3, async () => { await expect(await shownText(screen, "PA-100", true)).toBeVisible(); }, async () => (await shownText(screen, "PA-100", true)).isVisible());
  await flow.check(4, async () => { await expect(await shownText(screen, "Paracetamol 500mg", true)).toBeVisible(); }, async () => (await shownText(screen, "Paracetamol 500mg", true)).isVisible());

  if (!skippedSteps.includes(4)) await agent.act("Press Novo insumo\nDo not do the next step yet: Create an insumo with código MP-200, descrição Lactose monoidratada, unidade KG, estoque mínimo 50 and press Salvar", { maxModelCalls: 20 });
  await flow.check(5, async () => { await expect(await shownText(screen, "Estoque mínimo")).toBeVisible(); }, async () => (await shownText(screen, "Estoque mínimo")).isVisible());

  if (!skippedSteps.includes(5)) await agent.act("Create an insumo with código MP-200, descrição Lactose monoidratada, unidade KG, estoque mínimo 50 and press Salvar\nDo not do the next step yet: Open the Cadastros menu and press Produtos", { maxModelCalls: 20 });
  await flow.check(6, async () => { await expect(await shownText(screen, "MP-200", true)).toBeVisible(); }, async () => (await shownText(screen, "MP-200", true)).isVisible());
  await flow.check(7, async () => { await expect(await shownText(screen, "Lactose monoidratada", true)).toBeVisible(); }, async () => (await shownText(screen, "Lactose monoidratada", true)).isVisible());

  await browser.reload();
  await flow.check(8, async () => { await expect(await shownText(screen, "UNIPHAR MRP")).toBeVisible(); }, async () => (await shownText(screen, "UNIPHAR MRP")).isVisible());

  if (!skippedSteps.includes(7)) await agent.act("Open the Cadastros menu and press Produtos\nDo not do the next step yet: Open the Cadastros menu and press Insumos", { maxModelCalls: 20 });
  await flow.check(9, async () => { await expect(await shownText(screen, "PA-100")).toBeVisible(); }, async () => (await shownText(screen, "PA-100")).isVisible());

  if (!skippedSteps.includes(8)) await agent.act("Open the Cadastros menu and press Insumos", { maxModelCalls: 20 });
  await flow.check(10, async () => { await expect(await shownText(screen, "MP-200")).toBeVisible(); }, async () => (await shownText(screen, "MP-200")).isVisible());
});
