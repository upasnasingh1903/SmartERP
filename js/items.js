const form=document.getElementById("itemForm");
const addBtn=document.getElementById("addItemBtn");
const table=document.getElementById("itemTable");
const search=document.getElementById("searchItem");

let items=JSON.parse(localStorage.getItem("items"))||[];

addBtn.onclick=()=>{

form.style.display=form.style.display==="grid"
?"none":"grid";

};

function display(data=items){

table.innerHTML="";

data.forEach((item,index)=>{

table.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${item.name}</td>

<td>${item.code}</td>

<td>${item.category}</td>

<td>${item.unit}</td>

<td>${item.stock}</td>

<td>₹ ${Number(item.sale).toLocaleString()}</td>

<td>${item.gst}</td>

<td class="action">

<button class="edit">
<i class="fa-solid fa-pen"></i>
</button>

<button class="delete"
onclick="deleteItem(${index})">
<i class="fa-solid fa-trash"></i>
</button>

</td>

</tr>

`;

});

localStorage.setItem("items",JSON.stringify(items));

}

form.addEventListener("submit",function(e){

e.preventDefault();

const item={

name:itemName.value,
code:itemCode.value,
barcode:barcode.value,
hsn:hsn.value,
category:category.value,
unit:unit.value,
purchase:purchasePrice.value,
sale:sellingPrice.value,
gst:gst.value,
stock:openingStock.value,
reorder:reorderLevel.value,
description:description.value

};

items.push(item);

display();

form.reset();

form.style.display="none";

});

function deleteItem(index){

if(confirm("Delete this item?")){

items.splice(index,1);

display();

}

}

search.addEventListener("keyup",function(){

const keyword=this.value.toLowerCase();

const filtered=items.filter(item=>

item.name.toLowerCase().includes(keyword)||
item.code.toLowerCase().includes(keyword)||
item.barcode.toLowerCase().includes(keyword)

);

display(filtered);

});

display();