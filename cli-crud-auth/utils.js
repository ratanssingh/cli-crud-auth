const fs = require('fs');
const path = require('path');

// Helper function to get file path
const getFilePath = (file) => path.join(__dirname, file);

// Helper function to read file content
async function readFileContent(filePath) {
    try {
        return await fs.promises.readFile(filePath, 'utf8');
    } catch (error) {
        if (error.code === 'ENOENT') { // ENOENT means "Error NO ENTry" (file not found)
            return null; // Indicate file not found
        }
        throw error; // Re-throw other errors
    }
}

// Helper function to read users file
async function readUsersFile() {
    const usersFilePath = getFilePath('users.txt');
    const content = await readFileContent(usersFilePath);
    if (content === null) {
        return []; // No users file, return empty array
    }
    // Parse each line as a JSON object
    return content.split('\n')
                  .filter(line => line.trim() !== '')
                  .map(line => {
                      try {
                          return JSON.parse(line);
                      } catch (e) {
                          console.error(`Warning: Could not parse user line: ${line}. Error: ${e.message}`);
                          return null; // Skip malformed lines
                      }
                  })
                  .filter(user => user !== null);
}

module.exports = { getFilePath, readFileContent, readUsersFile };