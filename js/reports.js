const customers =
JSON.parse(localStorage.getItem("customers")) || [];

const suppliers =
JSON.parse(localStorage.getItem("suppliers")) || [];

const items =
JSON.parse(localStorage.getItem("items")) || [];

document.getElementById("customerCount").innerHTML =
customers.length;

document.getElementById("stockCount").innerHTML =
items.length;

document.getElementById("salesTotal").innerHTML =
"₹ 2,45,000";

document.getElementById("purchaseTotal").innerHTML =
"₹ 1,75,000";

const table =
document.getElementById("reportTable");

document.getElementById("generateReport").onclick =
function(){

table.innerHTML="";

const type =
document.getElementById("reportType").value;

let data=[];

switch(type){

case "customer":
data=customers.map((c,i)=>({

id:i+1,
name:c.name,
type:"Customer",
date:"-",
amount:"-",
status:"Active"

}));
break;

case "supplier":
data=suppliers.map((s,i)=>({

id:i+1,
name:s.name,
type:"Supplier",
date:"-",
amount:"-",
status:"Active"

}));
break;

case "stock":
data=items.map((item,i)=>({

id:i+1,
name:item.name,
type:"Stock",
date:"-",
amount:item.stock,
status:"Available"

}));
break;

default:

data=[

{

id:1,
name:"Sample Report",
type:type,
date:new Date().toLocaleDateString(),
amount:"₹ 0",
status:"Generated"

}

];

}

data.forEach(r=>{

table.innerHTML+=`

<tr>

<td>${r.id}</td>

<td>${r.name}</td>

<td>${r.type}</td>

<td>${r.date}</td>

<td>${r.amount}</td>

<td>${r.status}</td>

</tr>

`;

});

};

document.getElementById("generateReport").click();

document.getElementById("exportCSV").onclick=function(){

let csv="ID,Name,Type,Date,Amount,Status\n";

document.querySelectorAll("#reportTable tr").forEach(row=>{

let cols=row.querySelectorAll("td");

let line=[];

cols.forEach(col=>line.push(col.innerText));

csv+=line.join(",")+"\n";

});

const blob=new Blob([csv],{type:"text/csv"});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="SmartERP_Report.csv";

link.click();

};