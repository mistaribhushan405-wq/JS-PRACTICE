//CHAPTER 2

/* console.log("Welcome to driving school");
let age = Number(prompt("Enter your age"));
console.log(age > 18 ? "you can drive" : "you cannot drive");

let boy = Number(prompt("Enter your age"));
if (boy == 0) {
  console.log("Go to home");
} else if (boy > 1 && boy < 17) {
  console.log("You cannot Drive");
} else if (boy >= 18) {
  console.log("You can drive");
}

let age = Number(prompt("Enter your age"));
if(age>=10 && age<=20){
    console.log("Age lies between 10 to 20")
}
console.log("age does not lies between 10 and 20")

let num1 = Number(prompt("Enter your number"));
if (num1 % 2 === 0 && num1 % 3 === 0) {
  console.log("Num1 is divisible by 2 an 3");
} else {
  console.log("Not divisible by 2 an 3");
}

const obj= {
  name:"Yash Mistari",
  phone_number:"8793777629",
  marks:"6564"
}
console.log(obj)*/

// CHAPTER 1

/*  let name = "Bhushan";
let result = name + 10;
console.log(name);
console.log(result);
console.log(typeof name);

const obj = {
  name: "Yash",
  marks: "10",
};
obj.role = "manager";
console.log(obj);

const dictionary = {
  name: "A value to identified someone",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
};
console.log("Name:", dictionary.name);
console.log("Two:", dictionary.two);
console.log("Three:", dictionary.three);
console.log("Three:", dictionary.four);
console.log("Five:", dictionary.five);  */

//CHAPTER 3

/*let a = Number(prompt("Enter your number"));
for (i = 1; i <= 10; i++) {
  console.log(a * i);
}

let b = {
  name: "Yash Mistari",
  phone_number: "8793777629",
  marks: "6564",
};
for (const key in b) {
  if (!Object.hasOwn(b, key)) continue;

  const element = b[key];
}
console.log(key);

let obj = {
  harry: 98,
  shubham: 70,
  rohan: 90,
  aakash: 60,
};
for(i=0;i<=0;i++){
  console.log("obj=",obj);
}

let obj = {
  harry: 98,
  shubham: 70,
  rohan: 90,
  aakash: 60,
};
for (const key in obj) {
  if (!Object.hasOwn(obj, key)) continue;

  const element = obj[key];
  console.log("marks of " + key + " are " + element);

}

const correct_number = Number(prompt("Enter correct  number"));
let user_number = Number(prompt("Enter your number"));
if (user_number !== correct_number) {
  console.log("Try again");
} else {
  console.log("The Number is correct");
}


function findMean(numbers) {
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
  }

  return sum / numbers.length;
}

// Example
let arr = [10, 20, 30, 40, 50];
let mean = findMean(arr);

console.log("Mean =", mean);*/

//CHAPTER 4

/*let name = "Yash Mistari";
console.log(typeof name);
console.log(name);
console.log(name.length);
let name2 = 'yash';
console.log(`my name is ${name2}`);
console.log(typeof name2);
let name=`adam D\r'Angelo`;
console.log(name);

let name = "Bhushan_Bhai";
let sur = "Mistari";
console.log(name.toUpperCase());
console.log(name.toLowerCase());
console.log(name.slice(2, 5));
console.log(name.replace("h","o"));
console.log(name.concat( " ",sur));
console.log(name.trim());
console.log(name.includes("abi"));
let str='BHuHgan'
console.log(str.toLowerCase())
let rs="Please give rs \n1000"
console.log(rs)
console.log("har\"".length)*/

//CHAPTER 5

let arr = [21, 32, 43, 54, 65];
let arr2=[777,89]
/*console.log(typeof arr);
console.log(arr[0]);
arr[0] = 100;
console.log(arr);
console.log(arr.toString());
console.log(arr.join("-"));
console.log(arr.pop());
console.log(arr.push(8));
console.log(arr);
console.log(arr.shift());
console.log(arr.unshift(9));
console.log(arr);
console.log(delete arr[4]);
console.log(arr);*/
// console.log(arr.concat(arr2))
// console.log(arr.sort());
// console.log(arr.reverse());
console.log(arr.splice(1,2,101,102));
console.log(arr)
console.log(arr.length)
