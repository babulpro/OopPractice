import UniPerson from "./uniPerson";

const _employeeId = Symbol('employeeId');
const _account = Symbol('account');
const _salary = Symbol('salary');



class Employee extends UniPerson{
    constructor(id,name,employeeId){
        super(id,name,employeeId,account)

        this[_employeeId]=employeeId
        this[_account]=account 
        this[_salary]=null;
        
    }

    get employeeId(){
        return this[_employeeId]
    }
    
    get salary(){
        return this[_salary]
    }   
    set salary(value){
         this[_salary]=value
    }
    toString(){
         
        return `${super.toString()} ,Employee {name:${this[_name]},{id:${this[_id]},employeeId:${this[_employeeId]},account:${this[_account]},salary:${this[_salary]}}`
    }
}


export default Employee;