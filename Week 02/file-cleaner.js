const fs = require("fs/promises");

async function cleanFile() {
  try {
    const data = await fs.readFile("c.txt", "utf-8");
    console.log(data);

    const words = data.trim().split(/\s+/);
    console.log(words);

    console.log(words.join(" "));
    const sentence = words.join(" ");

    await fs.writeFile("c.txt", sentence);
    console.log("File is written");
  } catch (err) {
    console.log(err);
  }
}

cleanFile();
