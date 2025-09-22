const { getFilePath, readFileContent } = require('./utils');

async function listCommand(fileName) {
    const filePath = getFilePath(fileName);
    const content = await readFileContent(filePath);

    if (content === null) {
        console.log(`No file found: ${fileName}`);
        process.exit(1);
    } else {
        const lines = content.split('\n').filter(line => line.trim() !== '');
        if (lines.length === 0) {
            console.log(`File is empty: ${fileName}`);
            console.log(`Total records: 0`);
            return;
        }
        lines.forEach((line, index) => {
            console.log(`${index + 1}. ${line}`);
        });
        console.log(`Total records: ${lines.length}`);
    }
}

module.exports = { listCommand };