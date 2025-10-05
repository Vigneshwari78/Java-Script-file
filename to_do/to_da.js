/*function manipulate(){
    let newlist=document.createElement("li")
    console.log(newlist);
    
    let input=document.querySelector("input")
    console.log(input.value);
    
    newlist.innerText=input.value

    let orderlist=document.querySelector("ol")
    //orderlist.append(newlist)

    //orderlist.removeChild(orderlist.children[0])
    orderlist.prepend(newlist)
}*/

let image=document.querySelector("img")
//console.log(image);
let para=document.querySelector("p")
image.addEventListener("mouseover",function(){
    image.src="image2.jpeg"
    para.innerText="this is water fall"

})

image.addEventListener("mouseout",function(){
    image.src="image3.jpeg"
    para.innerText="this is save water"
})