const person = {
    name: "Benjamin",
    age: 25,
    city: "New York"
}

person["country"] = "KEN"; // Adding a new property to the person object
person.age = 30; // Updating the age property of the person object

let key = "age";

if(key in person){
    console.log(`The key ${key} exists in the person object: ${person[key]}`);
}else{
    console.log(`The key ${key} does not exist in the person object`);
}

//key is written in string format, so it will check if the key exists in the object or not. If it exists, it will return true, otherwise false.

const user = {
  name: "Benjamin",
};

console.log("toString" in user); // true

//The in operator doesn't just check an object's own properties—it also checks properties inherited from its prototype.