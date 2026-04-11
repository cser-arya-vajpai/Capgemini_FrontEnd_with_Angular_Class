const user = {
  name: "Arya",
  age: 22,
  address: {
    city: "Jaipur",
    country: "India"
  },
  show() {
    console.log(this.name, this.age);
  }
};

const { name, age } = user;
console.log(name, age);

const arr = [10, 20, 30, 40];

const [a, b, , c] = arr;
console.log(a, b, c);

const arrCopy = [...arr];
console.log(arrCopy);

const objCopy = { ...user };
console.log(objCopy);

function test(x, ...rest) {
  console.log(x);
  console.log(rest);
}

test(1, 2, 3, 4);