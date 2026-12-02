function generateRandomArray(size) {
  const arr = new Int32Array(size);
  for (let i = 0; i < size; i++) {
    arr[i] = Math.floor(Math.random() * 20001) - 10000;
  }
  return arr;
}

function method1Sort(arr) {
  arr.sort();
  return arr[arr.length - 6];
}

function method2TopSix(arr) {
  const top = new Int32Array(6);

  for (let i = 0; i < 6; i++) {
    top[i] = arr[i];
  }
  top.sort((a, b) => b - a);

  for (let i = 6; i < arr.length; i++) {
    const x = arr[i];
    if (x > top[5]) {
      let pos = 5;
      while (pos > 0 && top[pos - 1] < x) {
        top[pos] = top[pos - 1];
        pos--;
      }
      top[pos] = x;
    }
  }
  return top[5];
}

function method3MaxElements(arr) {
  const MIN_VALUE = -2147483648;
  let result = 0;

  for (let k = 0; k < 6; k++) {
    let maxIdx = 0;
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] > arr[maxIdx]) {
        maxIdx = i;
      }
    }
    result = arr[maxIdx];
    arr[maxIdx] = MIN_VALUE;
  }
  return result;
}

function measure(fn, data) {
  const copy = data.slice();
  const start = performance.now();
  const result = fn(copy);
  const end = performance.now();
  return { time: end - start, result };
}

const SIZES = [10000, 100000, 1000000, 10000000, 100000000];
const RUNS = 3;

const table = [];
let totalChecks = 0;

for (const size of SIZES) {
  const data = generateRandomArray(size);

  let sum1 = 0;
  let sum2 = 0;
  let sum3 = 0;
  let res1, res2, res3;

  for (let run = 0; run < RUNS; run++) {
    const m1 = measure(method1Sort, data);
    const m2 = measure(method2TopSix, data);
    const m3 = measure(method3MaxElements, data);

    sum1 += m1.time;
    sum2 += m2.time;
    sum3 += m3.time;
    res1 = m1.result;
    res2 = m2.result;
    res3 = m3.result;
    totalChecks += 3;
  }

  if (res1 !== res2 || res2 !== res3) {
    console.warn(`Увага: результати не збігаються для розміру ${size}: ${res1}, ${res2}, ${res3}`);
  }

  table.push({
    "Розмір вхідних даних": size.toLocaleString("uk-UA").replace(/\s/g, " "),
    "Спосіб 1 (Сортування), мс": (sum1 / RUNS).toFixed(2),
    "Спосіб 2 (Масив), мс": (sum2 / RUNS).toFixed(2),
    "Спосіб 3 (Максимальні елементи), мс": (sum3 / RUNS).toFixed(2),
    "6-й найбільший": res1,
  });
}

console.table(table);
console.log(`Виконано перевірок: ${totalChecks}`);
