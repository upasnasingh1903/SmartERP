const tabs=document.querySelectorAll(".tab");
const contents=document.querySelectorAll(".content");

function showTab(id){

tabs.forEach(tab=>tab.classList.remove("active"));

event.target.classList.add("active");

contents.forEach(c=>c.classList.remove("active"));

document.getElementById(id).classList.add("active");

}

const saveBtn=document.getElementById("saveSettings");

saveBtn.onclick=function(){

const settings={

company:companyName.value,
owner:ownerName.value,
phone:phone.value,
email:email.value,
website:website.value,
address:address.value,

gst:gstNo.value,
pan:panNo.value,
gstType:gstType.value,

start:startDate.value,
end:endDate.value,
currency:currency.value,

dark:darkMode.checked,
notification:notifications.checked,
keyboard:keyboard.checked

};

localStorage.setItem("settings",JSON.stringify(settings));

alert("Settings Saved Successfully!");

};

window.onload=function(){

const data=
JSON.parse(localStorage.getItem("settings"));

if(!data) return;

companyName.value=data.company||"";
ownerName.value=data.owner||"";
phone.value=data.phone||"";
email.value=data.email||"";
website.value=data.website||"";
address.value=data.address||"";

gstNo.value=data.gst||"";
panNo.value=data.pan||"";
gstType.value=data.gstType||"Regular";

startDate.value=data.start||"";
endDate.value=data.end||"";
currency.value=data.currency||"INR ₹";

darkMode.checked=data.dark;
notifications.checked=data.notification;
keyboard.checked=data.keyboard;

};