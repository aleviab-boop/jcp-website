// Prints a bcrypt hash for ADMIN_PASSWORD_HASH.
// Usage: node scripts/hash-password.mjs            (prompts, input hidden)
import bcrypt from "bcryptjs";
import readline from "node:readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
rl._writeToOutput = s => { if (!rl.muted) rl.output.write(s); };
rl.question("Admin password: ", password => {
  rl.close();
  process.stdout.write("\n");
  if (password.length < 12) {
    console.error("Use at least 12 characters.");
    process.exit(1);
  }
  console.log(bcrypt.hashSync(password, 12));
});
rl.muted = true;
