document.addEventListener('DOMContentLoaded', () => {
    const inputArea = document.getElementById('input-code');
    const outputArea = document.getElementById('output-code');
    const convertBtn = document.getElementById('convert-btn');
    const saveBtn = document.getElementById('save-btn');
    const statusBar = document.getElementById('status-bar');

    const showStatus = (message, isError = false) => {
        statusBar.textContent = message;
        statusBar.style.display = 'block';
        statusBar.style.color = isError ? '#f85149' : '#c9d1d9';
        statusBar.style.borderColor = isError ? '#f85149' : '#30363d';

        setTimeout(() => {
            statusBar.style.display = 'none';
        }, 5000);
    };

    convertBtn.addEventListener('click', async () => {
        const sourceCode = inputArea.value.trim();
        if (!sourceCode) {
            showStatus('Please enter Selenium code', true);
            return;
        }

        convertBtn.disabled = true;
        outputArea.value = 'Converting...';
        showStatus('Connecting to Ollama...');

        try {
            const response = await fetch('/api/convert', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ source_code: sourceCode })
            });

            const data = await response.json();

            if (data.converted_code) {
                // Remove potential markdown code blocks if the LLM included them
                let code = data.converted_code;
                code = code.replace(/```typescript\n|```ts\n|```javascript\n|```js\n|```/g, '');

                outputArea.value = code.trim();
                saveBtn.disabled = false;
                showStatus('Conversion successful!');
            } else {
                throw new Error(data.error || 'Conversion failed');
            }
        } catch (error) {
            outputArea.value = 'Error: ' + error.message;
            showStatus(error.message, true);
        } finally {
            convertBtn.disabled = false;
        }
    });

    saveBtn.addEventListener('click', async () => {
        const code = outputArea.value;
        const filename = `converted_${Date.now()}.spec.ts`;

        try {
            const response = await fetch('/api/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, filename })
            });

            const data = await response.json();
            if (data.status === 'success') {
                showStatus(`Saved to: ${filename}`);
            } else {
                throw new Error(data.error || 'Failed to save');
            }
        } catch (error) {
            showStatus(error.message, true);
        }
    });
});
