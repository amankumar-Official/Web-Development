class Car{
    start(){
        console.log("Car start")
    }
    stop(){
        console.log("Car stopped")
    }
    setBrand(brand){
        this.brand = brand            // this.brand is object of class and literal "brand" is passed argument
    }
}

let BMW = new Car() 
BMW.setBrand("BMW")
let Jaguar = new Car()
Jaguar.setBrand("Land Rover")  


// * Constructor
class Car1{
    constructor (brand){
        console.log("creating new object")
        this.brand = this.brand
    }
}
let Farrari = new Car1() 
let Mercidies = new Car1("ABCD" )