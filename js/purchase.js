const suppliers=JSON.parse(localStorage.getItem("suppliers"))||[];
const items=JSON.parse(localStorage.getItem("items"))||[];

const supplierList=document.getElementById("supplierList");

suppliers.forEach(s=>{

supplierList.innerHTML+=`<option>${s.name}</option>`;

});

document.getElementById("purchaseNo").value="PUR-"+Date.now();

document.getElementById("purchaseDate").value=
new Date().toISOString().substring(0,10);

const body=document.getElementById("purchaseBody");

document.getElementById("addItem").onclick=addRow;

function addRow(){

let options="";

items.forEach(item=>{

options+=`

<option
value="${item.purchase}"
data-gst="${item.gst.replace('%','')}">

${item.name}

</option>

`;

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

<td class="total">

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

document.querySelectorAll("#purchaseBody tr").forEach(row=>{

const item=row.querySelector(".item");

const qty=row.querySelector(".qty");

const rate=row.querySelector(".rate");

const gst=row.querySelector(".gst");

function update(){

const option=item.selectedOptions[0];

rate.value=item.value;

gst.value=option.dataset.gst;

calculate();

}

item.onchange=update;

qty.oninput=update;

update();

});

}

function calculate(){

let subtotal=0;

let gstTotal=0;

document.querySelectorAll("#purchaseBody tr").forEach(row=>{

const qty=Number(row.querySelector(".qty").value);

const rate=Number(row.querySelector(".rate").value);

const gst=Number(row.querySelector(".gst").value);

const total=qty*rate;

const gstValue=total*gst/100;

subtotal+=total;

gstTotal+=gstValue;

row.querySelector(".total").innerHTML=

"₹ "+(total+gstValue).toFixed(2);

});

document.getElementById("subtotal").innerHTML=subtotal.toFixed(2);

document.getElementById("gstAmount").innerHTML=gstTotal.toFixed(2);

document.getElementById("grandTotal").innerHTML=

(subtotal+gstTotal).toFixed(2);

}

addRow();

document.getElementById("savePurchase").onclick=function(){

alert("Purchase Saved Successfully!");

};

document.getElementById("printPurchase").onclick=function(){

window.print();

};