import Employee from "./Employee";

const _subject =Symbol('subject');



class Teacher extends Employee{
    constructor(id,name,subject){
        super(id,name)
        this[_subject]=subject
    }

    get subject(){
        return this[_subject]
    }

    set subject(value){
         this[_subject]=value
    }

    toString(){
        super.toString();
        return `Teacher {name:${this[_name]},{id:${this[_id]},subject:${this[_subject]}}`
    }   
}

export default Teacher;