import UniPerson from "./UniPerson.js";

const _studentId = Symbol('studentId');
const _guardian = Symbol('guardian');
const _exams = Symbol('exams');
const _fee= Symbol('fee');
 


class Student extends UniPerson{
    constructor({id,name,studentId,guardian}){
        super(id,name)
        this[_studentId]=studentId
        this[_guardian]=guardian
        this[_exams]=[]
        this[_fee]=null

    }


    get studentId(){
        return this[_studentId]
    }

    get guardian(){
        return this[_guardian]  }

    get exams(){
        return this[_exams]
    }

    set exams(value){
            this[_exams]=value
    }
    get fee(){
        return this[_fee]
    }

    set fee(value){
            this[_fee]=value
    }


    addExam(exam){
        this[_exams].push(exam)
    }


    toString(){
        return ` studentId:${this[_studentId]},guardian:${this[_guardian].toString()},exams:${this[_exams]},fee:${this[_fee]}}`
    }

}

export default Student;