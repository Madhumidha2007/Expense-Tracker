function addExpense(){

let title = document.getElementById("title").value;
let amount = document.getElementById("amount").value;
let date = document.getElementById("date").value;

fetch("/addExpense",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({title,amount,date})
})
.then(res=>res.json())
.then(data=>{
alert(data.message);
loadExpenses();
});
}

function loadExpenses(){

fetch("/expenses")
.then(res=>res.json())
.then(data=>{

let list=document.getElementById("list");
list.innerHTML="";

data.forEach(exp=>{
let li=document.createElement("li");
li.textContent=`${exp.title} - ₹${exp.amount} - ${exp.date}`;
list.appendChild(li);
});

});
}

loadExpenses();