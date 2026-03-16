document.getElementById('add-money-btn').addEventListener('click',function(){
  // bank account get
const bankAccount = getValueFromInput('add-money-bank')
if (bankAccount === 'Select bank'){
  alert('Please select the bank')
  return
}
// get bank account number
const accoNO = getValueFromInput('add-money-number')
if (accoNO.length !==11){
  alert('Invalid Account number')
  return
}
// 3 - get amount
const amount = getValueFromInput('add-money-amount')
const newBalance = getBalance() + Number(amount);
const pin = getValueFromInput('add-money-pin');
if (pin == '1234'){
  alert(`Add money successfull
     ${bankAccount}
     at ${new Date()}`)
  setBalance(newBalance);
  // 1 - history-container ke dhore niye asbo
  const history = document.getElementById('history-container')
  // 2- new dev creat korbo
  const newHistory = document.createElement('div')
  // 3- new div innerHTML add korbo
  newHistory.innerHTML = `
   <div class="transaction-card p-5 bg-base-100">
     Add money successfull
     ${bankAccount}, acc-no ${accoNO} at ${new Date()}
   </div>
  `
  // 4- history-container e new div append korbo
  history.append(newHistory)
}else{
  alert('Invalid pin')
  return
}
})