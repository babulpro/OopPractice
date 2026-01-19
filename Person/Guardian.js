import Person from "./Person.js";



const _profession = Symbol('profession');
const _income = Symbol('income');  


class Guardian extends Person{
    constructor({name,id,profession,income}){
        super(name,id)
        this[_profession]=profession
        this[_income]=income
    }

    get profession(){
        return this[_profession]
    }

    set profession(value){
        this[_profession]=value
    }
    get income(){
        this[_income]
    }

    set income(value){
        this[_income]=value
    }

    toString(){
         
        return ` profession:${this[_profession]},income:${this[_income]}}`
    }

}

export default Guardian;