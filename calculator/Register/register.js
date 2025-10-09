document.getElementById("form-validate").addEventListener('submit',function(event){
    
    event.preventDefault();
    let username=document.getElementById("username").value.trim()
    let email=document.getElementById("email").value.trim()
    let password=document.getElementById("password").value.trim()
    let confirmpassword=document.getElementById("confirmpassword").value.trim() 

    let uNameError=document.getElementById("uName-error")
    let emailError=document.getElementById("mail-error")
    let passwordError=document.getElementById("password-error")
    let confirmpasswordError=document.getElementById("confirmpassword-error")
   
    let isValid=true;
     //Vigneshwari Viswanathan
    let uNamePattern=/^[A-Za-z]+ [A-Za-z]$/;
    //abc@gmail.com
    let emailPattern=/^[a-z0-9]+@[a-z]{4,}.[a-z]{2,}$/
    if(username==""){
        uNameError.innerHTML="Name is Required"
        isValid=false
    }
    else if(!uNamePattern.test(username)){
        uNameError.innerText="Enter your full Name"
        isValid=false
    }
    else if(uNamePattern.test(username)){
        uNameError.innerText=""
        isValid=true
    }
    if(email==""){
        emailError.innerHTML="Email is Required"
        isValid=false
    }
    else if(!emailPattern.test(email)){
        emailError.innerText="Enter the valid email"
        isValid=false
    }
    else if(emailPattern.test(email)){
        emailError.innerText=""
        isValid=true
    }
    if(password==""){
        passwordError.innerHTML="Password is Required"
        isValid=false
    }
    else if (password.length<3 || password.length>10){
        passwordError.innerText="Enter the password Char between 3 to 10"
        isValid=false

    }
    else if (password.length>3|| password.length<10){
        passwordError.innerText=""
        isValid=true

    }
    if(confirmpassword==""){
        confirmpasswordError.innerHTML="Email is Required"
        isValid=false
    }
    else if(confirmpassword !=password){
        confirmpasswordError.innerText="Password not Match"
        isValid=false

    }
    else if(confirmpassword ==password){
        confirmpasswordError.innerText=""
        isValid=true

    }
    if(isValid){
        alert(`Hi ${username}, Welcome to our Website`)
        console.log(username,email,password);
        location.reload()
    }
   
})
