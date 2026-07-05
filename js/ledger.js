const form=document.getElementById("ledgerForm");
const addBtn=document.getElementById("addLedgerBtn");
const table=document.getElementById("ledgerTable");
const search=document.getElementById("searchLedger");

let ledgers=JSON.parse(localStorage.getItem("ledgers"))||[];

addBtn.onclick=()=>{
form.style.display=form.style.display==="grid"
?"none":"grid";
};

function render(data=ledgers){

table.innerHTML="";

data.forEach((l,index)=>{

table.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${l.name}</td>

<td>${l.group}</td>

<td>₹ ${Number(l.balance).toLocaleString()} ${l.type}</td>

<td>${l.gst}</td>

<td>${l.phone}</td>

<td class="action">

<button class="edit">

<i class="fa-solid fa-pen"></i>

</button>

<button class="delete"
onclick="deleteLedger(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</td>

</tr>

`;

});

localStorage.setItem("ledgers",JSON.stringify(ledgers));

}

form.addEventListener("submit",function(e){

e.preventDefault();

const ledger={

name:ledgerName.value,
group:ledgerGroup.value,
balance:openingBalance.value||0,
type:balanceType.value,
gst:gstNumber.value,
phone:phone.value,
email:email.value,
address:address.value

};

ledgers.push(ledger);

render();

form.reset();

form.style.display="none";

});

function deleteLedger(index){

if(confirm("Delete this ledger?")){

ledgers.splice(index,1);

render();

}

}

search.addEventListener("keyup",function(){

const keyword=this.value.toLowerCase();

const filtered=ledgers.filter(l=>

l.name.toLowerCase().includes(keyword)||
l.group.toLowerCase().includes(keyword)||
l.gst.toLowerCase().includes(keyword)

);

render(filtered);

});

render();