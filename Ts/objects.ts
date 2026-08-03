interface personInterface {
  name: string;
  age: number;
  greet: () => void;
}

const person: personInterface = {
  name: "John Doe",
  age: 30,
  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old.`,
    );
  },
};

person.greet();
