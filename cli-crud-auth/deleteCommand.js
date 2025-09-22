const fs = require('fs');
const { getFilePath, readFileContent } = require('./utils');

async function deleteCommand(fileName, lineNumber) {
    if (isNaN(lineNumber) || lineNumber < 1) {
        console.log("Error: Invalid line number for delete.");
        process.exit(1);
    }

    const filePath = getFilePath(fileName);
    const content = await readFileContent(filePath);

    if (content === null) {
        console.log(`No file found: ${fileName}`);
        process.exit(1);
    }

    let lines = content.split('\n');
    let actualLines = lines.filter(line => line.trim() !== '');

    if (lineNumber > actualLines.length || lineNumber < 1) {
        console.log(`Error: Line number ${lineNumber} does not exist.`);
        process.exit(1);
    }
    let newLines = [];
    let nonEmtpyCounter = 0;
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim() !== '') {
            nonEmtpyCounter++;
            if (nonEmtpyCounter === lineNumber) {
                continue; // Skip this line (effectively delete it)
            }
        }
        newLines.push(lines[i]); // Keep all other lines
    }

    try {
        await fs.promises.writeFile(filePath, newLines.join('\n'), 'utf8');
        console.log(`Deleted record #${lineNumber}`);
    } catch (error) {
        console.error(`Error deleting record: ${error.message}`);
        process.exit(1);
    }
}

module.exports = { deleteCommand };