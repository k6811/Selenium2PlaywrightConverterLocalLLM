# 🖥️ UI Navigation & Flow

## 🏗️ Architecture
- **Frontend:** Vanilla HTML/JS/CSS.
- **Backend:** Node.js + Express.
- **LLM Engine:** Local Ollama (Model: llama3.2).

## 🌊 Application Flow
1. **User Input:** User pastes Selenium Java code into the left panel.
2. **Trigger:** User clicks "Convert to Playwright".
3. **API Request:**
   - Frontend calls `POST /api/convert`.
   - Backend constructs a system prompt with the source code.
   - Backend forwards to Ollama `http://localhost:11434/api/generate`.
4. **Processing:** Ollama generates the TypeScript equivalent.
5. **Response:** Backend returns JSON with `converted_code`.
6. **Display:** Frontend cleans the response (removes ``` blocks) and displays it in the right panel.
7. **Action:** User can click "Save to Local" to write the file to the `./converted_tests/` directory.

## 🛠️ Error Handling
- **Ollama Offline:** Server returns 500 with a descriptive error.
- **Invalid Code:** LLM attempts a best-effort conversion; user reviews output.
- **Empty Input:** UI prevents submission.
