function containsValue(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == target) {
      return "Yes";
    }
  }

  return "No";
}

console.log(containsValue([8, 0, 1, 5], 1));
