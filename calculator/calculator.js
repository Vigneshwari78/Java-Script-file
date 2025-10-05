let input=document.querySelector("input")

function add(value){
    input.value+=value
}

function clearVal(){
    input.value=""
}

function deletecharater(){
    input.value=input.value.slice(0,input.value.length-1)
}
function evaluateVal(){
    input.value=eval(input.value)
}