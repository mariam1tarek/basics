function assignGrades(arr) {
  let best = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > best) {
      best = arr[i];
    }
  }
  for (let i = 0; i < arr.length; i++) {
    let grade;

    if (arr[i] >= best - 0) {
      grade = "A";
    }
    else if (arr[i] >= best - 20) {
      grade = "B";
    }
    else if (arr[i] >= best - 30) {
      grade = "C";
    }
    else if (arr[i] >= best - 40) {
      grade = "D";
    }
    else {
      grade = "F";
    }

    console.log("Student " + (i + 1) +
      " score is " + arr[i] +
      " and grade is " + grade);
  }
}

assignGrades([40, 55, 70, 58]);
