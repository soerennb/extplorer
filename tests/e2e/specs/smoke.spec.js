const fs = require("node:fs/promises");
const path = require("node:path");
const { test, expect } = require("@playwright/test");

const username = process.env.E2E_USERNAME || "e2e-admin";
const initialPassword = process.env.E2E_PASSWORD || "e2e-admin-password";
let password = initialPassword;
const updatedPassword = "E2e-New-Password!2026";
const verifyMailBoundary = require('../mail-security.cjs');
const fixturePath = path.resolve(__dirname, "../fixtures/smoke-upload.txt");

/** A dialog that is still opening ignores the request to close. */
async function closeUpload(page) {
  await expect(page.getByTestId("upload-close")).toBeVisible();
  await expect(async () => {
    const close = page.getByTestId("upload-close");
    if (await close.isVisible()) await close.click();
    await expect(page.locator("#uploadModal")).toBeHidden({ timeout: 1_000 });
  }).toPass();
}

async function monitorPage(page) {
  const pageErrors = [];
  const failedResponses = [];

  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("response", (response) => {
    // A legacy persistent installation may still need to complete its
    // one-time password gate while the smoke suite is running.
    const expectedPasswordGate =
      response.status() === 403 && response.url().includes("/api/ls");
    const expectedPasswordRejection =
      response.status() === 400 && response.url().includes("/api/profile/password");
    const expectedSettingsStepUp =
      response.status() === 428 && response.url().endsWith("/api/settings");
    if (
      response.status() >= 400 &&
      !expectedPasswordGate &&
      !expectedPasswordRejection &&
      !expectedSettingsStepUp
    ) {
      failedResponses.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.addInitScript(() => {
    window.__e2eCspViolations = [];
    document.addEventListener("securitypolicyviolation", (event) => {
      window.__e2eCspViolations.push({
        blockedURI: event.blockedURI,
        directive: event.effectiveDirective,
      });
    });
  });

  return async () => {
    const cspViolations = await page.evaluate(
      () => window.__e2eCspViolations || [],
    );
    expect(pageErrors, "uncaught browser errors").toEqual([]);
    expect(failedResponses, "failed browser requests").toEqual([]);
    expect(cspViolations, "Content Security Policy violations").toEqual([]);
  };
}

async function login(page) {
  await page.goto("/login");
  await page.locator("#login_username").fill(username);
  await page.locator("#login_password").fill(password);
  await page.getByTestId("login-submit").click();
  await expect(page.getByTestId("app-shell")).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expect
    .poll(() => page.evaluate(() => window.forcePasswordChange === true))
    .toBe(false);
  await completeRequiredPasswordChange(page);
  await expect(page.locator(".swal2-container")).toHaveCount(0);
}

async function completeRequiredPasswordChange(page) {
  const newPasswordInput = page.locator("#profile-new-password");
  const passwordChangeRequired = await page.evaluate(
    () => window.forcePasswordChange === true,
  );
  if (!passwordChangeRequired) return;
  await expect(newPasswordInput).toBeVisible();

  await page.locator("#profile-current-password").fill(password);
  await newPasswordInput.fill(updatedPassword);
  await page.locator("#profile-confirm-password").fill(updatedPassword);
  await page.locator("#profile-panel-security form:has(#profile-new-password) button[type=submit]").click();
  await expect(page.locator("#profile-new-password")).toHaveValue("");
  password = updatedPassword;
  await page.locator("#userProfileModal .btn-close").click();
  await expect(page.locator("#userProfileModal")).toBeHidden();
}

async function restoreInitialPassword(page) {
  // The current password is not accepted as a new one.
  if (password === initialPassword) return;
  await page.getByTestId("user-menu").click();
  await page.locator(".dropdown-menu.show a.dropdown-item").first().click();
  await page.locator("#profile-tab-security").click();
  await expect(page.locator("#profile-new-password")).toBeVisible();
  await page.locator("#profile-current-password").fill(password);
  await page.locator("#profile-new-password").fill(initialPassword);
  await page.locator("#profile-confirm-password").fill(initialPassword);
  await page.locator("#profile-panel-security form:has(#profile-new-password) button[type=submit]").click();
  await expect(page.locator("#profile-new-password")).toHaveValue("");
  password = initialPassword;
  await page.locator("#userProfileModal .btn-close").click();
  await expect(page.locator("#userProfileModal")).toBeHidden();
}

function fileItem(page, name) {
  return page.locator(`[data-testid="file-item"][data-file-name="${name}"]`);
}

async function confirmDialog(page) {
  await page.locator(".swal2-confirm").click();
}

async function uploadTextFile(page, name, content) {
  await page.getByTestId("upload").click();
  await page.locator("#uploadFileInput").setInputFiles({
    name,
    mimeType: "text/plain",
    buffer: Buffer.from(content),
  });
  await expect(page.getByTestId("undo-bar")).toContainText("uploaded to");
  await closeUpload(page);
  await expect(fileItem(page, name)).toBeVisible();
}

async function verifyVendorBundles(page) {
  // Ace and the diff viewer load on first use; the loaders must resolve them.
  const loadedBundles = await page.evaluate(async () => {
    await Promise.all([window.LazyAssets.ace(), window.LazyAssets.diff()]);
    return {
      vue: typeof window.Vue?.createApp === "function",
      bootstrap: typeof window.bootstrap?.Modal === "function",
      sweetalert: typeof window.Swal?.fire === "function",
      ace: typeof window.ace?.edit === "function",
      diff: typeof window.Diff?.createPatch === "function",
      diff2html: typeof window.Diff2HtmlUI === "function",
    };
  });
  expect(loadedBundles).toEqual({
    vue: true,
    bootstrap: true,
    sweetalert: true,
    ace: true,
    diff: true,
    diff2html: true,
  });
}

test("running stack exposes health and protects application routes", async ({
  page,
  request,
}) => {
  const assertCleanBrowser = await monitorPage(page);

  const health = await request.get("/health");
  expect(health.status()).toBe(200);
  expect(await health.json()).toMatchObject({ status: "ok" });

  const api = await request.get("/api/ls", {
    headers: { Accept: "application/json" },
  });
  expect(api.status()).toBe(401);
  expect(await api.json()).toMatchObject({
    status: "error",
    code: "auth_required",
  });

  await page.goto("/");
  await expect(page).toHaveURL(/\/login\?return=%2F$/);
  await expect(page.locator('input[name="return"]')).toHaveValue("/");
  await assertCleanBrowser();
});

test("installed stack does not expose the installer or claim token", async ({
  request,
}) => {
  const install = await request.get("/install", { maxRedirects: 0 });
  expect(install.status()).toBe(302);
  expect(
    new URL(
      install.headers().location,
      process.env.E2E_BASE_URL || "http://127.0.0.1:8080",
    ).pathname,
  ).toBe("/");

  for (const path of [
    "/.extplorer-install-token",
    "/writable/.extplorer-install-token",
  ]) {
    const token = await request.get(path);
    expect(token.status(), `unexpectedly exposed ${path}`).not.toBe(200);
  }
});

test("local user can reject invalid credentials, sign in, and sign out", async ({
  page,
}) => {
  const assertCleanBrowser = await monitorPage(page);

  await page.goto("/login");
  await page.locator("#login_username").fill(username);
  await page.locator("#login_password").fill("incorrect-password");
  await page.getByTestId("login-submit").click();
  await expect(page.locator(".alert-danger")).toBeVisible();
  await expect(page).toHaveURL(/\/login/);

  await page.locator("#login_username").fill(username);
  await page.locator("#login_password").fill(password);
  await page.getByTestId("login-submit").click();
  await expect(page.getByTestId("app-shell")).toBeVisible();
  await completeRequiredPasswordChange(page);

  await page.getByTestId("user-menu").click();
  await page.locator(".dropdown-menu.show a.dropdown-item").first().click();
  await page.locator("#profile-tab-security").click();
  await page.locator("#profile-current-password").fill("incorrect-password");
  await page.locator("#profile-new-password").fill(updatedPassword);
  await page.locator("#profile-confirm-password").fill(updatedPassword);
  await page.locator("#profile-panel-security form:has(#profile-new-password) button[type=submit]").click();
  await expect(page.locator("#profile-panel-security .alert-danger")).toContainText(
    "Current password is incorrect.",
  );
  await page.locator("#userProfileModal .btn-close").click();
  await expect(page.locator("#userProfileModal")).toBeHidden();

  await restoreInitialPassword(page);
  await page.getByTestId("user-menu").click();
  await page.getByTestId("logout").click();
  await expect(page).toHaveURL(/\/login$/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/login\?return=%2F$/);
  await assertCleanBrowser();
});

test("admin can save settings after current-password confirmation", async ({
  page,
}) => {
  const assertCleanBrowser = await monitorPage(page);

  await login(page);
  await page.goto("/admin#settings/mounts");

  const endpointAllowlist = page.locator(
    'textarea[aria-label*="Remote endpoint"]',
  );
  await expect(endpointAllowlist).toBeVisible();

  // Whitespace-only input must be accepted as an empty allowlist and does not
  // change the persisted policy, making the test safe for a shared smoke stack.
  await endpointAllowlist.fill("\n  \r\n");
  const challengeResponse = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/settings") &&
      response.request().method() === "POST" &&
      response.status() === 428,
  );
  const saveResponse = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/settings") &&
      response.request().method() === "POST" &&
      response.status() === 200,
  );
  await page.getByRole("button", { name: "Save Settings" }).click();
  expect((await challengeResponse).headers()["x-csrf-hash"]).toBeTruthy();

  const stepUpInput = page.locator("#step-up-password");
  await expect(stepUpInput).toBeVisible();
  await stepUpInput.fill(password);
  const stepUpResponse = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/security/step-up") &&
      response.request().method() === "POST",
  );
  await page.locator(".swal2-confirm").click();
  const confirmed = await stepUpResponse;
  expect(confirmed.status()).toBe(200);
  expect(confirmed.headers()["x-csrf-hash"]).toBeTruthy();
  expect((await saveResponse).headers()["x-csrf-hash"]).toBeTruthy();
  await expect(page.locator(".swal2-toast")).toContainText("Settings saved.");

  await endpointAllowlist.fill(" \n");
  const repeatedSaveResponse = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/settings") &&
      response.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Save Settings" }).click();
  const repeatedSave = await repeatedSaveResponse;
  expect(repeatedSave.status()).toBe(200);
  expect(repeatedSave.headers()["x-csrf-hash"]).toBeTruthy();
  await expect(stepUpInput).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Save Settings" })).toBeDisabled();

  await verifyMailBoundary(page, password);
  // The administration links to the profile this way.
  await page.goto("/?open=profile");
  await expect(page.locator("#profile-tab-general")).toBeVisible();
  await assertCleanBrowser();
});

test("local user can edit, compare, download, and restore files", async ({ page }) => {
  const assertCleanBrowser = await monitorPage(page);
  const folderName = "e2e-smoke-folder";
  const originalName = "smoke-upload.txt";
  const renamedName = "smoke-renamed.txt";

  await login(page);
  await verifyVendorBundles(page);

  await fileItem(page, "Home").dblclick();
  await expect(page.getByTestId("current-path")).toContainText("Home");

  await page.getByTestId("create-folder").click();
  await page.locator(".swal2-input").fill(folderName);
  await confirmDialog(page);
  await expect(fileItem(page, folderName)).toBeVisible();
  await fileItem(page, folderName).dblclick();
  await expect(page.getByTestId("current-path")).toContainText(folderName);

  await page.getByTestId("upload").click();
  await page.locator("#uploadFileInput").setInputFiles(fixturePath);
  await expect(page.getByTestId("undo-bar")).toContainText("uploaded to");
  await closeUpload(page);
  await expect(fileItem(page, originalName)).toBeVisible();

  await fileItem(page, originalName).dblclick();
  await expect(page.locator("#editorModal")).toBeVisible();
  const updatedContent = "updated vendor editor line\nshared line\n";
  await expect(page.locator("#aceEditor")).toContainText("end-to-end smoke fixture.");
  await page.evaluate(
    (content) => window.ace.edit("aceEditor").setValue(content, -1),
    updatedContent,
  );
  expect(await page.evaluate(() => window.ace.edit("aceEditor").getValue())).toBe(
    updatedContent,
  );
  const saveResponsePromise = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/save") &&
      response.request().method() === "POST",
  );
  await page.locator("#aceEditor .ace_text-input").press("Control+s");
  expect((await saveResponsePromise).status()).toBe(200);
  await expect(page.getByTestId("editor-saved")).toContainText("Saved");
  // The file list inside the editor starts in the folder of the open file and searches everywhere.
  await page.getByTestId("editor-tab-add").click();
  const listed = page.getByTestId("editor-files-item").filter({ hasText: originalName });
  await expect(listed).toHaveCount(1);
  await page.getByTestId("editor-files-root").click();
  await expect(listed).toHaveCount(0);
  await page.getByTestId("editor-files-search").fill(originalName);
  await expect(page.locator(`[data-testid="editor-files-item"][title$="${folderName}/${originalName}"]`)).toBeVisible();
  await page.getByTestId("editor-files-search").press("Escape");
  await expect(page.getByTestId("editor-files")).toHaveCount(0);
  await expect(page.locator("#aceEditor")).toContainText("updated vendor editor line");
  await page.locator("#editorModal .btn-close").click();
  await expect(page.locator("#editorModal")).toBeHidden();

  await fileItem(page, originalName).click();
  await page.getByTestId("toolbar-more-actions").click();
  await page.getByRole("button", { name: "Version History" }).click();
  await expect(page.locator("#fileHistoryModal")).toBeVisible();
  await expect(page.locator("#fileHistoryModal tbody tr")).toHaveCount(1);
  const historyIcon = await page
    .locator("#fileHistoryModal .ri-history-line")
    .evaluate((element) => getComputedStyle(element, "::before").content);
  expect(historyIcon).not.toBe("none");
  await page.locator("#fileHistoryModal .btn-close").click();
  await expect(page.locator("#fileHistoryModal")).toBeHidden();

  const comparisonName = `vendor-diff-${Date.now().toString(36)}.txt`;
  await uploadTextFile(
    page,
    comparisonName,
    "comparison vendor diff line\nshared line\n",
  );
  await fileItem(page, originalName).click();
  await fileItem(page, comparisonName).click({ modifiers: ["Control"] });
  await page.getByTestId("toolbar-more-actions").click();
  await page.getByRole("button", { name: "Compare" }).click();
  await expect(page.locator("#diffModal")).toBeVisible();
  await expect(page.locator("#diffViewer .d2h-file-wrapper")).toBeVisible();
  await expect(page.locator("#diffViewer")).toContainText(
    "updated vendor editor line",
  );
  await expect(page.locator("#diffViewer")).toContainText(
    "comparison vendor diff line",
  );
  await page.locator("#diffModal .btn-close").click();

  await fileItem(page, comparisonName).click();
  await page.getByTestId("selection-delete").click();
  await expect(fileItem(page, comparisonName)).toHaveCount(0);

  await fileItem(page, originalName).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByTestId("selection-download").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe(originalName);
  const downloadedPath = await download.path();
  expect(downloadedPath).not.toBeNull();
  expect(await fs.readFile(downloadedPath, "utf8")).toBe(updatedContent);

  await page.getByTestId("toolbar-more-actions").click();
  await page.getByTestId("toolbar-rename").click();
  await page.locator(".swal2-input").fill(renamedName);
  await confirmDialog(page);
  await expect(fileItem(page, renamedName)).toBeVisible();

  await fileItem(page, renamedName).click();
  await page.getByTestId("selection-delete").click();
  await expect(fileItem(page, renamedName)).toHaveCount(0);

  await page.getByTestId("trash-toggle").click();
  await expect(fileItem(page, renamedName)).toBeVisible();
  await fileItem(page, renamedName).click();
  await page.getByTestId("selection-restore").click();
  await expect(page.locator(".swal2-toast")).toBeVisible();
  await expect(fileItem(page, renamedName)).toHaveCount(0);

  await page.getByTestId("trash-toggle").click();
  await expect(fileItem(page, renamedName)).toBeVisible();
  await fileItem(page, renamedName).click();
  await page.getByTestId("selection-delete").click();
  await page.getByTestId("go-up").click();
  await expect(fileItem(page, folderName)).toBeVisible();
  await fileItem(page, folderName).click();
  await page.getByTestId("selection-delete").click();
  await page.getByTestId("trash-toggle").click();
  await page.getByTestId("empty-trash").click();
  await confirmDialog(page);
  await expect(page.getByTestId("file-item")).toHaveCount(0);

  await assertCleanBrowser();
});

/** Context menu, command palette and shortcuts start the same actions on the selected folder. */
async function verifyActionMenus(page, folderName) {
  const dialog = page.locator(".swal2-popup");
  const contextMenu = page.locator(".context-menu");
  await fileItem(page, folderName).click({ button: "right" });
  await expect(contextMenu).toBeVisible();
  await expect(contextMenu.getByTestId("context-edit")).toHaveCount(0);
  await contextMenu.getByRole("menuitem", { name: "Permissions" }).click();
  await expect(contextMenu).toHaveCount(0);
  await dialog.locator("#swal-perms-advanced summary").click();
  await dialog.locator('[data-perm-preset="700"]').click();
  await expect(dialog.locator("#swal-perms-mode")).toHaveValue("700");
  await expect(dialog.locator("#swal-perms-preview")).toContainText("rwx");
  await dialog.locator(".swal2-cancel").click();
  await expect(dialog).toHaveCount(0);

  const runCommand = async (label) => {
    await page.keyboard.press("Control+k");
    await page.locator("#commandPaletteSearch").fill(label);
    await expect(page.locator(".command-palette-item").first()).toContainText(label);
    await page.locator("#commandPaletteSearch").press("Enter");
    await expect(page.locator(".command-palette")).toHaveCount(0);
  };
  await runCommand("Properties");
  await expect(page.locator("#propModal")).toBeVisible();
  await page.locator("#propModal .btn-close").click();
  await expect(page.locator("#propModal")).toBeHidden();

  await runCommand("Rename");
  await expect(dialog.locator(".swal2-input")).toHaveValue(folderName);
  await dialog.locator(".swal2-cancel").click();
  await expect(dialog).toHaveCount(0);

  await page.keyboard.press("F2");
  await expect(dialog.locator(".swal2-input")).toHaveValue(folderName);
  await dialog.locator(".swal2-cancel").click();
  await expect(dialog).toHaveCount(0);
  await page.keyboard.press("?");
  await expect(dialog).toContainText("Ctrl+K");
  await confirmDialog(page);
  await expect(dialog).toHaveCount(0);
}

test("local user can copy a folder with nested contents", async ({ page }) => {
  const assertCleanBrowser = await monitorPage(page);
  const suffix = Date.now().toString(36);
  const sourceName = `e2e-copy-source-${suffix}`;
  const targetName = `e2e-copy-target-${suffix}`;
  const nestedFileName = "smoke-upload.txt";

  await login(page);

  await fileItem(page, "Home").dblclick();
  await expect(page.getByTestId("current-path")).toContainText("Home");

  await page.getByTestId("create-folder").click();
  await page.locator(".swal2-input").fill(sourceName);
  await confirmDialog(page);
  await expect(fileItem(page, sourceName)).toBeVisible();
  await fileItem(page, sourceName).dblclick();

  await page.getByTestId("upload").click();
  await page.locator("#uploadFileInput").setInputFiles(fixturePath);
  await expect(page.getByTestId("undo-bar")).toContainText("uploaded to");
  await closeUpload(page);
  await expect(fileItem(page, nestedFileName)).toBeVisible();

  await page.getByTestId("go-up").click();
  await expect(fileItem(page, sourceName)).toBeVisible();
  await verifyActionMenus(page, sourceName);
  await fileItem(page, sourceName).click();
  await page.getByTestId("selection-copy").click();

  await page.getByTestId("create-folder").click();
  await page.locator(".swal2-input").fill(targetName);
  await confirmDialog(page);
  await expect(fileItem(page, targetName)).toBeVisible();
  await page.route('**/api/ls?*', async (route) => {
    if (new URL(route.request().url()).searchParams.get('path') === `Home/${targetName}`) {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
    await route.continue();
  });
  await fileItem(page, targetName).dblclick();
  await expect(page.locator('button[title="Paste"]')).toBeDisabled();
  await expect(page.getByTestId('current-path')).toContainText(targetName);

  const copyResponse = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/cp") &&
      response.request().method() === "POST" &&
      response.status() === 200,
  );
  await page.locator('button[title="Paste"]').click();
  await copyResponse;
  await expect(page.getByTestId("undo-bar")).toContainText("copied.");
  await expect(fileItem(page, sourceName)).toBeVisible();

  await fileItem(page, sourceName).dblclick();
  await expect(fileItem(page, nestedFileName)).toBeVisible();

  await page.getByTestId("go-up").click();
  await page.getByTestId("go-up").click();
  await expect(fileItem(page, sourceName)).toBeVisible();
  await expect(fileItem(page, targetName)).toBeVisible();

  await fileItem(page, targetName).click();
  await page.getByTestId("selection-delete").click();
  await expect(fileItem(page, targetName)).toHaveCount(0);

  await fileItem(page, sourceName).click();
  await page.getByTestId("selection-delete").click();
  await expect(fileItem(page, sourceName)).toHaveCount(0);

  await page.getByTestId("trash-toggle").click();
  await expect(fileItem(page, targetName)).toBeVisible();
  await expect(fileItem(page, sourceName)).toBeVisible();
  await page.getByTestId("empty-trash").click();
  await confirmDialog(page);
  await expect(page.getByTestId("file-item")).toHaveCount(0);

  await assertCleanBrowser();
});

test("editor tabs keep unsaved text, also when the session ends", async ({ page, context }) => {
  const assertCleanBrowser = await monitorPage(page);
  const name = `e2e-editor-tabs-${Date.now()}`;
  const folder = `Home/${name}`;
  const target = `${name}-target`;
  await login(page);
  await page.evaluate(async (path) => {
    await Api.post("mkdir", { path });
    await Api.post("mkdir", { path: `${path}/deep` });
    await Api.post("save", { path: `${path}/one.txt`, content: "one" });
    await Api.post("save", { path: `${path}/two.txt`, content: "two" });
    await Api.post("save", { path: `${path}/deep/${path.split("/").pop()}-target.txt`, content: "three" });
  }, folder);
  await page.goto(`/?path=${folder}`);

  const tabs = page.getByTestId("editor-tab");
  const text = page.locator("#aceEditor .ace_text-input");
  const value = () => page.evaluate(() => window.ace.edit("aceEditor").getValue());
  const activeTab = page.locator('[data-testid="editor-tab"].active');

  // Two selected files open together.
  await fileItem(page, "one.txt").click();
  await fileItem(page, "two.txt").click({ modifiers: ["Control"] });
  await page.keyboard.press("e");
  await expect(tabs).toHaveCount(2);
  await expect(page.locator("#aceEditor")).toContainText("one");
  await expect(text).toBeFocused();
  await page.keyboard.type("A");

  // A file in another folder, found by its name
  await page.getByTestId("editor-tab-add").click();
  await page.getByTestId("editor-files-search").fill(target);
  await page.getByTestId("editor-files-item").filter({ hasText: `${target}.txt` }).click();
  await expect(page.locator("#aceEditor")).toContainText("three");
  await page.getByTestId("editor-files-close").click();
  await expect(tabs).toHaveCount(3);

  // Every tab keeps its text and its own history.
  await page.keyboard.press("Alt+PageDown");
  await expect(activeTab).toContainText("one.txt");
  expect(await value()).toBe("Aone");
  await page.keyboard.type("B");
  await page.keyboard.press("Control+z");
  expect(await value()).toBe("Aone");

  // Escape closes only the active file, also while its text is still on the way.
  let answer;
  const held = new Promise((resolve) => { answer = resolve; });
  await page.route(/\/api\/content\?.*two\.txt/, async (route) => { await held; await route.continue(); });
  await page.keyboard.press("Alt+PageDown");
  await expect(activeTab).toContainText("two.txt");
  // The browser takes the focus from hidden text with the next frame.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.keyboard.press("Escape");
  await expect(tabs).toHaveCount(2);
  answer();
  await expect(page.locator("#editorModal")).toBeVisible();
  await assertCleanBrowser();

  // The session ends while the text is unsaved.
  await page.locator('[data-testid="editor-tab"] .editor-tab', { hasText: "one.txt" }).click();
  await expect(activeTab).toContainText("one.txt");
  await context.clearCookies();
  await page.keyboard.press("Control+s");
  await expect(page.locator(".swal2-title")).toHaveText("Session expired");
  const signInPage = context.waitForEvent("page");
  await page.getByRole("button", { name: "Sign in again" }).click();
  const signIn = await signInPage;
  await signIn.locator("#login_username").fill(username);
  await signIn.locator("#login_password").fill(password);
  await signIn.getByTestId("login-submit").click();
  await expect(signIn.getByTestId("app-shell")).toBeVisible();
  await signIn.close();
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(page.locator(".swal2-title")).toContainText("signed in again");
  expect(await value()).toBe("Aone");
  await text.press("Control+s");
  await expect(page.getByTestId("editor-saved")).toBeVisible();
  const saved = await page.evaluate((path) => Api.get("content", { path }), `${folder}/one.txt`);
  expect(saved.content).toBe("Aone");

  await page.locator("#editorModal .modal-header .btn-close").click();
  await expect(page.locator("#editorModal")).toBeHidden();
  await page.getByTestId("go-up").click();
  await fileItem(page, name).click();
  await page.getByTestId("selection-delete").click();
  await expect(fileItem(page, name)).toHaveCount(0);
});

/** Requests of an administrator that ask for the password first. */
async function confirmed(page, method, route, data = {}) {
  const result = page.evaluate(([name, address, body]) => Api[name](address, body), [method, route, data]);
  const field = page.locator("#step-up-password");
  await Promise.race([result, field.waitFor()]);
  if (await field.isVisible()) {
    await field.fill(password);
    await confirmDialog(page);
  }
  return result;
}

test("a folder shared with another account can be read, then edited, then no longer opened", async ({ page, browser }) => {
  const other = `e2e-ben-${Date.now()}`;
  const folder = "E2E Pläne";
  await login(page);
  await confirmed(page, "post", "users", { username: other, password: updatedPassword, role: "user", home_dir: `/${other}` });
  await page.evaluate(async (path) => {
    await Api.post("mkdir", { path });
    await Api.post("save", { path: `${path}/plan.txt`, content: "first plan" });
  }, `Home/${folder}`);
  const context = await browser.newContext();
  try {
    await page.goto("/?path=Home");

    const openShare = async () => {
      await fileItem(page, folder).click();
      await page.getByTestId("selection-share").click();
      await expect(page.locator("#folderRecipientName")).toBeEnabled();
    };
    await openShare();
    await page.locator("#folderRecipientName").fill(other.slice(0, 10));
    await page.getByRole("option", { name: other }).click();
    await expect(page.getByTestId("folder-recipient")).toContainText(other);
    await page.locator("#shareModal .btn-close").click();
    await expect(fileItem(page, folder).locator(".shared-pill")).toBeVisible();

    const guest = await context.newPage();
    const assertCleanBrowser = await monitorPage(guest);
    await guest.goto("/login");
    await guest.locator("#login_username").fill(other);
    await guest.locator("#login_password").fill(updatedPassword);
    await guest.getByTestId("login-submit").click();
    await expect(guest.getByTestId("app-shell")).toBeVisible();
    await guest.locator("#profile-current-password").fill(updatedPassword);
    await guest.locator("#profile-new-password").fill(`${updatedPassword}-2`);
    await guest.locator("#profile-confirm-password").fill(`${updatedPassword}-2`);
    await guest.locator("#profile-panel-security form:has(#profile-new-password) button[type=submit]").click();
    await expect(guest.locator("#profile-new-password")).toHaveValue("");
    await guest.goto("/");

    // Reading: marked as new, with the owner, and without anything that changes files
    const entry = guest.getByRole("treeitem", { name: `${folder}, shared by ${username}, New`, exact: true });
    await expect(entry).toBeVisible();
    await entry.locator(".tree-select-btn").click();
    await expect(fileItem(guest, "plan.txt")).toBeVisible();
    await expect(guest.getByTestId("share-new")).toHaveCount(0);
    await fileItem(guest, "plan.txt").click();
    await expect(guest.getByTestId("selection-delete")).toBeDisabled();
    await expect(guest.getByTestId("selection-share")).toHaveCount(0);
    await guest.keyboard.press("Enter");
    await expect(guest.locator("#aceEditor")).toContainText("first plan");
    expect(await guest.evaluate(() => window.ace.edit("aceEditor").getReadOnly())).toBe(true);
    await guest.locator("#editorModal .modal-header .btn-close").click();
    await expect(guest.locator("#editorModal")).toBeHidden();

    // Editing: what is deleted goes to the owner
    await openShare();
    await page.getByTestId("folder-recipient").locator("select").selectOption("write");
    await expect(page.getByTestId("folder-recipients").getByRole("status")).toContainText(other);
    await page.locator("#shareModal .btn-close").click();
    await guest.reload();
    await fileItem(guest, "plan.txt").click();
    await guest.getByTestId("selection-delete").click();
    await expect(guest.locator(".swal2-toast")).toContainText(`recycle bin of ${username}`);
    await expect(fileItem(guest, "plan.txt")).toHaveCount(0);
    const { items } = await page.evaluate(() => Api.get("trash/list"));
    expect(items.map((item) => item.original_path || item.originalPath)).toContain(`Home/${folder}/plan.txt`);
    await assertCleanBrowser();

    // Ending it takes effect with the next request
    await page.getByTestId("shared-links-toggle").click();
    await page.getByTestId("shared-folders").getByRole("button", { name: `Stop Sharing: ${folder}` }).click();
    await confirmDialog(page);
    await expect(page.getByTestId("shared-folders")).toHaveCount(0);
    await page.locator("#sharedLinksModal .btn-close").click();
    await guest.goto("/?path=Home");
    await expect(guest.getByRole("treeitem", { name: "Home", exact: true })).toBeVisible();
    await expect(guest.getByRole("treeitem", { name: folder })).toHaveCount(0);
  } finally {
    await context.close();
    await confirmed(page, "delete", `users/${other}`);
    await page.evaluate((path) => Api.post("rm", { path }), `Home/${folder}`);
  }
});

/** What the system does when another app shares something with the installed app. */
async function shareWithApp(page, { files = [], text = "" }) {
  await page.evaluate(({ items, message }) => {
    const form = document.createElement("form");
    Object.assign(form, { method: "post", enctype: "multipart/form-data", action: `${window.routeBaseUrl}share-target` });
    const input = Object.assign(document.createElement("input"), { type: "file", name: "files", multiple: true });
    const transfer = new DataTransfer();
    for (const [name, content] of items) transfer.items.add(new File([content], name, { type: "text/plain" }));
    input.files = transfer.files;
    form.append(...(items.length ? [input] : []), Object.assign(document.createElement("input"), { name: "text", value: message }));
    document.body.append(form);
    form.submit();
  }, { items: files, message: text });
}

test("the installed app receives shared files, also before signing in, and explains a missing connection", async ({ page, context }) => {
  const assertCleanBrowser = await monitorPage(page);
  const name = `e2e-received-${Date.now()}`;
  const folder = `Home/${name}`;
  const waiting = () => page.evaluate(async () => (await ReceivedFiles.load()).files.length);
  await login(page);
  await page.evaluate((path) => Api.post("mkdir", { path }), folder);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

  const client = await context.newCDPSession(page);
  const { errors, data } = await client.send("Page.getAppManifest");
  expect(errors).toEqual([]);
  for (const { src, sizes } of JSON.parse(data).icons) {
    const width = await page.evaluate(async (url) => (await createImageBitmap(await (await fetch(url)).blob())).width, src);
    expect(`${width}x${width}`).toBe(sizes);
  }

  // Files go to the chosen folder and leave the browser.
  await page.goto(`/?path=${folder}`);
  await shareWithApp(page, { files: [["Foto ä.txt", "one"], ["zwei.txt", "two"]], text: "caption" });
  await expect(page.locator("#receiveModal")).toBeVisible();
  await expect(page.getByTestId("received-files").locator("li")).toHaveCount(2);
  while ((await page.getByTestId("received-path").textContent()) !== `/${folder}`) {
    const current = await page.getByTestId("received-path").textContent();
    const next = current === "/" ? "Home" : name;
    await page.locator("#receiveModal .receive-folders button", { hasText: next }).click();
    await expect(page.getByTestId("received-path")).not.toHaveText(current);
  }
  await page.getByTestId("received-upload").click();
  await expect(fileItem(page, "zwei.txt")).toBeVisible();
  const { content } = await page.evaluate((path) => Api.get("content", { path }), `${folder}/Foto ä.txt`);
  expect(content).toBe("one");
  await expect.poll(waiting).toBe(0);

  // A link shared while signed out is still there after signing in; the folder used last is offered.
  // The answer to a request that is still running would bring the session back.
  await page.goto("/?path=Home");
  await page.waitForLoadState("networkidle");
  await context.clearCookies();
  await shareWithApp(page, { text: "https://example.com/article" });
  await page.locator("#login_username").fill(username);
  await page.locator("#login_password").fill(password);
  await page.getByTestId("login-submit").click();
  await expect(page.locator("#receiveModal")).toBeVisible();
  await expect(page.getByTestId("received-files")).toContainText("Shared text");
  await expect(page.getByTestId("received-path")).toHaveText(`/${folder}`);
  await page.locator("#receiveModal").getByRole("button", { name: "Discard" }).click();
  await expect(page.locator("#receiveModal")).toBeHidden();
  await expect.poll(waiting).toBe(0);
  await page.evaluate((path) => Api.post("rm", { path }), folder);
  await assertCleanBrowser();

  await context.setOffline(true);
  await page.goto("/?path=Home");
  await expect(page.getByRole("heading", { name: "No connection" })).toBeVisible();
  expect(await page.evaluate(() => getComputedStyle(document.body).display)).toBe("grid");
  await context.setOffline(false);
  await page.goto("/?path=Home");
  await expect(page.getByTestId("app-shell")).toBeVisible();
});
