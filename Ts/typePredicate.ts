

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