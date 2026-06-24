import { LinkedList } from './linkedList.js';
const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());

console.log(list.size());
console.log(list.head());
console.log(list.tail());
console.log(list.at(2));

console.log(list.contains("snake"));
console.log(list.findIndex("snake"));

list.insertAt(2, "lion", "tiger");
console.log(list.toString());

list.removeAt(3);
console.log(list.toString());
