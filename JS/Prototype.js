// * Self created prototype method in JS
const student = {
    fullName: "Aman",
    marks: 87.16,
    printMarks: function () {
        console.log("marks = ", this.marks)        // student.marks
    }
}


// * User created prototype(object) method in JS
const employee = {
    calcTax1() {
        console.log("tax rate is 10%")
    },                                                // ** calcTax1() is similar to calcTax2: functoin()
    calcTax2: function () {
        console.log("tax rate is 20%")
    }
}
const Arjun = {
    salary: 60000,
}
const Rohit = {
    salary: 55000,
}
const Aman = {
    salary: 70000,
}
const Abhi = {
    salary: 65000,
}
const Aditya = {
    salary: 40000,
}
Arjun.__proto__ = employee
Rohit.__proto__ = employee
Aman.__proto__ = employee
Abhi.__proto__ = employee
Aditya.__proto__ = employee



const employee1 = {                             // prototype method
    calcTax() {
        console.log("tax rate is 28%");
    },
};
const Amit = {                                 // object method
    salary: 350000,
    calcTax() {
        console.log("tax rate is 18%");
    },
};

Amit.__proto__ = employee1;
