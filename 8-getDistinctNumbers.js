function getDistinctNumbers(arr) {
  let distinct = [];

  for (let i = 0; i < arr.length; i++) {
    let found = false;

    for (let j = 0; j < distinct.length; j++) {
      if (arr[i] == distinct[j]) {
        found = true;
        break;
      }
    }

    if (found == false) {
      distinct[distinct.length] = arr[i];
    }
  }

  console.log("The number of distinct numbers is " + distinct.length);

  let result = "";

  for (let i = 0; i < distinct.length; i++) {
    result = result + distinct[i] + " ";
  }

  console.log("The distinct numbers are: " + result);
}

getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);
