/*var input=document.getElementById("input")
var para=document.getElementById("para")

console.log(input)

input.addEventListener('input',()=>{ 
    para.textContent=`Typed name: ${input.value}`;
})

var select=document.getElementById("select")
var paragraph=document.getElementById("paragraph")

select.addEventListener('change',()=>{
    paragraph.textContent=`select name: ${select.value}`;
})*********************/

var button=document.getElementById("button")

console.log(button)
button.addEventListener('mouseover',()=>{
    button.classList.add('buttonHover')
})