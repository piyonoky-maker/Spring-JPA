/*
커링은 여러 개의 파라미터를 가진 함수를 호출할 경우 파라미터의 수보다
작은 수의 파라미터를 인자로 받으면 누락된 파라미터를 인자로 받을 수 있다.
부분적으로 적용된 함수를 체인으로 계속 생성해 결과적으로 값을 처리하도록 해줌
*/
const greet = function(greeting, name){
  console.log(greeting + ", " + name)
}
greet('Hello', '이순신')

const greet2 = (greeting) => {
  return function(name){
    console.log(greeting + ", " + name)
  }
}
const a = 10;
console.log(typeof a)
//insert here
const greetHello = greet2("안녕!")
console.log(typeof greetHello)
greetHello('김유신')

const greet1 = (greeting) => (name) => {
  console.log(greeting + ", " + name)
}

greet1('Hi')('강감찬')