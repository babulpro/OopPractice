

const _name = Symbol('name');
const _id = Symbol('id');
const _blood = Symbol('blood');
const _contacts = Symbol('contacts');

class Person{
    constructor(name,id,blood,contacts){
        this[_id]=id
        this[_name]=name;
        this[_blood]=blood
        this[_contacts]=contacts
    }

    get id(){
        return this[_id];
    }


    get name(){
        return this[_name];
    }


    set name(value){
         this[_name]=value
    }



    get blood(){
        return this[_blood]
    }


    set blood(value){
         this[_blood]=value
    }



    get contacts(){
        return this[_contacts]
    }
    
    set contacts(value){
         this[_contacts]=value
    }


    toString(){
        return `Person {name:${this[_name]},{id:${this[_id]}`
    }
}

 export default Person;