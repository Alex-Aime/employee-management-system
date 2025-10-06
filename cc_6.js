class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    describe() {
        return `${this.name} works in the ${this.department} department` 
    }
}
//let emp1 = new Employee("Sara", "IT")
//console.log(emp1.describe())
class Manger extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    describe(){

    }
}