import { HashMap } from "./hashMap.js";

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(test.length());

test.set('apple', 'GREEN');
test.set('dog', 'BROWN');

console.log(test.get('apple'));
console.log(test.get('dog'));

test.set('moon', 'silver'); // triggers resize

console.log(test.length());

console.log(test.keys());
console.log(test.values());
console.log(test.entries());

console.log(test.has('lion'));

test.remove('lion');
console.log(test.has('lion'));

test.clear();
console.log(test.length());