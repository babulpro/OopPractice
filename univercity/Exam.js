const _id=Symbol('id');
const _subject=Symbol('subject');
const _passMark=Symbol('passMark');

class Exam{
    constructor(id,subject,passMark){
        this[_id]=id;
        this[_subject]=subject || null;
        this[_passMark]=passMark || 33;
    }
    get id(){
        return this[_id];
    }
    get subject(){
        return this[_subject];
    }
    set subject(value){
        this[_subject]=value;
    }   
    get passMark(){
        return this[_passMark];
    }
    set passMark(value){
        this[_passMark]=value;
    }
    toString(){
        return `Exam {id:${this[_id]},subject:${this[_subject]},passMark:${this[_passMark]}}`
    }
}

export default Exam;
