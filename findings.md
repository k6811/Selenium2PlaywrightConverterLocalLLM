# 🔍 Project Findings & Research

## Initial State
- Project initiated based on `B.L.A.S.T.md`.
- Objective: Selenium Java -> Playwright (JS/TS) using Local LLM.

## Discoveries
- **Integration Target:** TestNG Selenium Java.
- **UI Requirement:** Web-based interface for code entry.
- **Output:** Both UI display and directory-based file storage.
- **Conversion Philosophy:** Prioritize readability over 1:1 mapping.
- **Conversion Patterns:**
    - Use `async/await`.
    - Replace `Thread.sleep` and explicit waits with Playwright's auto-waiting.
    - Transition to `getByRole`, `getByText`, etc.
    - Map `@Test` to `test('name', async ({ page }) => { ... })`.
    - Map `@BeforeMethod` to `test.beforeEach`.
- **Connectivity:** Ollama verified running at `http://localhost:11434`. Model `llama3.2` available.

## Constraints
- Must use Local LLM (Ollama).
- Target language: JavaScript/TypeScript.
- Source language: Java (TestNG + Selenium).
