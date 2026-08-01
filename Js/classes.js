//Classes in js

//I'll do a simple class for demo

class Products{
    constructor(name,price){
        this.name = name;
        this.price = price;
    }

    displayProducts(){
        console.log(`The product name is ${this.name} and the price is ${this.price}`);
    }

    totalPrice(tax){
        return this.price + (this.price * tax);
    }
}

const product1 = new Products("Mac", 1200)
const tax = 0.05

product1.displayProducts();
console.log(`The total price with tax is ${product1.totalPrice(tax)}`);

//there is i more to learn about classes