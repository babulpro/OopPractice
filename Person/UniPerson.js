import Person from "./Person.js";

const _department = Symbol('department');
const _account = Symbol('account');

class UniPerson extends Person{
    constructor(id,name,department,account){
        super(id,name)
        this[_department]=null
        this[_account]=null
    }

    get department(){
        return this[_department]
    }

    set department(value){
         this[_department]=value
    }

    get account(){
        return this[_account]
    }   
    set account(value){
         this[_account]=value
    }


    toString(){
        
        return `${super.toString()} ,UniPerson {name:${this[_name]},{id:${this[_id]},department:${this[_department]},account:${this[_account]}}`
    }

}

    export default UniPerson;