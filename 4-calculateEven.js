function calculateEven(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      sum = sum + arr[i];
    }
  }

  return sum;
}

console.log(calculateEven([1, 4, 2, 5, -1, 8]));
