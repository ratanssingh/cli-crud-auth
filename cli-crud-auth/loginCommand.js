const { readUsersFile } = require('./utils');

async function loginCommand(email, password) {
    if (!email || !password) {
        console.log("Error: Email and password are required for login.");
        process.exit(1);
    }

    const existingUsers = await readUsersFile();
    const user = existingUsers.find(u => u.email === email);

    if (user && user.password === password) { // Again, in real-world, compare hashed passwords
        console.log("Login successful");
        process.exit(0); // Exit with 0 for success
    } else {
        console.log("Invalid credentials");
        process.exit(1); // Exit with 1 for failure
    }
}

module.exports = { loginCommand };