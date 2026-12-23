let DATA = "Secret information "
class User {
    constructor(name, email) {
        this.name = name
        this.email = email
    }

    viewData() {
        console.log("data=", DATA)
    }
}
let student1 = new User("Aman", "abc12@gmail.com")
let student2 = new User("Amit", "amit12@gmail.com")
let teacher1 = new User("Dean", "dean34@gmail.com")
let teacher2 = new User("HOD", "hod54@gmail.com")


class Admin extends User {
    // constructor(name, email) {
    //     super(name, email)
    // }
    editData() {
        DATA = "This is new edited value"
    }
}
let admin1 = new Admin("Admin", "admin@gmail.com")  