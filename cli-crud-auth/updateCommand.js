const fs = require('fs');
const { getFilePath, readFileContent } = require('./utils');

async function updateCommand(fileName, lineNumber, newText) {
    if (isNaN(lineNumber) || lineNumber < 1) {
        console.log("Error: Invalid line number for update.");
        process.exit(1);
    }
    if (!newText) {
        console.log("Error: New text for update cannot be empty.");
        process.exit(1);
    }

    const filePath = getFilePath(fileName);
    const content = await readFileContent(filePath);

    if (content === null) {
        console.log(`No file found: ${fileName}`);
        process.exit(1);
    }

    let lines = content.split('\n');
    // Filter out empty lines at the end before counting and updating
    let actualLines = lines.filter(line => line.trim() !== '');

    if (lineNumber > actualLines.length || lineNumber < 1) {
        console.log(`Error: Line number ${lineNumber} does not exist.`);
        process.exit(1);
    }

    let nonEmtpyCounter = 0;
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim() !== '') {
            nonEmtpyCounter++;
        }
        if (nonEmtpyCounter === lineNumber) {
            lines[i] = newText; // Update the content
            break;
        }
    }
    
    // Write the modified content back to the file
    try {
        await fs.promises.writeFile(filePath, lines.join('\n'), 'utf8');
        console.log(`Updated record #${lineNumber}`);
    } catch (error) {
        console.error(`Error updating record: ${error.message}`);
        process.exit(1);
    }
}

module.exports = { updateCommand };