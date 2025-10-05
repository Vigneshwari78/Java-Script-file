/*for(count=1;count<=10;count=count+1)
{
    console.log(count)

}
for (i=1;i<=10;i=i+2){
    console.log(i)
}
for (i=10;i>=1;i=i-1){
    console.log(i)
}
for(i=1;i<=10;i=i+1){
    if(i%2==0){
        console.log(i)
    }
}
for (i=1;i<=10;i=i+1){
    console.log(i+"*2="+i*2)
}
let num=1234
let sum=0
while(num>0){
    last=num%10
    num=num/10
    sum=sum+last
    console.log(sum)
}*
//object methods
//object ctreate
let person={
    name:"vikcy",
    age:23,
    salary:1000
}
let newobj=Object.create(person)
console.log(newobj);
console.log(newobj.__proto__);
console.log(newobj.salary);
//object assign
let newobj1=Object.assign(person,{
    role:"software engineer",
    dept:"be"
})
console.log(newobj1);
//object entries

let multi=Object.entries(person)
console.log(multi);
//from entries

let normal=Object.fromEntries(multi)
console.log(normal);

let key=Object.keys(person)
console.log(key);

let value=Object.values(person)
console.log(value);

Object.freeze(person)
person.name='java'
console.log(person);

console.log(Object.isFrozen(person));*

//function call,apply, bind

let employee={
    name:"vicky",
    id:"IQ23",
    Intro:function(a,b){
        console.log(a+b);
        console.log(this.name);
        }
}
employee.Intro(2,4)*

let employee={
    pfname:'viswa',
    plname:'vicky'
}

let employee1={
    intro:function(a,b){
        console.log(this.pfname+' '+this.plname);
        console.log(a+b);
        }
}
employee1.intro.call(employee,10,20)*

//deep copy

let arr={name:'vicky',Age:25}
let arr2={name:'viswa',age:30}

arr2.name='chitra'
console.log(arr,arr2);*

//shallow copy

let arr={name:'vicky',age:29,role:"python developer",
    hobbies:{
        cricket:'virat',
        football:'ronalldo'
    }
}
let arr2={...arr,hobbies:{...arr.hobbies}}
arr.name="viswa"
arr.hobbies.cricket='koli'
console.log(arr,arr2);*

//async and sync

function f1(){
    console.log("first");
    }
function f2(){
    console.log("second");
    
}
function f3(){
    console.log("third");
    
}
f1()
setTimeout(f2,2000)
setTimeout(f3,3000)*

//promise


let newpromise=new Promise((resolve, reject) => {
    let datareceived=false
    if(datareceived){
        resolve("data received")
    }
    else{
        reject("data not received")
    }
})
//newpromise.then(console.log()).catch(console.log());
newpromise.then((message)=>{
    console.log("success"+message)
})
.catch((error)=>{
    console.log("failure"+error);
    
})*

let newpromise=new Promise((fullfill,failure) => {
    let datareceived=false
    if(datareceived){
        fullfill('data received')
    }
    else{
        failure('data not received')
    }
})
async function execute(){
    try{
    let mypromise=await newpromise
    console.log(mypromise);
    }
    catch(error){
        console.log(error);
        
    }
    finally{
        console.log("completed");
        
    }

}
execute()*/
//fetch

fetch('https://mocki.io/fake-json-api')
.then((response)=>{
    if(!response.ok){
        throw new Error("data naot received")
    }
    else{
        return response.json()
    }
})
.then((data)=>{
    console.log(message);
    
})
.catch((error)=>{
    console.log(error.message);
    
})