document
.getElementById("forgotForm")
.addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("email").value;

if(email===""){

alert("Please enter your registered email.");

return;

}

alert("OTP has been sent to "+email);

window.location="verify-otp.html";

});