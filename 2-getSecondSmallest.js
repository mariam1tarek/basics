function getSecondSmallest(arr) {
  let min = arr[0];
  let second = Infinity;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      second = min;
      min = arr[i];
    }
    else if (arr[i] < second && arr[i] != min) {
      second = arr[i];
    }
  }

  return second;
}

console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));
