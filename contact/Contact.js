 


const _email = Symbol('email');
const _phone = Symbol('phone');
const _alternativePhone = Symbol('alternativePhone');   
const _address = Symbol('address');
const _id = Symbol('id');

class Contact {
    constructor({id,email,phone,alternativePhone,address}){
        
        this[_id]=id;
        this[_address]=address || null;
        this.email=email || "";
        this.phone=phone || "";
        this.alternativePhone=alternativePhone || "";
    }

    get id(){
        return this[_id]
    }

    get email(){
        return this[_email]
    }

    set email(value){
        this[_email]=value
    }

    get phone(){
        return this[_phone]
    }   
    set phone(value){
        this[_phone]=value
    }

    get alternativePhone(){
        return this[_alternativePhone]
    }
    set alternativePhone(value){
        this[_alternativePhone]=value
    }

    toString(){
        return ` Contact {id:${this[_id]},email:${this[_email]},phone:${this[_phone]},alternativePhone:${this[_alternativePhone]},address:${super.toString()}}`
    }
}

export default Contact;