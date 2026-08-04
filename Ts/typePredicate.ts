

function print(value: string | number) {
    if(isString(value)){
      value.toUpperCase()
    }
}

function isString(value: unknown): value is string {
    return typeof value === 'string';
}