const fs = require('fs');
const { getFilePath, readFileContent, readUsersFile } = require('./utils');

async function registerCommand(email, password) {
    if (!email || !password) {
        console.log("Error: Email and password are required for registration.");
        process.exit(1);
    }

    const usersFilePath = getFilePath('users.txt');
    const existingUsers = await readUsersFile();

    if (existingUsers.some(user => user.email === email)) {
        console.log("User already exists");
        process.exit(1); // Exit with non-zero code for error
    }

    const newUser = { email, password }; // In a real app, hash the password!
    const userJson = JSON.stringify(newUser);

    try {
        // Append with a newline if the file exists and is not empty
        const fileExists = await fs.promises.access(usersFilePath, fs.constants.F_OK).then(() => true).catch(() => false);
        const content = fileExists ? await fs.promises.readFile(usersFilePath, 'utf8') : '';
        const prefix = (content.trim() !== '' && fileExists) ? '\n' : '';

        await fs.promises.appendFile(usersFilePath, `${prefix}${userJson}`, 'utf8');
        console.log(`Registered ${email}`);
    } catch (error) {
        console.error(`Error registering user: ${error.message}`);
        process.exit(1);
    }
}

module.exports = { registerCommand };