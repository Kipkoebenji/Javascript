

function print(value: string | number) {
    if(isString(value)){
      value.toUpperCase()
    }
}

function isString(value: unknown): value is string {
    return typeof value === 'string';
}

console.log(isString('hello')); // true
console.log(isString(42)); // false

//there is more to learn with ts in type predicates, but this is a good start. Type predicates are a powerful feature in TypeScript that allow you to narrow down the type of a variable within a conditional block. By using type predicates, you can create more robust and type-safe code.