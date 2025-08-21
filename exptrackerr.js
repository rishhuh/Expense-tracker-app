const Balance = document.getElementById('balance');
const description = document.getElementById('description');
const amount = document.getElementById('amount');
const addBtn = document.getElementById('addBTN');
const transactionList = document.getElementById("transactionList");
 
let transactions = [];

addBtn.addEventListener('click', ()=>{
    const desc = description.value.trim();
    const amt = parseFloat(amount.value);

    if(isNaN(amt)||desc === ''){
        alert('please enter a valid description and amount');
        return;
    }
    const transaction = {
     id : Date.now(),
     text : desc,
     amount : amt,
    };
 
    transactions.push(transaction);
    updateUI();
    description.value = '';
    amount.value = '';

});

function updateUI(){
    transactionList.innerHTML = '';
    let total = 0 ;
   
    transactions.forEach((t)=>{
    total += t.amount ;
   

    const li = document.createElement("li");
    li.className = `flex justify-between items-center px-3 py-2 rounded ${t.amount >=0 ? "bg-green-200" : "bg-red-200"}`;

li.innerHTML =` 
<span> ${t.text} </span>
  
  <div class ="flex items-center space-x-2">
    <span>${t.amount>= 0 ? "+" : "-"}₹${Math.abs(t.amount).toFixed(2)}</span>
  <button onclick = "deleteTransaction(${t.id})" class = "flex items-center text-red-600 font-bold ml-3">X</button>
</div>`;


transactionList.appendChild(li);
 });

Balance.textContent =` Balance:₹${total.toFixed(2)}`;

}


function deleteTransaction(id) {
    transactions = transactions.filter((t)=>t.id !== id);
    updateUI();
}


