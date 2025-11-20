const order = {
    customername: "john",
    customerphone: 1234567,
    items: ['apple', 'banana', 'orange'],
    //object method / function
    printOrder: function () {
        console.log('this is the order: ' + this.items[0] + ', ' + this.items[1] + ', ' + this.items[2]);
    }

}

// order.customername = "angel";

// console.log(order.customername);

class Test {
    constructor(student, score) {
        this.student = student;
        this.score = score;
    }

    getScore() {
        return this.score;
    }

    getStudent() {
        return this.student;
    }


}

const test1 = new Test("angel", 45); //object instance
const test2 = new Test("riku", 90); // object instance


new Test("sally", 100, "green");

// order.printOrder();

let name = test1.getStudent();
console.log(typeof name);

