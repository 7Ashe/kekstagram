//Типы данных -примитивные значения, сравниваются по значению
const num = 1;
const str = 'Ashborn';
const und = undefined;
const nu = null;
const sym = Symbol('desc');
const bool = true;

//Обьектные типы данных - сложные обьектные типы сравниваются по ссылке
const obj = {};
const arr = [];

//ПРИМЕР

const num1 = 1;
const num2 = 1;

console.log(num1 === num2); // вывод - true


const obj1 = {};
const obj2 = {};

console.log(obj1 === obj2); // вывод - false
