const fs = require('fs');
const { getFilePath, readFileContent } = require('./utils');

async function createCommand(fileName, text) {
    if (!text) {
        console.log("Error: Text to create cannot be empty.");
        process.exit(1);
    }
    const filePath = getFilePath(fileName);
    let content = await readFileContent(filePath);

    // If file doesn't exist or is empty, start fresh. Otherwise, append with a newline.
    const lineToAppend = (content && content.trim() !== '') ? `\n${text}` : text;

    try {
        await fs.promises.appendFile(filePath, lineToAppend, 'utf8');
        // Read back to get the new line number
        const updatedContent = await fs.promises.readFile(filePath, 'utf8');
        const lines = updatedContent.split('\n').filter(line => line.trim() !== '');
        console.log(`Created record #${lines.length}`);
    } catch (error) {
        console.error(`Error creating record: ${error.message}`);
        process.exit(1);
    }
}

module.exports = { createCommand };