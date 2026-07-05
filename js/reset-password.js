const password=document.getElementById("password");
const confirmPassword=document.getElementById("confirmPassword");

password.addEventListener("keyup",checkStrength);

function checkStrength(){

const value=password.value;

const bar=document.getElementById("strengthBar");
const text=document.getElementById("strengthText");

let strength=0;

if(value.length>=8) strength++;

if(/[A-Z]/.test(value)) strength++;

if(/[0-9]/.test(value)) strength++;

if(/[!@#$%^&*]/.test(value)) strength++;

switch(strength){

case 1:
bar.style.width="25%";
bar.style.background="red";
text.innerHTML="Weak Password";
break;

case 2:
bar.style.width="50%";
bar.style.background="orange";
text.innerHTML="Medium Password";
break;

case 3:
bar.style.width="75%";
bar.style.background="#0ea5e9";
text.innerHTML="Good Password";
break;

case 4:
bar.style.width="100%";
bar.style.background="green";
text.innerHTML="Strong Password";
break;

default:
bar.style.width="0";
text.innerHTML="";
}

}

function togglePassword(id,element){

const input=document.getElementById(id);

if(input.type==="password"){

input.type="text";

element.innerHTML='<i class="fa-solid fa-eye-slash"></i>';

}else{

input.type="password";

element.innerHTML='<i class="fa-solid fa-eye"></i>';

}

}

document.getElementById("resetForm").addEventListener("submit",function(e){

e.preventDefault();

if(password.value!==confirmPassword.value){

alert("Passwords do not match.");

return;

}

alert("Password Reset Successfully!");

window.location="index.html";

});