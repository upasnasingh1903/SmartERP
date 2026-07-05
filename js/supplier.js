const form=document.getElementById("supplierForm");
const table=document.getElementById("supplierTable");
const showForm=document.getElementById("showForm");
const search=document.getElementById("search");

let suppliers=JSON.parse(localStorage.getItem("suppliers"))||[];

showForm.onclick=()=>{
form.style.display=form.style.display==="grid"?"none":"grid";
};

function display(data=suppliers){

table.innerHTML="";

data.forEach((s,index)=>{

table.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${s.name}</td>

<td>${s.contact}</td>

<td>${s.phone}</td>

<td>${s.gst}</td>

<td>${s.city}</td>

<td>₹ ${Number(s.balance).toLocaleString()}</td>

<td class="action">

<button class="edit">
<i class="fa fa-pen"></i>
</button>

<button class="delete"
onclick="removeSupplier(${index})">
<i class="fa fa-trash"></i>
</button>

</td>

</tr>

`;

});

localStorage.setItem("suppliers",JSON.stringify(suppliers));

}

form.addEventListener("submit",function(e){

e.preventDefault();

const supplier={

name:name.value,
contact:contact.value,
phone:phone.value,
email:email.value,
gst:gst.value,
pan:pan.value,
city:city.value,
state:state.value,
balance:balance.value,
address:address.value

};

suppliers.push(supplier);

display();

form.reset();

form.style.display="none";

});

function removeSupplier(index){

if(confirm("Delete this supplier?")){

suppliers.splice(index,1);

display();

}

}

search.addEventListener("keyup",function(){

const keyword=this.value.toLowerCase();

const result=suppliers.filter(s=>
s.name.toLowerCase().includes(keyword)||
s.city.toLowerCase().includes(keyword)||
s.gst.toLowerCase().includes(keyword)
);

display(result);

});

display();