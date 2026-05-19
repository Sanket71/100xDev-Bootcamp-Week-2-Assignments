let counter = 0;

const counterUpdateFunction = () => {
  counter++;
  console.log(counter);
};

setInterval(counterUpdateFunction, 1000);
