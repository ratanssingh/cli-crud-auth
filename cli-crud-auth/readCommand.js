const { getFilePath, readFileContent } = require('./utils');

async function readCommand(fileName) {
    const filePath = getFilePath(fileName);
    const content = await readFileContent(filePath);

    if (content === null) {
        console.log(`No file found: ${fileName}`);
        process.exit(1);
    } else {
        const lines = content.split('\n').filter(line => line.trim() !== ''); // Filter out empty lines
        if (lines.length === 0) {
            console.log(`File is empty: ${fileName}`);
            return;
        }
        lines.forEach((line, index) => {
            console.log(`${index + 1}. ${line}`);
        });
    }
}

module.exports = { readCommand };