# 🚀 Selenium to Playwright Converter (Local LLM)

A high-performance, deterministic migration tool for converting legacy Selenium Java (TestNG) test suites to modern Playwright (TypeScript/JavaScript). Powered by Local LLM (Ollama) to ensure data privacy and reliable code transformation.

## 🏗️ Architecture (A.N.T. System)

```mermaid
graph TD
    subgraph Layer1 [Layer 1: Architecture]
        SOP[Conversion SOP]
        UIF[UI Flow Doc]
    end

    subgraph Layer2 [Layer 2: Navigation]
        SVR[Express.js Server]
        PROMPT[Prompt Engineer]
    end

    subgraph Layer3 [Layer 3: Tools]
        OLLAMA[Ollama / llama3.2]
        FS[File System / converted_tests]
    end

    User((User)) -->|Paste Java Code| SVR
    SVR -->|Context + Prompt| OLLAMA
    OLLAMA -->|Streamed TS Code| SVR
    SVR -->|Display| User
    User -->|Save| FS
```

## ✨ Key Features
- **Deterministic Conversion:** Uses the B.L.A.S.T. protocol for systematic code transformation.
- **Local Privacy:** No code leaves your machine. All transformations happen via your local Ollama instance.
- **Modern Standards:** Converts `@Test` to `test()`, `@BeforeMethod` to `test.beforeEach`, and legacy locators to Playwright's `getBy*` locators.
- **Asynchronous Logic:** Automatically implements `async/await` patterns and removes redundant explicit waits.
- **Instant Result:** Preview converted code in the UI and save directly to your local workspace.

## 🚀 Quick Start

### Prerequisites
1. **Ollama:** Install [Ollama](https://ollama.ai/) and pull the target model:
   ```bash
   ollama pull llama3.2
   ```
2. **Node.js:** Ensure Node.js (v16+) is installed.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/k6811/Selenium2PlaywrightConverterLocalLLM
   cd Selenium2PlaywrightConverterLocalLLM
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App
1. Start the server:
   ```bash
   node server.js
   ```
2. Open your browser to:
   [http://localhost:3000](http://localhost:3000)

## 🛠️ Data Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (HTML/JS)
    participant B as Backend (Express)
    participant O as Ollama (LLM)

    U->>F: Paste Selenium Java Code
    F->>B: POST /api/convert
    B->>O: Send Prompt + Java Code
    O-->>B: Return Generated TS Code
    B-->>F: Return JSON Response
    F->>U: Display Converted Code
    U->>F: Click "Save to Local"
    F->>B: POST /api/save
    B->>B: Write .spec.ts to /converted_tests
    B-->>F: Success Status
    F->>U: Show Success Notification
```

## ⚖️ Behavioral Rules
- **Readability First:** Priorities idiomatic Playwright code over strict 1:1 line mapping.
- **Deterministic:** Always uses the defined `conversion_sop.md` logic for consistency.
- **Clean Output:** Strips LLM "chatter" and markdown blocks to provide pure code.

## 📂 Project Structure
```text
├── architecture/      # Layer 1: SOPs and Decision Logic
├── tools/             # Layer 3: Engineering scripts
├── converted_tests/   # Output directory for conversions
├── .env               # Configuration (Port, Model Name, etc.)
├── server.js          # Express Backend (Layer 2)
└── app.js             # Frontend Logic
```

---
Built with ❤️ using the **B.L.A.S.T. Protocol**.
