import Employee from "./Employee";

const _title = Symbol('title'); 

class Stuff extends Employee{
    constructor(id,name,title){
        super(id,name)
        this.title=title
    }

    get title(){
        return this[_title]
    }
    set title(value){
        this[_title]=value
    }

    toString(){
        return `${super.toString()} ,Stuff {name:${this[_name]},{id:${this[_id]},title:${this[_title]}}`
    }

}