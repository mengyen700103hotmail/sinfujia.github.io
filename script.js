document.addEventListener('DOMContentLoaded', () => {
    const inputField = document.getElementById('inputField');
    const outputField = document.getElementById('outputField');
    const processButton = document.getElementById('processButton');
    const copyButton = document.getElementById('copyButton');

    processButton.addEventListener('click', () => {
        const inputText = inputField.value;
        const lines = inputText.split('\n').map(line => line.trim()).filter(line => line !== '');

        let processedLines = [];
        for (let i = 0; i < lines.length; i++) {
            let processedLine = lines[i].replace(/\s+/g, ',');
            if (i < lines.length - 1) { // 如果不是最後一行
                processedLine += ',';
            }
            processedLines.push(processedLine);
        }

        outputField.value = processedLines.join('');
    });

    copyButton.addEventListener('click', () => {
        outputField.select();
        document.execCommand('copy');
        alert('結果已複製到剪貼簿！');
    });
});