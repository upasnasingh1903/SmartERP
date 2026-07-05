const togglePassword=document.querySelector("#togglePassword");
const password=document.querySelector("#password");

togglePassword.addEventListener("click",()=>{

const type=password.getAttribute("type")==="password"
?"text":"password";

password.setAttribute("type",type);

togglePassword.innerHTML=type==="password"
?'<i class="fa-solid fa-eye"></i>'
:'<i class="fa-solid fa-eye-slash"></i>';

});

document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

const username=document.getElementById("username").value;
const password=document.getElementById("password").value;

if(username==="admin" && password==="admin123"){

window.location="dashboard.html";

}
else{

alert("Invalid Username or Password");

}

});