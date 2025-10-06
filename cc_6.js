class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    discribe() {
        return `${this.name} works in the ${this.department} department` 
    }
}
//let emp1 = new Employee("Sara", "IT")
//console.log(emp1.discribe())
