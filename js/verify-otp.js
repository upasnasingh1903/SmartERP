const inputs=document.querySelectorAll(".otp-box input");

inputs.forEach((input,index)=>{

input.addEventListener("keyup",(e)=>{

if(input.value.length===1 && index<5){

inputs[index+1].focus();

}

if(e.key==="Backspace" && index>0 && input.value===""){

inputs[index-1].focus();

}

});

});

let time=60;

const timer=document.querySelector("#timer span");

const resend=document.getElementById("resend");

const interval=setInterval(()=>{

time--;

timer.innerText=time;

if(time<=0){

clearInterval(interval);

document.getElementById("timer").style.display="none";

resend.style.display="inline";

}

},1000);

document.getElementById("otpForm").addEventListener("submit",(e)=>{

e.preventDefault();

let otp="";

inputs.forEach(input=>otp+=input.value);

if(otp==="123456"){

alert("OTP Verified Successfully!");

window.location="verify-otp.html";

}else{

alert("Invalid OTP");

}

});

resend.addEventListener("click",(e)=>{

e.preventDefault();

alert("New OTP Sent Successfully!");

location.reload();

});