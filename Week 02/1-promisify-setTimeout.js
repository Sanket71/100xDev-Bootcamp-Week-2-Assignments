// write a function that returns a promise that resolve aftern seconds have passed, where n is passed as an argument to thefunction
function wait(n) {
  let p = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve();
    }, n * 1000);
  });
  return p;
}

module.exports = wait;
