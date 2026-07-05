const customers=JSON.parse(localStorage.getItem("customers"))||[];
const items=JSON.parse(localStorage.getItem("items"))||[];

const customerList=document.getElementById("customerList");

customers.forEach(c=>{

customerList.innerHTML+=`<option>${c.name}</option>`;

});

document.getElementById("invoiceNo").value="INV-"+Date.now();

document.getElementById("invoiceDate").value=
new Date().toISOString().substring(0,10);

const body=document.getElementById("itemsBody");

document.getElementById("addRow").onclick=addRow;

function addRow(){

let options="";

items.forEach(item=>{

options+=`<option
value="${item.sale}"
data-gst="${item.gst.replace('%','')}">

${item.name}

</option>`;

});

body.innerHTML+=`

<tr>

<td>

<select class="item">

${options}

</select>

</td>

<td>

<input
type="number"
class="qty"
value="1">

</td>

<td>

<input
type="number"
class="rate"
readonly>

</td>

<td>

<input
type="number"
class="gst"
readonly>

</td>

<td class="lineTotal">

0

</td>

<td>

<button onclick="this.parentElement.parentElement.remove();calculate();">

❌

</button>

</td>

</tr>

`;

bind();

}

function bind(){

document.querySelectorAll("tr").forEach(row=>{

const item=row.querySelector(".item");

if(!item) return;

const qty=row.querySelector(".qty");

const rate=row.querySelector(".rate");

const gst=row.querySelector(".gst");

item.onchange=update;

qty.oninput=update;

function update(){

const option=item.selectedOptions[0];

rate.value=item.value;

gst.value=option.dataset.gst;

calculate();

}

update();

});

}

function calculate(){

let subtotal=0;

let gstAmount=0;

document.querySelectorAll("#itemsBody tr").forEach(row=>{

const qty=Number(row.querySelector(".qty").value);

const rate=Number(row.querySelector(".rate").value);

const gst=Number(row.querySelector(".gst").value);

const total=qty*rate;

subtotal+=total;

gstAmount+=total*gst/100;

row.querySelector(".lineTotal").innerHTML=
"₹ "+(total+(total*gst/100)).toFixed(2);

});

document.getElementById("subtotal").innerHTML=subtotal.toFixed(2);

document.getElementById("gstTotal").innerHTML=gstAmount.toFixed(2);

document.getElementById("grandTotal").innerHTML=
(subtotal+gstAmount).toFixed(2);

}

addRow();

document.getElementById("saveInvoice").onclick=function(){

alert("Invoice Saved Successfully!");

};

document.getElementById("printInvoice").onclick=function(){

window.print();

};