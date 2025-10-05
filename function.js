/*(function abc()
{
    console.log('hi vicky welcome to java script')
}
abc()

//add function

var a=10
var b=20
 
function add()
{
    console.log(a+b)
}
add()
 
function add(a,b)
{
    console.log(a+b)
}
add(20,4)


var favactor="surya"
var favplayer="virat"
var favmovie="Dragon"

function favorite()
{
    console.log('favorite actor :'+favactor)
    console.log('favorite player :',favplayer)
    console.log('favorite movie :'+favmovie)
}
favorite()

function area(l,b)
{
    console.log(l*b)
}
area(2,10)

//return keyword

function myname()
{
    return 'vicky'
}
a=myname()
console.log(a)


function add(a,b)
{
    return a+b
}
c=add(10,20)
console.log(c)


//if-else condition

if(false)
{
    console.log('vicky')
}
else
{
    console.log('bye')
}

var homework=false

if(homework)
{
    console.log('great job')
}
else{
    console.log('finish your homework')
}

//practice
var cookies=false
if(cookies){
    console.log('would you lika a cookie')
}
else{
    console.log('time more cookies')
}

var color='green'

if(color=='red'){
    console.log('stop')
}
else if(color=='yellow'){
    console.log('ready')
}
else if(color=='green'){
    console.log('go')
}

/*var a=50
if(a%2==0){
    console.log('even')
}
else{
    console.log('odd')
}

var char='i'
if(char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u'){
    console.log('vowels');
}
else {
    console.log('consonant');
}

function username(name,age){
    console.log(`hi ${name} age is ${age}`)
}
username("vicky",20)

function cube(num){
    return (num**2,"vicky",25)
}
console.log(cube(5))
//higher order function
function fun1(){
    console.log("vicky");
}
function fun2(){
    console.log ("viswa")
}
fun1(fun2)
//uncarrying

function add(a,b,c){
    console.log(a+b+c)
}
add(10,30,20)

function add(a){
    return function(b){
        return function(c){
            console.log(a+b+c)
        }
    }
}
add(10)(20)(10)*/

function outerfunction(){
    let variable="i am a good girl"
    function innerfunction(){
        console.log(variable)
    }
    return innerfunction
}
let obj=outerfunction()
obj()

