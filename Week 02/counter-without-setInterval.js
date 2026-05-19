let counter = 0;

function counterUpdateFunction() {
  counter++;
  console.log(counter);

  setTimeout(counterUpdateFunction, 1000);
}

counterUpdateFunction();
