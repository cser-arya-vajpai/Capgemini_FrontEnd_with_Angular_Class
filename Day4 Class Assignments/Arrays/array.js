const numbers = [1, 2, 3];

numbers.forEach((val) => {
  console.log(val);
});

const nums = [1, 2, 3];

const doubled = nums.map((item) => item * 2);
console.log(doubled);

const values = [1, 2, 3, 4];

const evenNums = values.filter((item) => item % 2 === 0);
console.log(evenNums);

const list = [1, 2, 3];

const total = list.reduce((sum, curr) => sum + curr, 0);
console.log(total);