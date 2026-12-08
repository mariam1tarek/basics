function countGeneral(arr) {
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
  for (let i = 0; i < distinct.length; i++) {
    let count = 0;

    for (let j = 0; j < arr.length; j++) {
      if (distinct[i] == arr[j]) {
        count++;
      }
    }

    console.log(distinct[i] + " -> " + count);
  }
}

countGeneral([1, 2, 3, 1, 3, 6]);
