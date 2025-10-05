/*var price=100
var product="iphone"
var tax=10
console.log(product)
var total=price+tax
console.log(total)

var fruitname="Apple"
var count=5
var price=20
var total=count*price
console.log(total)

var a=10
var b=a++
console.log(b)
console.log(a)

var a=10
var b=++a
console.log(b)
console.log(a)

var a=10
var b=a--
console.log(b)
console.log(a)

var a=10
var b=--a
console.log(b)
let vehicle={
    vehicleType:"fourwheeler",
    colour:"red", 
    brand:"TATA",
}
console.log(vehicle.colour,vehicle.brand)

let admin=true;
admin?console.log("welcome"):console.log("bye")



let trafficlight=""
switch(trafficlight){
    case "red":console.log("stop")
    case "yellow":console.log("wait")
    case "green":console.log("go")
    default:console.log("Invalid data")

}

function* generator(){
    yield 'vicky'
    yield 'viswa'
    yield 'chitra'
}
let itertor=generator()
for(let val of itertor){
    console.log(val)
}

let str="javascript"
for (let char of str){
    console.log(char)
}
let person1={
    uname:"vicky",
    age:32,
    hobbies:["cricket","valleyball"],
    family:{
        total:5,
        brother:3
    },
    Walk(){
        console.log("i am busy");
        
    }
}
for(let key in person1){
    console.log(person1[key]);
    
}

let hobbies=["cricket","football","running"]
let hobbies1=["boxing","writer"]


let newArray=[...hobbies,...hobbies1]
hobbies[1]="baseball"
console.log(newArray,hobbies);

let employeee={
    empid:"iq24",
    empname:"vicky",
    emprole:"software"
}
let employee1={
    ...employeee,empname:"viswa",empsalary:1000,role:"full stack"
}
console.log(employee1)
*

function rest(arr){
    console.log(arr);
    }
rest(1,2,3,4,5)

function rest(a,b,...arr){
    console.log(arr);
    
}
rest(1,2,3,4,5)
//destructing
let arr=[1,2,3,4,5]
let [a,x,f,g]=arr
console.log(f);
console.log(x,g);*
//array method
let arr=[1,29,3,5,35,6]
let pop =arr.pop()
console.log(pop,arr);*

let arr=[1,2,3,4]
let arr1=[5,6,7,]

let tot=arr.concat(arr1)
let newarr=arr.concat(20,30,40)
console.log(tot);
console.log(newarr);*
//silicing

let arr=[1,2,3,4,5,6]
let newarr=arr.slice(2)
let newarr1=arr.slice(1,4)
console.log(newarr,newarr1);*
//falt
let arr=[1,2,3,[4,5,[56,[6,8,]]]]
let arr1=arr.flat()
let arr2=arr.flat(5)
console.log(arr1);
console.log(arr2);*
//fill
let arr=[1,2,3]
let arr1=arr.fill("vicky")
console.log(arr1);*
//sort
let arr=[1,22,33,44,342,147]
arr.sort()
console.log(arr.includes(20));*

//indexof

let arr=[10,20,30,40]
let arr2=arr.indexOf(20)
let arr3=arr.lastIndexOf(40)
console.log(arr2,arr3);*

//Higher order function
//foreach()
//Map()

//foreach()

let fruits=['apple','orange','mango','grapes']
let arr=fruits.forEach(printfruits)

function printfruits(CurrentElement,index){
    console.log(CurrentElement,index);
    
}
//let arr4=fruits.forEach((CElement)=>{
    //console.log(CElement.toLocaleUpperCase());
    
//})
//map()


let arr2=fruits.map((CElement)=>{
    return {fruits:CElement}
})
console.log(arr2);

let arr3=fruits.map((celement,index)=>{
    return {id:index+1,fruits:celement}
})
console.log(arr3);

let arr5=fruits.map(CElement=>CElement.toLocaleUpperCase())
console.log(arr5);

let arr6=fruits.map((CElement)=>{
    return CElement=="apple"
})
console.log(arr6);

//find()-one value,filter()-multiple value

let employee=[{name:"vicky",salary:10000},
    {name:"viswa",salary:12000},
    {name:"chitra",salary:15000}
]
let data=employee.find(val=>
    val.salary>10000)
console.log(data);

let dat1=employee.filter(val=>
    val.salary>10000
)
console.log(dat1);

//sort()

let arr=[1,4,7,23,56]
let arr1=arr.sort((a,b)=>{return a-b})
console.log(arr1);

let arr2=arr.sort((a,b)=>{return b-a})
console.log(arr2);*

//some(),every()

let arr=[1,2,3,4,5]
let arr1=arr.some((ele)=>{
    return ele%2==0
})
console.log(arr1);


let arr2=arr.every((ele)=>{
    return ele%2==0
})
console.log(arr2);*

//reduce()

let arr=[1,2,3,4,5]
let total=0

for (let i=0;i<arr.length;i++){
    total+=arr[i]
}
console.log(total);*

let arr=[1,2,3,4,5]
let total=arr.reduce((accum,ele)=>{
    return accum+ele},0)
console.log(total);*

let employee=[{name:'vicky',salary:1000},
    {name:'viswa',salary:12000},{
        name:'chitra',salary:15000
    }]
let total=employee.reduce((acc,ele)=>{
    return acc+ele.salary
},0)
console.log(total);*

///strind method

let str="hello world"
//console.log(str.charAt(6));
let str1="javascript"
//console.log(str1.charCodeAt(2));
let str2=str.concat(" ",str1);
//console.log(str2);
console.log(str1.includes("u"));
let str3=str1.indexOf("s")
console.log(str3);
let str4=str1.lastIndexOf("v")
console.log(str4);
let str5=str1.repeat(3)
console.log(str5);*


let a="js is a most powerfull language-js"
console.log(a.replace("js","java script"));

console.log(a.replaceAll("js","java script"));*

let arr='1 2 3 4 5'
console.log(arr.split('.'));*


//math object

console.log(Math.abs(2));

console.log(Math.sign(1));*

console.log(Math.sqrt(144))
console.log(Math.cbrt(27));
//power
console.log(2,3);*

let a=[2,3,445,56]
console.log(Math.max(...a));
console.log(Math.min(...a));*

console.log(Math.random(3));


console.log(Math.ceil(2.4));
console.log(Math.floor(2.4));
console.log(Math.round(2.4));
console.log(Math.round(2.8));
console.log(Math.trunc(12.4));
console.log(Math.trunc(12.9));*/

//date object
let date=new Date()
console.log(date);
//get
//console.log(date.getFullYear());
//console.log(date.getMonth()+1);
//console.log(date.getDate());
//console.log(date.getDay());
//console.log(date.getHours());
//console.log(date.getMinutes());
//console.log(date.getSeconds());

//set

console.log(date.setFullYear(2025,5,2));
console.log(date.setDate(3));
console.log(date.toLocaleDateString());
console.log(date.toDateString());


































    















