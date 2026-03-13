"use strict";
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}
async function main() {
    const firstName = await ask('First Name: ');
    const lastName = await ask('Last Name: ');
    const phoneNumber = await ask('Phone Number: ');
    console.log('\nEnter interests as key:value pairs (e.g. sport:soccer).');
    console.log('Type "done" when finished.\n');
    const interests = {};
    let entry = '';
    while (entry !== 'done') {
        entry = await ask('Interest (key:value): ');
        if (entry !== 'done') {
            const [key, ...rest] = entry.split(':');
            if (key && rest.length) {
                interests[key.trim()] = rest.join(':').trim();
            }
            else {
                console.log('Invalid format. Use key:value');
            }
        }
    }
    const person = { firstName, lastName, phoneNumber, interests };
    console.log('\n--- Result ---');
    console.log(JSON.stringify(person, null, 2));
    rl.close();
}
main();
