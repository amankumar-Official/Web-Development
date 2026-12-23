// class Person {
//     constructor() {
//         this.species = "Homo sapiens"
//     }
//     eat() {
//         console.log("Eating")
//     }
//     sleep() {
//         console.log("Sleeping")
//     }
//     work() {
//         console.log("Do nothing")
//     }
// }

// class Engineer extends Person {
//     work() {
//         console.log("Problem solving, Building something")
//     }
// }
// class Doctor extends Person {
//     work() {
//         console.log("Doing delp patient and take care of them")
//     }
// }
// let amanObj = new Engineer()
// let amitObj = new Doctor()


// * super Keyword
class Parent {
    constructor() {
        console.log("Enter parent constructor")
        this.species = "Homo sapiens"
    }
    run() {
        console.log("Running")
    }
}

class Child extends Parent {
    constructor(branch) {
        console.log("Enter child constructor")
        super()
        this.branch = branch
        console.log("Exit child constructor")
    }
}
let obj = new Child("Chemical engg.")

