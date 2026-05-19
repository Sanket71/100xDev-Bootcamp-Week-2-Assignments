const fs = require("fs/promises");

async function writeFile() {
  try {
    await fs.writeFile("b.txt", "Hello Promises");
    console.log("File written");
  } catch (err) {
    console.log(err);
  }
}

writeFile();
