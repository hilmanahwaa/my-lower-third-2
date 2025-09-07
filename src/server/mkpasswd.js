#!/bin/env node

import { hashSync } from 'bcryptjs'
import { writeFileSync } from 'fs'
import { join } from 'path'
import prompt from 'password-prompt';

const password = await prompt("Type your password       : ", {
    method: "hide"
});
const confirmPassword = await prompt("Type your password again : ", {
    method: "hide"
});

if (password == confirmPassword) try {
    writeFileSync(join(import.meta.dirname, "password.conf"), hashSync(password));
} catch(x) {
    console.error("Cannot save the password");
    process.exit(1);
} else {
    console.error("Password don't match. Run this script again");
    process.exit(1);
}

process.exit(0);