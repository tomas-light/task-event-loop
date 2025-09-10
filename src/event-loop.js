console.log(1);

new Promise((resolve) => {
  console.log(2);
  resolve();
});

console.log(3);

setTimeout(() => {
  console.log(4);
});

Promise.resolve(5).then((x) => {
  console.log(x);
});

console.log(6);
