// index.js
const fs = require('fs'); 
const path = require('path'); 

// Import command functions
const { readCommand } = require('./readCommand');
const { listCommand } = require('./listCommand');
const { createCommand } = require('./createCommand');
const { updateCommand } = require('./updateCommand');
const { deleteCommand } = require('./deleteCommand');
const { registerCommand } = require('./registerCommand');
const { loginCommand } = require('./loginCommand');

const args = process.argv.slice(2); 

const command = args[0]; 
const fileName = args[1]; 
const lineOrEmail = args[2]; 
const textOrPassword = args[3]; 


const getFilePath = (file) => path.join(__dirname, file);
async function runCommand() {
    switch (command) {
        case 'read':
            await readCommand(fileName);
            break;
        case 'list': 
            await listCommand(fileName);
            break;
        case 'create':
            await createCommand(fileName, lineOrEmail); 
            break;
        case 'update':
            await updateCommand(fileName, parseInt(lineOrEmail), textOrPassword);
            break;
        case 'delete':
            await deleteCommand(fileName, parseInt(lineOrEmail));
            break;
        case 'register':
            await registerCommand(lineOrEmail, textOrPassword);
            break;
        case 'login':
            await loginCommand(lineOrEmail, textOrPassword);
            break;
        default:
            console.log("Unknown command. Supported commands: read, list, create, update, delete, register, login");
            process.exit(1); 
    }
}

runCommand(); 