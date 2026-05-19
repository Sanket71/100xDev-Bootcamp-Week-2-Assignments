let counter = 3600 * 13;

const counterUpdateFunction = () => {
  counter++;

  let hours = parseInt(counter / 3600);
  let minutes = parseInt((counter % 3600) / 60);
  let seconds = parseInt(counter % 60);
  console.log(hours + " : " + minutes + " : " + seconds);

  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours == 0) hours = 12;

  console.log(hours + " : " + minutes + " : " + seconds + " " + ampm);
};

setInterval(counterUpdateFunction, 1000);
