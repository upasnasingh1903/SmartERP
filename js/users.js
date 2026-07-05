const form=document.getElementById("userForm");
const table=document.getElementById("userTable");
const search=document.getElementById("search");
const showForm=document.getElementById("showForm");

let users=JSON.parse(localStorage.getItem("users"))||[];

showForm.onclick=()=>{

form.style.display=form.style.display==="grid"
?"none":"grid";

};

function render(data=users){

table.innerHTML="";

data.forEach((u,index)=>{

table.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${u.name}</td>

<td>${u.username}</td>

<td>${u.email}</td>

<td>${u.role}</td>

<td>${u.status}</td>

<td class="action">

<button class="edit">
<i class="fa fa-pen"></i>
</button>

<button class="delete"
onclick="removeUser(${index})">
<i class="fa fa-trash"></i>
</button>

</td>

</tr>

`;

});

localStorage.setItem("users",JSON.stringify(users));

}

form.addEventListener("submit",function(e){

e.preventDefault();

users.push({

name:fullName.value,
email:email.value,
username:username.value,
password:password.value,
role:role.value,
status:status.value

});

render();

form.reset();

form.style.display="none";

});

function removeUser(index){

if(confirm("Delete this user?")){

users.splice(index,1);

render();

}

}

search.onkeyup=function(){

const value=this.value.toLowerCase();

render(

users.filter(u=>

u.name.toLowerCase().includes(value)||
u.username.toLowerCase().includes(value)||
u.role.toLowerCase().includes(value)

)

};

render();