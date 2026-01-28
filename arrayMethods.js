let arr = ['hey',2,true,40,50,60,80]

arr.pop();
console.log(arr);       // hey,2,true,40,50,60

arr.push('wrong');
console.log(arr);      //hey ,2,true,40,50,60,wrong

arr.shift();
console.log(arr);      //2,true,40,50,60,wrong

arr.unshift('love');
console.log(arr);       //love,2,true,40,50,60,wrong

console.log(arr.slice(2,4));  

arr.splice(1,3,'i am good');
console.log(arr);