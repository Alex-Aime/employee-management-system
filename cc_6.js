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
class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    describe(){
        return `${this.name} manages the ${this.department} department with ${this.teamSize} people`

    }
}
let emp1 = new Employee("Sara", "IT")
let emp2 = new Employee("Jacob", "Accounting")
let emp3 = new Employee("Tim", "Front Desk")
let emp4 = new Employee("Leah", "Sales")

let man1 = new Manager("Barbra", "Accounting", 10)
let man2 = new Manager("Ash", "IT", 22)
let man3 = new Manager("Gary", "Front Desk", 14) 

class Company {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    listEmployees() {
        this.employees.forEach(emp => {console.log(emp.describe())})

    }

}
let theCompany = new Company()


theCompany.addEmployee(emp1)
theCompany.addEmployee(emp2)
theCompany.addEmployee(emp3)
theCompany.addEmployee(emp4)
theCompany.addEmployee(man1)
theCompany.addEmployee(man2)
theCompany.addEmployee(man3)

theCompany.listEmployees()
