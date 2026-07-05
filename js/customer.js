const form=document.getElementById("customerForm");

const addBtn=document.getElementById("addBtn");

const table=document.getElementById("customerTable");

const search=document.getElementById("search");

let customers=JSON.parse(localStorage.getItem("customers"))||[];

addBtn.onclick=()=>{

form.style.display=form.style.display==="grid"
?"none":"grid";

};

function display(){

table.innerHTML="";

customers.forEach((c,index)=>{

table.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${c.name}</td>

<td>${c.phone}</td>

<td>${c.email}</td>

<td>${c.gst}</td>

<td class="action">

<button class="edit">

<i class="fa fa-pen"></i>

</button>

<button class="delete"
onclick="removeCustomer(${index})">

<i class="fa fa-trash"></i>

</button>

</td>

</tr>

`;

});

localStorage.setItem("customers",JSON.stringify(customers));

}

document
.getElementById("saveCustomer")
.onclick=function(){

const customer={

name:name.value,

phone:phone.value,

email:email.value,

gst:gst.value,

address:address.value

};

customers.push(customer);

display();

form.reset();

form.style.display="none";

};

function removeCustomer(i){

customers.splice(i,1);

display();

}

search.onkeyup=function(){

let value=this.value.toLowerCase();

table.innerHTML="";

customers
.filter(c=>c.name.toLowerCase().includes(value))
.forEach((c,index)=>{

table.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${c.name}</td>

<td>${c.phone}</td>

<td>${c.email}</td>

<td>${c.gst}</td>

<td class="action">

<button class="edit">

<i class="fa fa-pen"></i>

</button>

<button class="delete"
onclick="removeCustomer(${index})">

<i class="fa fa-trash"></i>

</button>

</td>

</tr>

`;

});

};

display();