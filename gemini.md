# 📜 Project Constitution: Gemini.md

## 🏁 Project Vision
A deterministic converter for migrating Selenium Java (TestNG) test suites to Playwright (JS/TS) using Local LLM capabilities. The system features a UI for input and provides results both within the interface and as local files.

## 🛠️ Data Schemas
### Input Payload (Java Source)
```json
{
  "source_code": "string",
  "filename": "string",
  "target_framework": "playwright",
  "target_language": "typescript"
}
```

### Output Payload (Translated Code)
```json
{
  "converted_code": "string",
  "status": "success | error",
  "warnings": ["string"],
  "model_used": "string"
}
```

## ⚖️ Behavioral Rules
1. **Source Preservation:** Original logic must be preserved exactly unless the Selenium equivalent in Playwright is fundamentally different.
2. **Readability First:** Prioritize clean, idiomatic Playwright (JS/TS) over strict 1:1 mapping.
3. **Deterministic Scripts:** Tools in `tools/` must be pure functions where possible.
4. **No Placeholders:** LLM must avoid `TODO` or `PLACEHOLDER` comments in the output unless explicitly requested.
5. **UI Integration:** The system must accept input via a web interface and display/save conversion results.

## 🏛️ Architectural Invariants
- Use the A.N.T. (Architecture, Navigation, Tools) 3-layer system.
- All intermediate data must be stored in `.tmp/`.
- Local LLM via Ollama is the primary inference engine.
