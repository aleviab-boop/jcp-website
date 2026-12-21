// Sets the admin sign-in for the site.
//   node scripts/hash-password.mjs           prints a bcrypt hash for ADMIN_PASSWORD_HASH
//   node scripts/hash-password.mjs --env     asks for email + password and writes
//                                            ADMIN_EMAIL / ADMIN_PASSWORD_HASH into .env
// The password is typed hidden and never stored, only its hash.
import bcrypt from "bcryptjs";
import fs from "node:fs";
import readline from "node:readline";

const writeEnv = process.argv.includes("--env");

function ask(question, { hidden = false } = {}) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = s => {
      if (!rl.muted) rl.output.write(s);
    };
    rl.question(question, answer => {
      rl.close();
      if (hidden) process.stdout.write("\n");
      resolve(answer.trim());
    });
    rl.muted = hidden;
  });
}

function setEnv(text, name, value) {
  const line = `${name}=${value}`;
  const pattern = new RegExp(`^${name}=.*$`, "m");
  return pattern.test(text) ? text.replace(pattern, () => line) : `${text.replace(/\n?$/, "\n")}${line}\n`;
}

const email = writeEnv ? (await ask("Admin email: ")).toLowerCase() : "";
if (writeEnv && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
  console.error("That doesn't look like an email address.");
  process.exit(1);
}
const password = await ask("Admin password (hidden, at least 12 characters): ", { hidden: true });
if (password.length < 12) {
  console.error("Use at least 12 characters.");
  process.exit(1);
}
const again = await ask("Type it again: ", { hidden: true });
if (again !== password) {
  console.error("The two passwords didn't match. Nothing was saved.");
  process.exit(1);
}
const hash = bcrypt.hashSync(password, 12);

if (writeEnv) {
  const file = new URL("../.env", import.meta.url);
  let text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  text = setEnv(text, "ADMIN_EMAIL", email);
  text = setEnv(text, "ADMIN_PASSWORD_HASH", hash);
  fs.writeFileSync(file, text);
  console.log(`Saved. Sign in at /login with ${email} and the password you just typed.`);
} else {
  console.log(hash);
}
