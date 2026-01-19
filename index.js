import Guardian from "./Person/Guardian.js";
import Student from "./Person/Student.js";
import Address from "./contact/Address.js";
import Contact from "./contact/Contact.js";
import Department from "./univercity/Department.js";

 const guardian =new Guardian({name:"John Doe",id:1,profession:"Engineer",income:50000})

 guardian.blood="O+"
 guardian.contacts =new Contact({id:1,email:"john.doe@example.com",phone:"123-456-7890",alternativePhone:"098-765-4321",address:{
    street:"123 Main St",
    city:"Anytown", }
})

guardian.contacts.address=new Address({
    id:1,
    roadNo:"456",
    city:"Othertown",
    region:"CA",
    country:"USA",
    postalCode:"67890"
})

const student = new Student({name:"Jane Doe",studentId:2,id:2,guardian:guardian})
student.blood="A+"
student.contacts=new Contact({id:2,email:"jane.doe@example.com",phone:"123-456-7890",alternativePhone:"098-765-4321",address:{
    street:"123 Main St",
    city:"Anytown", }
})
student.contacts.address=new Address({
    id:2,
    roadNo:"789",
    city:"Newtown",
    region:"NY",
    country:"USA",
    postalCode:"12345"
})

student.fee=15000
student.addExam({subject:"Math",score:95})
student.addExam({subject:"Science",score:90})
student.department =new Department({id:1,name:"Computer Science",dean:"Dr. Smith",teachers:["Prof. Johnson","Prof. Lee"]})

console.log(student);
console.log(student.contacts.toString());
console.log(student.contacts.address.toString());
// console.log(guardian.contacts.address);


