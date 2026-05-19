const fs = require("fs/promises");

async function readfile() {
  try {
    const data = await fs.readFile("a.txt", "utf-8");
    console.log(data);
  } catch (err) {
    console.log(err);
  }
}
readfile();

console.log("Hello ");
for (let i = 0; i < 10000000000; i++) {}
