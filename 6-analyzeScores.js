function analyzeScores(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }

  let avg = sum / arr.length;

  let above = 0;
  let below = 0;
  let equal = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > avg) {
      above++;
    }
    else if (arr[i] < avg) {
      below++;
    }
    else {
      equal++;
    }
  }

  console.log("Above average: " + above);
  console.log("Below average: " + below);
  console.log("Equal average: " + equal);
}

analyzeScores([8, 5, 1, 3]);
