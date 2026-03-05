const express = require('express');
const axios = require('axios');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434/api/generate';
const MODEL = process.env.MODEL || 'llama3.2';

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

app.post('/api/convert', async (req, res) => {
    const { source_code } = req.body;

    if (!source_code) {
        return res.status(400).json({ error: 'Source code is required' });
    }

    const systemPrompt = `You are an expert test automation engineer. 
    Convert the following Selenium Java (TestNG) code into Playwright TypeScript.
    Rules:
    1. Preserve logical steps and assertions.
    2. Use Playwright best practices (async/await, getBy locators).
    3. Remove explicit Thread.sleep or WebDriverWait unless absolutely necessary for business logic.
    4. Prioritize readability over strict 1:1 mapping.
    5. Return ONLY the code, no markdown block markers unless they are part of the code.
    6. Ensure the output is a valid .ts file.`;

    try {
        const response = await axios.post(OLLAMA_URL, {
            model: MODEL,
            prompt: `${systemPrompt}\n\nSource Code:\n${source_code}`,
            stream: false
        });

        const convertedCode = response.data.response;
        res.json({ converted_code: convertedCode });
    } catch (error) {
        console.error('Ollama Error:', error.message);
        res.status(500).json({ error: 'Failed to convert code using Ollama' });
    }
});

app.post('/api/save', (req, res) => {
    const { code, filename } = req.body;
    
    if (!code || !filename) {
        return res.status(400).json({ error: 'Code and filename are required' });
    }

    const targetDir = path.join(__dirname, 'converted_tests');
    if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir);
    }

    const filePath = path.join(targetDir, filename);
    
    try {
        fs.writeFileSync(filePath, code);
        res.json({ status: 'success', path: filePath });
    } catch (error) {
        console.error('Save Error:', error.message);
        res.status(500).json({ error: 'Failed to save file' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
